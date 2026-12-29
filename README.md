# Objetos Perdidos · Taller de Conectividad y Persistencia

Helen Jarrín

> **Rama `taller-persistencia`**

**Descripción:** Esta rama contiene el taller _"Conectividad, Persistencia Híbrida y Almacenamiento Seguro"_ aplicado a Objetos Perdidos, la app en React Native + TypeScript que centraliza los avisos de objetos perdidos y encontrados en el campus. Sobre el CRUD de avisos desarrollado en el examen se agregaron tres capacidades nativas de Android. Primero, una pantalla de **comunicación HTTP asíncrona** que consulta un post de JSONPlaceholder con GET, permite editarlo y lo envía con PUT, capturando la respuesta 200 OK para confirmar el cambio en pantalla y deshabilitando el formulario mientras la petición está en curso. Segundo, una **persistencia dual**: un switch en la barra superior de Inicio y Mis avisos cambia el origen de datos de toda la aplicación entre una base relacional **SQLite** (op-sqlite, con tabla, esquema y consultas SQL) y una base no relacional **MMKV** (documentos JSON por llave, sin tablas). La lista se recarga al instante, un indicador de color muestra qué base está activa y los datos se mantienen al cerrar la app. Tercero, una pantalla de **gestión de secretos y configuración** que guarda y recupera pares llave-valor en **SharedPreferences**, **DataStore** o **EncryptedSharedPreferences**, sin listar las llaves existentes y avisando cuando un secreto no se encuentra. La posición del switch SQL/NoSQL se recuerda en SharedPreferences, como una bandera de configuración real.

**Objetivo:** Implementar en React Native comunicación HTTP asíncrona, gestión de almacenamiento dual (SQL y NoSQL) con control de estado y mecanismos de persistencia segura, usando las APIs nativas de Android a través de módulos del ecosistema de React Native.

---

## Contenido

- [Objetos Perdidos · Taller de Conectividad y Persistencia](#objetos-perdidos--taller-de-conectividad-y-persistencia)
  - [Contenido](#contenido)
  - [Módulo 1 · Comunicación de red](#módulo-1--comunicación-de-red)
  - [Módulo 2 · Persistencia dual SQL / NoSQL](#módulo-2--persistencia-dual-sql--nosql)
  - [Módulo 3 · Secretos y configuración](#módulo-3--secretos-y-configuración)
  - [Librerías y qué encontramos](#librerías-y-qué-encontramos)
  - [Arquitectura](#arquitectura)
  - [Estructura del proyecto](#estructura-del-proyecto)
  - [Cómo ejecutar](#cómo-ejecutar)
  - [Pruebas realizadas](#pruebas-realizadas)
  - [Conclusiones](#conclusiones)

Acceso a las pantallas nuevas: **Perfil → Herramientas del taller**.

---

## Módulo 1 · Comunicación de red

**API:** `https://jsonplaceholder.typicode.com/posts/{id}`

```
[ID] → Obtener ──GET /posts/{id}──▶ 200 OK {title, body} → formulario editable
Editar → Actualizar ──PUT /posts/{id}──▶ 200 OK {JSON modificado} → la pantalla confirma
```

| Requisito                      | Implementación                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Campo numérico + botón Obtener | `keyboardType="number-pad"`, solo acepta dígitos                                                                          |
| GET y formulario editable      | `obtenerPost(id)` con `fetch` y `async/await`                                                                             |
| PUT y captura del 200 OK       | `actualizarPost(post)`. La etiqueta pasa a **"Confirmado por el servidor"** y el formulario se llena con el JSON devuelto |
| **Estado de carga**            | Campos y botones `disabled` + indicador "Enviando petición…"                                                              |
| Manejo de errores              | ID inválido, **404 Not Found**, sin conexión y tiempo límite de 10 s (`AbortController`)                                  |

> JSONPlaceholder es una API de pruebas: responde 200 OK con el JSON modificado, pero **no guarda el cambio**. Al volver a pedir el mismo ID llega el texto original.

<table>
  <tr>
    <td align="center"><img src="docs/capturas/taller-api-get.png" width="200"/><br/><b>GET 200 OK</b></td>
    <td align="center"><img src="docs/capturas/taller-api-cargando.png" width="200"/><br/><b>Petición en curso</b></td>
    <td align="center"><img src="docs/capturas/taller-api-put.png" width="200"/><br/><b>PUT 200 OK</b></td>
  </tr>
</table>

---

## Módulo 2 · Persistencia dual SQL / NoSQL

Un **switch en la barra superior** (Inicio y Mis avisos) conmuta el origen del CRUD de **toda la aplicación**.

|                               | Posición A · Relacional                                              | Posición B · No relacional                                      |
| ----------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Motor**                     | SQLite (`@op-engineering/op-sqlite`, C++)                            | MMKV (`react-native-mmkv`, C++)                                 |
| **Modelo**                    | Tabla `avisos` con esquema fijo, `PRIMARY KEY`, `NOT NULL` y `CHECK` | Un **documento JSON** por aviso, bajo la llave `aviso:{id}`     |
| **Operaciones**               | `INSERT`, `SELECT … ORDER BY`, `UPDATE`, `DELETE` con parámetros `?` | `set`, `getAllKeys` + filtro por prefijo, `getString`, `remove` |
| **Indicador**                 | 🟢 **SQL · SQLite** (verde azulado, ícono de tabla)                  | 🟠 **NoSQL · MMKV** (naranja, ícono `{ }`)                      |
| **Archivo en el dispositivo** | `objetos_perdidos.sqlite`                                            | `files/mmkv/objetos-perdidos-nosql`                             |

**Cómo funciona:**

- Ambas bases implementan la misma interfaz `RepositorioAvisos` (`listar`, `insertar`, `actualizar`, `eliminar`), así que **las pantallas no saben cuál están usando**.
- Al mover el switch, el `AvisosContext` cambia de repositorio y **recarga la lista al instante**.
- Las dos bases son **independientes**: un aviso creado en SQL no aparece en NoSQL. Así se ve que ambos paradigmas conviven en el mismo dispositivo.
- La posición del switch se guarda en **SharedPreferences** (`origen_datos`) y se recuerda al reabrir la app.
- Los datos **persisten al cerrar la app** (antes vivían en memoria).

```sql
CREATE TABLE IF NOT EXISTS avisos (
  id TEXT PRIMARY KEY NOT NULL,
  objeto TEXT NOT NULL,
  estado TEXT NOT NULL CHECK (estado IN ('Perdido', 'Encontrado')),
  -- … 13 columnas más
  creado_en INTEGER NOT NULL
);
```

```json
"aviso:5" → { "id": "5", "objeto": "Calculadora Casio", "estado": "Perdido", "creadoEn": 1798578239483, … }
```

<table>
  <tr>
    <td align="center"><img src="docs/capturas/taller-sql.png" width="200"/><br/><b>Origen: SQLite</b></td>
    <td align="center"><img src="docs/capturas/taller-nosql.png" width="200"/><br/><b>Origen: MMKV</b></td>
    <td align="center"><img src="docs/capturas/taller-archivos.png" width="200"/><br/><b>Archivos en el dispositivo</b></td>
  </tr>
</table>

---

## Módulo 3 · Secretos y configuración

Pantalla sin listados: **solo accede quien conoce la llave**.

| Compartimento                 | Mecanismo nativo de Android    | Librería                                                  | Caso de uso                                               |
| ----------------------------- | ------------------------------ | --------------------------------------------------------- | --------------------------------------------------------- |
| Clave-valor simple            | **SharedPreferences**          | `react-native-turbo-preferences`                          | Preferencias de la interfaz (por ejemplo, `origen_datos`) |
| Clave-valor asíncrono         | **DataStore**                  | `react-native-default-preference` (versión de BlueWallet) | Banderas y configuración                                  |
| Clave-valor cifrado           | **EncryptedSharedPreferences** | `react-native-encrypted-storage`                          | Tokens JWT y llaves de API                                |
| ~~Criptografía por hardware~~ | ~~Android Keystore~~           | —                                                         | **No se implementa en este taller**                       |

| Operación     | Comportamiento                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------- |
| **Guardar**   | Llave + Valor + compartimento. Si la llave existe, se **actualiza**                               |
| **Recuperar** | Solo Llave + compartimento. Si no existe: _"Secreto no encontrado"_, **sin revelar otras llaves** |

**Evidencia en Device Explorer** (`/data/data/com.objetosperdidos/shared_prefs/`): en SharedPreferences el valor se lee en **texto plano**. En `RN_ENCRYPTED_STORAGE_SHARED_PREF.xml`, **llaves y valores están cifrados** (Tink + Android Keystore, gestionado por la propia librería).

<table>
  <tr>
    <td align="center"><img src="docs/capturas/taller-secretos-ok.png" width="200"/><br/><b>Valor recuperado</b></td>
    <td align="center"><img src="docs/capturas/taller-secretos-no.png" width="200"/><br/><b>No encontrado</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/capturas/taller-xml-cifrado.png" width="320"/><br/><b>EncryptedSharedPreferences: cifrado</b></td>
  </tr>
</table>

---

## Librerías y qué encontramos

| Necesidad                  | Librería                                                  | Hallazgo                                                                                                                         |
| -------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| HTTP                       | `fetch` (incluido en React Native)                        | No requiere librerías. `AbortController` permite poner un tiempo límite                                                          |
| SQL                        | `@op-engineering/op-sqlite`                               | SQLite en C++ vía JSI, compatible con la arquitectura nueva                                                                      |
| NoSQL                      | `react-native-mmkv` + `react-native-nitro-modules`        | La v4 es un Nitro Module: cambió `new MMKV()` → `createMMKV()` y `delete` → `remove`                                             |
| NoSQL descartada           | Realm                                                     | MongoDB deprecó sus SDKs (fin en septiembre de 2025). Hoy es un proyecto comunitario, riesgoso con la arquitectura nueva         |
| SharedPreferences          | `react-native-turbo-preferences`                          | TurboModule moderno, exige la arquitectura nueva                                                                                 |
| DataStore                  | `react-native-default-preference` (versión de BlueWallet) | **Casi no hay librerías de DataStore en React Native.** La única seria es la versión de BlueWallet, que se instala desde GitHub  |
| EncryptedSharedPreferences | `react-native-encrypted-storage`                          | Funciona, pero el repositorio está **archivado**. Además, Google deprecó EncryptedSharedPreferences en favor de DataStore + Tink |

---

## Arquitectura

```
                 InterruptorOrigen  [SQL ◯━━ NoSQL]
                          │
                   AvisosContext  ──── origen_datos ───▶ SharedPreferences
                          │
             ┌────────────┴─────────────┐
     repositorioSQL               repositorioNoSQL
     op-sqlite (tabla)            MMKV (documentos JSON)

  ApiScreen ──fetch──▶ JSONPlaceholder (GET / PUT)

  SecretosScreen ──▶ secretos.ts ──┬─▶ SharedPreferences
                                   ├─▶ DataStore
                                   └─▶ EncryptedSharedPreferences
```

---

## Estructura del proyecto

```
src/
├── servicios/
│   └── api.ts                    # GET y PUT a JSONPlaceholder (Módulo 1)
├── almacenamiento/
│   ├── repositorio.ts            # Interfaz común RepositorioAvisos (Módulo 2)
│   ├── sqlite.ts                 # Repositorio relacional (op-sqlite)
│   ├── nosql.ts                  # Repositorio no relacional (MMKV)
│   └── secretos.ts               # SharedPreferences / DataStore / Encrypted (Módulo 3)
├── context/
│   └── AvisosContext.tsx         # Estado, switch de origen y CRUD sobre el repositorio activo
├── components/
│   └── InterruptorOrigen.tsx     # Switch + indicador SQL / NoSQL
└── screens/
    ├── ApiScreen.tsx             # Módulo 1
    ├── SecretosScreen.tsx        # Módulo 3
    ├── InicioScreen.tsx          # Con switch de origen
    ├── MisAvisosScreen.tsx       # Con switch de origen
    └── PerfilScreen.tsx          # Acceso a "Herramientas del taller"
```

---

## Cómo ejecutar

**Requisitos:** Node.js (LTS), Android Studio con un emulador (probado en Pixel 7, API 35) y el entorno de React Native CLI.

```bash
npm install
npm start          # terminal 1 (Metro)
npm run android    # terminal 2
```

> Si aparece `device offline`: Android Studio → Device Manager → ⋮ → **Cold Boot Now**.

---

## Pruebas realizadas

| Módulo | Prueba                                | Resultado                                              |
| ------ | ------------------------------------- | ------------------------------------------------------ |
| 1      | GET con ID 5                          | 200 OK, se cargan title y body ✅                      |
| 1      | GET con ID 150                        | 404 Not Found con mensaje claro ✅                     |
| 1      | Editar y PUT                          | 200 OK, "Confirmado por el servidor" ✅                |
| 1      | Petición en curso                     | Campos y botones deshabilitados ✅                     |
| 1      | Sin Internet                          | Mensaje de error de conexión ✅                        |
| 2      | Mover el switch                       | La lista se recarga desde la otra base ✅              |
| 2      | Crear en SQL y cambiar a NoSQL        | El aviso no aparece (bases independientes) ✅          |
| 2      | Eliminar y editar en una base         | La otra base no cambia ✅                              |
| 2      | Cerrar y reabrir la app               | Se conservan los datos y la posición del switch ✅     |
| 3      | Guardar y recuperar en cada mecanismo | Se recupera el valor ✅                                |
| 3      | Recuperar en otro compartimento       | "Secreto no encontrado" ✅                             |
| 3      | Guardar una llave existente           | El valor se actualiza ✅                               |
| 3      | Revisar en Device Explorer            | SharedPreferences en texto plano; Encrypted cifrado ✅ |

---

## Conclusiones

- **Una sola interfaz, dos paradigmas:** con el patrón repositorio, cambiar de SQLite a MMKV no tocó ninguna pantalla. Solo cambia quién guarda los datos.
- **SQL vs. NoSQL en la práctica:** SQLite obliga a definir el esquema y valida los datos (`CHECK`, `NOT NULL`). MMKV acepta cualquier JSON y es más flexible, pero la validación y el orden quedan a cargo del código.
- **React Native no expone todo por igual:** HTTP y SQLite están muy bien cubiertos, pero DataStore casi no tiene librerías y EncryptedSharedPreferences depende de un paquete archivado. Elegir librerías también es parte del desarrollo móvil.
- **Lo cifrado se ve cifrado:** Device Explorer demostró la diferencia real entre SharedPreferences (texto plano) y EncryptedSharedPreferences, donde ni siquiera las llaves son legibles.
- **Asíncrono y con buena experiencia de usuario:** deshabilitar el formulario y mostrar el estado de la petición evita envíos dobles y deja claro qué está pasando.

---
