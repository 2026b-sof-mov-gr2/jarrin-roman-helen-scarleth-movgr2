# Objetos Perdidos

> **Encuentra lo que perdiste, devuelve lo que encontraste.**

- Helen Jarrin

Aplicación móvil universitaria desarrollada en **React Native + TypeScript** que centraliza los avisos de objetos perdidos y encontrados en el campus, muestra dónde está cada objeto y permite verificar al dueño antes de entregarlo.

Incluye un **CRUD funcional en memoria**: los avisos se pueden crear, consultar, editar y eliminar, y los cambios se reflejan al instante en todas las pantallas.

---

## Contenido

- [Objetos Perdidos](#objetos-perdidos)
  - [Contenido](#contenido)
  - [El problema](#el-problema)
  - [La solución](#la-solución)
    - [Estados de un aviso](#estados-de-un-aviso)
  - [Proceso de diseño](#proceso-de-diseño)
    - [Fase 1: La servilleta (bocetos en papel)](#fase-1-la-servilleta-bocetos-en-papel)
    - [Fase 2: Inventario técnico](#fase-2-inventario-técnico)
    - [Fase 3: Alta fidelidad con IA](#fase-3-alta-fidelidad-con-ia)
    - [Fase 4: Implementación en React Native](#fase-4-implementación-en-react-native)
  - [Pantallas](#pantallas)
  - [Interacciones obligatorias](#interacciones-obligatorias)
  - [CRUD en memoria](#crud-en-memoria)
    - [Operaciones](#operaciones)
    - [Fragmento del Context](#fragmento-del-context)
    - [Uso desde una pantalla](#uso-desde-una-pantalla)
    - [Un solo formulario para Create y Update](#un-solo-formulario-para-create-y-update)
  - [Validaciones](#validaciones)
  - [Recorridos de usuario](#recorridos-de-usuario)
  - [Inventario técnico](#inventario-técnico)
  - [Tecnologías](#tecnologías)
  - [Estructura del proyecto](#estructura-del-proyecto)
  - [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
  - [Pruebas realizadas](#pruebas-realizadas)
  - [🎥 Video de presentación](#-video-de-presentación)
  - [Reflexión](#reflexión)

---

## El problema

Cuando un estudiante pierde o encuentra un objeto en el campus:

1. **El aviso se pierde.** Se publica en la comunidad de WhatsApp, donde queda enterrado entre mensajes de todo tipo en cuestión de minutos.
2. **Nadie sabe dónde está el objeto.** Muchas cosas terminan en la oficina de objetos perdidos, pero el dueño tiene que ir hasta allá solo para preguntar si su objeto llegó.
3. **La verificación es improvisada.** Para recuperarlo, el dueño demuestra de palabra que es suyo, sin ningún proceso claro.

> **El objeto existe, pero su dueño no sabe dónde buscarlo.**

---

## La solución

| Problema                                     | Solución en la app                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| El aviso se pierde entre mensajes            | Lista ordenada de avisos con filtros **Perdidos / Encontrados**            |
| No se sabe dónde está el objeto              | Campo **"¿Dónde está ahora?"**: _Lo tengo yo_ o _En la oficina_            |
| Verificación de palabra                      | **Pregunta de verificación** con respuesta oculta que solo el dueño conoce |
| Ir a preguntar a la oficina                  | **Código de retiro (QR)** que se muestra al recoger el objeto              |
| El dueño no se entera si alguien lo encontró | **Reporte de hallazgo** y notificaciones en _Mis avisos_                   |

### Estados de un aviso

- 🟠 **Perdido**: lo publica el dueño, con _señas particulares_ para reconocerlo.
- 🟢 **Encontrado**: lo publica quien lo encontró, indicando dónde está ahora y una pregunta de verificación.

---

## Proceso de diseño

### Fase 1: La servilleta (bocetos en papel)

Se dibujaron 8 bocetos rápidos de baja fidelidad para definir **qué va en cada pantalla y cómo se conectan**, antes de pensar en colores o estilos.

<table>
  <tr>
    <td><img src="docs/capturas/boceto-1.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-2.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-3.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-4.png" width="180"/></td>
  </tr>
  <tr>
    <td><img src="docs/capturas/boceto-5.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-6.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-7.png" width="180"/></td>
    <td><img src="docs/capturas/boceto-8.png" width="180"/></td>
  </tr>
</table>

### Fase 2: Inventario técnico

Cada elemento del boceto se relacionó con su componente nativo de Android, su equivalente en React Native y una app real como referencia. Ver la [tabla completa](#-inventario-técnico).

### Fase 3: Alta fidelidad con IA

Se escribió un prompt por pantalla con tres partes:

1. **Contexto:** qué pantalla es y para qué sirve.
2. **Componentes:** lista de elementos de arriba hacia abajo, con su inspiración real.
3. **Estética:** un **bloque de estilo idéntico** en los 8 prompts, para que todas las pantallas parezcan de la misma app.

| Uso                      | Color                        |
| ------------------------ | ---------------------------- |
| Color principal          | Violeta eléctrico `#6C3BFF`  |
| Degradado de encabezados | `#6C3BFF` → Fucsia `#FF4FA3` |
| Estado _Perdido_         | Coral `#FF6B4A`              |
| Estado _Encontrado_      | Verde menta `#12C48B`        |
| Notificaciones           | Amarillo `#FFC83D`           |
| Fondo                    | Lavanda claro `#F6F3FF`      |

<table>
  <tr>
    <td><img src="docs/capturas/alta-1.png" width="180"/></td>
    <td><img src="docs/capturas/alta-2.png" width="180"/></td>
    <td><img src="docs/capturas/alta-3.png" width="180"/></td>
    <td><img src="docs/capturas/alta-4.png" width="180"/></td>
  </tr>
  <tr>
    <td><img src="docs/capturas/alta-5.png" width="180"/></td>
    <td><img src="docs/capturas/alta-6.png" width="180"/></td>
    <td><img src="docs/capturas/alta-7.png" width="180"/></td>
    <td><img src="docs/capturas/alta-8.png" width="180"/></td>
  </tr>
</table>

### Fase 4: Implementación en React Native

Primero se construyeron las interfaces, reutilizando componentes para mantener la coherencia visual del diseño con IA. Después se conectaron todas las pantallas a un **almacén compartido en memoria** para que el CRUD sea funcional.

---

## Pantallas

| #   | Pantalla              | Descripción                                                                                                 |
| --- | --------------------- | ----------------------------------------------------------------------------------------------------------- |
| 1   | **Inicio**            | Lista de todos los avisos del campus, con filtros y botón flotante para publicar                            |
| 2   | **Detalle**           | Información completa del aviso. Botón **"Es mío"** (si fue encontrado) o **"Lo encontré"** (si fue perdido) |
| 3   | **Verificar dueño**   | El dueño responde la pregunta secreta para demostrar que el objeto es suyo                                  |
| 4   | **Código de retiro**  | Código QR para retirar el objeto en la oficina                                                              |
| 5   | **Mis avisos**        | Avisos publicados por el usuario, con notificaciones de hallazgos y solicitudes                             |
| 6   | **Nuevo aviso**       | Formulario para publicar un objeto perdido o encontrado _(Create)_                                          |
| 7   | **Editar aviso**      | El mismo formulario con los datos cargados _(Update)_ y la acción destructiva _(Delete)_                    |
| 8   | **Reportar hallazgo** | Avisar al dueño que su objeto perdido fue encontrado                                                        |
| 9   | **Perfil**            | Datos del estudiante, estadísticas y ajustes                                                                |

<table>
  <tr>
    <td align="center"><img src="docs/capturas/inicio.png" width="200"/><br/><b>Inicio</b></td>
    <td align="center"><img src="docs/capturas/detalle.png" width="200"/><br/><b>Detalle</b></td>
    <td align="center"><img src="docs/capturas/verificar.png" width="200"/><br/><b>Verificar dueño</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/capturas/retiro.png" width="200"/><br/><b>Código de retiro</b></td>
    <td align="center"><img src="docs/capturas/mis-avisos.png" width="200"/><br/><b>Mis avisos</b></td>
    <td align="center"><img src="docs/capturas/nuevo-aviso.png" width="200"/><br/><b>Nuevo aviso</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/capturas/editar-aviso.png" width="200"/><br/><b>Editar aviso</b></td>
    <td align="center"><img src="docs/capturas/reportar.png" width="200"/><br/><b>Reportar hallazgo</b></td>
    <td align="center"><img src="docs/capturas/perfil.png" width="200"/><br/><b>Perfil</b></td>
  </tr>
</table>

---

## Interacciones obligatorias

| Interacción                                  | Dónde                                                     | Resultado                                                                                |
| -------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Click en ítem → Formulario de Update**     | Tocar una tarjeta en _Mis avisos_                         | Abre **Editar aviso** con los datos cargados                                             |
| **Click en FAB → Formulario de Create**      | Botón **+** en _Inicio_ o _Mis avisos_                    | Abre **Nuevo aviso** vacío                                                               |
| **Long press → Confirmación y Toast**        | Mantener presionada una tarjeta en _Mis avisos_           | Diálogo **"¿Eliminar aviso?"** → mensaje **"Aviso eliminado"** y la tarjeta desaparece   |
| **Botón destructivo → Confirmación y Toast** | **"Marcar como devuelto / recuperado"** en _Editar aviso_ | Diálogo **"¿Ya lo devolviste?"** → mensaje **"¡Objeto devuelto!"** y el aviso se elimina |

<table>
  <tr>
    <td align="center"><img src="docs/capturas/dialogo-eliminar.png" width="200"/><br/><b>Confirmación</b></td>
    <td align="center"><img src="docs/capturas/snackbar.png" width="200"/><br/><b>Mensaje (Snackbar)</b></td>
  </tr>
</table>

> El "Toast" se implementó con **`Snackbar`** de React Native Paper, ya que `ToastAndroid` solo funciona en Android. Así la app se comporta igual en **Android e iOS**.

---

## CRUD en memoria

Todas las pantallas comparten **una misma lista de avisos** guardada en un **Context de React** (`AvisosContext`). Cuando una pantalla crea, edita o elimina un aviso, el cambio se ve de inmediato en todas las demás.

### Operaciones

| Operación  | Función                   | Pantalla                                     | Qué hace                                                                                                                     |
| ---------- | ------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Create** | `crear(datos)`            | Nuevo aviso                                  | Genera un `id` único, asigna el ícono y el color según la categoría y agrega el aviso **al inicio** de la lista              |
| **Read**   | `avisos`                  | Inicio, Mis avisos                           | Muestra la lista. _Mis avisos_ filtra solo los del usuario (`esMio`)                                                         |
| **Read**   | `obtener(id)`             | Detalle, Editar, Verificar, Retiro, Reportar | Busca un aviso por su `id`                                                                                                   |
| **Update** | `actualizar(id, cambios)` | Editar aviso, Mis avisos                     | Modifica los campos. Si cambia la categoría, también cambia el ícono. Aprobar o rechazar una solicitud quita la notificación |
| **Delete** | `eliminar(id)`            | Mis avisos, Editar aviso                     | Quita el aviso de la lista tras la confirmación                                                                              |

### Fragmento del Context

```tsx
const [avisos, setAvisos] = useState<Aviso[]>(avisosIniciales);

// CREATE
const crear = (datos: DatosAviso) => {
  const estilo = estiloPorCategoria(datos.categoria);
  const nuevo: Aviso = {
    ...datos,
    id: Date.now().toString(),
    publicadoPor: 'Tú',
    esMio: true,
    icono: estilo.icono,
    colorIcono: estilo.color,
  };
  setAvisos(prev => [nuevo, ...prev]);
};

// UPDATE
const actualizar = (id: string, cambios: Partial<Aviso>) => {
  setAvisos(prev => prev.map(a => (a.id === id ? { ...a, ...cambios } : a)));
};

// DELETE
const eliminar = (id: string) => {
  setAvisos(prev => prev.filter(a => a.id !== id));
};
```

### Uso desde una pantalla

```tsx
const { avisos, crear, actualizar, eliminar } = useAvisos();
```

### Un solo formulario para Create y Update

`FormularioAviso` se usa en **Nuevo aviso** (vacío) y en **Editar aviso** (con los datos cargados). Al guardar entrega un objeto `DatosAviso`, y cada pantalla decide si lo **crea** o lo **actualiza**.

<table>
  <tr>
    <td align="center"><img src="docs/capturas/crud-validacion.png" width="200"/><br/><b>Validación al crear</b></td>
    <td align="center"><img src="docs/capturas/crud-creado.png" width="200"/><br/><b>Aviso creado en la lista</b></td>
  </tr>
</table>

> **Datos en memoria:** los cambios duran mientras la app está abierta. Al recargarla, vuelven los 5 avisos de ejemplo definidos en `datos.ts`. No hay conexión a una base de datos.

---

## Validaciones

El formulario no permite guardar si faltan datos obligatorios: marca el campo en rojo y muestra un mensaje.

| Campo                    | Obligatorio cuando…        | Mensaje                                 |
| ------------------------ | -------------------------- | --------------------------------------- |
| Objeto                   | Siempre                    | _Escribe qué objeto es_                 |
| Categoría                | Siempre                    | _Elige una categoría_                   |
| Lugar                    | Siempre                    | _Indica dónde fue_                      |
| Pregunta de verificación | El aviso es **Encontrado** | _Escribe una pregunta para el dueño_    |
| Respuesta (oculta)       | El aviso es **Encontrado** | _Escribe la respuesta correcta_         |
| Señas particulares       | El aviso es **Perdido**    | _Describe algo que ayude a reconocerlo_ |

Otras validaciones:

- **Verificar dueño:** no permite enviar una respuesta vacía.
- **Reportar hallazgo:** exige marcar _"Coincide con las señas"_ antes de enviar.

---

## Recorridos de usuario

```
Recorrido 1: Encontrar mi objeto
Inicio → Detalle → [Es mío] → Verificar dueño → Código de retiro

Recorrido 2: Publicar y gestionar (CRUD)
Inicio / Mis avisos → [+] → Nuevo aviso → Publicar             (Create)
Mis avisos → [tocar tarjeta] → Editar aviso → Guardar cambios   (Update)
Mis avisos → [mantener presionado] → ¿Eliminar aviso?           (Delete)
Editar aviso → [Marcar como devuelto] → ¿Ya lo devolviste?      (Delete)

Recorrido 3: Avisar que lo encontré
Inicio → Detalle → [Lo encontré] → Reportar hallazgo
```

---

## Inventario técnico

| Elemento visual         | Componente nativo (Android)  | React Native                             | Inspiración real                    |
| ----------------------- | ---------------------------- | ---------------------------------------- | ----------------------------------- |
| Menú inferior           | `BottomNavigationView`       | `createBottomTabNavigator`               | Instagram                           |
| Encabezado con regreso  | `MaterialToolbar`            | `Encabezado` (propio) + `LinearGradient` | WhatsApp                            |
| Filtros                 | `ChipGroup` + `Chip`         | `Chip`                                   | Categorías de Uber Eats             |
| Lista de avisos         | `RecyclerView` + `CardView`  | `FlatList` + `Card`                      | Tarjetas de Uber Eats               |
| Etiqueta de estado      | `Chip` pequeño               | `Etiqueta` (propio)                      | Estado de pedido en Rappi           |
| Botón flotante          | `FloatingActionButton`       | `FAB`                                    | Nuevo chat en WhatsApp              |
| Campos de texto         | `TextInputLayout`            | `TextInput` (outlined)                   | Registro de Google                  |
| Mensajes de error       | `TextInputLayout.setError`   | `HelperText`                             | Formularios de Google               |
| Respuesta oculta        | `TextInputLayout` (password) | `TextInput secureTextEntry`              | Contraseña de Instagram             |
| Categoría               | `ExposedDropdownMenu`        | `Menu`                                   | Elegir país en un formulario        |
| Perdí / Encontré        | `MaterialButtonToggleGroup`  | `SegmentedButtons`                       | Ida / Ida y vuelta en vuelos        |
| ¿Dónde está ahora?      | `RadioGroup`                 | `SelectorUbicacion` (propio)             | Método de pago en Uber              |
| Coincide con las señas  | `MaterialCheckBox`           | `Checkbox.Item`                          | Aceptar términos                    |
| Código QR               | `ImageView` (ZXing)          | `react-native-qrcode-svg`                | Boleto de cine                      |
| Botón principal         | `MaterialButton`             | `BotonGradiente` (propio)                | "Confirmar" de Uber                 |
| Botón destructivo       | `MaterialButton` (outlined)  | `Button mode="outlined"`                 | "Eliminar cuenta" en Ajustes        |
| Eliminar con long press | `OnLongClickListener`        | `onLongPress`                            | Mantener presionado un chat         |
| Confirmación            | `MaterialAlertDialog`        | `Dialog` + `Portal`                      | "¿Eliminar para todos?" de WhatsApp |
| Mensaje final           | `Toast` / `Snackbar`         | `Snackbar`                               | "Mensaje archivado" de Gmail        |
| Perfil y ajustes        | `ListView` + `Switch`        | `List.Item` + `Switch`                   | Ajustes de Android                  |

---

## Tecnologías

| Tecnología                                         | Uso                                                                |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| **React Native (CLI)**                             | Framework multiplataforma (Android e iOS)                          |
| **TypeScript**                                     | Tipado de datos, pantallas y parámetros de navegación              |
| **React Context + useState**                       | Almacén en memoria compartido para el CRUD                         |
| **React Navigation**                               | Menú inferior (`bottom-tabs`) y pila de pantallas (`native-stack`) |
| **React Native Paper**                             | Componentes de Material Design 3                                   |
| **react-native-vector-icons**                      | Íconos (Material Community Icons)                                  |
| **react-native-linear-gradient**                   | Degradado violeta-fucsia                                           |
| **react-native-svg** + **react-native-qrcode-svg** | Código QR de retiro                                                |
| **react-native-safe-area-context**                 | Respeto de la barra de estado y de gestos (modo borde a borde)     |
| **Android Studio**                                 | Emulador (Pixel 7, API 35)                                         |

---

## Estructura del proyecto

```
ObjetosPerdidos/
├── App.tsx                         # Tema, proveedores (Paper, Avisos) y navegación
└── src/
    ├── context/
    │   └── AvisosContext.tsx       # CRUD en memoria: crear, obtener, actualizar, eliminar
    ├── navigation/
    │   ├── AppNavigator.tsx        # Pila de pantallas
    │   ├── TabsNavigator.tsx       # Menú inferior
    │   └── types.ts                # Tipos de rutas y parámetros
    ├── screens/                    # Las 9 pantallas
    ├── components/
    │   ├── Encabezado.tsx          # Barra con degradado y flecha de regreso
    │   ├── AvisoCard.tsx           # Tarjeta de la lista (tap y long press)
    │   ├── Etiqueta.tsx            # Píldora Perdido / Encontrado
    │   ├── BotonGradiente.tsx      # Botón principal
    │   ├── FormularioAviso.tsx     # Formulario compartido (Create y Update) con validación
    │   └── ResumenAviso.tsx        # Tarjeta compacta del objeto
    └── constants/
        ├── colores.ts              # Paleta de colores
        └── datos.ts                # Tipos, categorías y datos iniciales
```

---

## Cómo ejecutar el proyecto

**Requisitos:** Node.js (LTS), Android Studio con un emulador configurado y el entorno de React Native CLI.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar Metro (dejar esta terminal abierta)
npm start

# 3. En otra terminal, compilar e instalar en el emulador
npm run android
```

> **Si aparece `device offline`:** en Android Studio → Device Manager → ⋮ → **Cold Boot Now**, espera a que el emulador encienda por completo y vuelve a ejecutar `npm run android`.

---

## Pruebas realizadas

| Operación | Prueba                             | Resultado esperado                             | ✔   |
| --------- | ---------------------------------- | ---------------------------------------------- | --- |
| Create    | Publicar con el formulario vacío   | Los campos obligatorios se marcan en rojo      | ✅  |
| Create    | Publicar un aviso completo         | Aparece primero en Inicio y en Mis avisos      | ✅  |
| Read      | Filtrar por Perdidos / Encontrados | La lista se filtra según el estado             | ✅  |
| Read      | Abrir el detalle de un aviso       | Muestra los datos y el botón correcto          | ✅  |
| Update    | Editar el lugar y la categoría     | La tarjeta muestra los datos y el ícono nuevos | ✅  |
| Update    | Aprobar una solicitud              | Desaparece la notificación amarilla            | ✅  |
| Delete    | Mantener presionado → Eliminar     | El aviso desaparece de todas las listas        | ✅  |
| Delete    | Marcar como devuelto → Sí          | Regresa a la lista y el aviso ya no está       | ✅  |

---

## 🎥 Video de presentación

▶️ [Ver video de la presentación](https://epnecuador-my.sharepoint.com/:v:/r/personal/helen_jarrin_epn_edu_ec/_layouts/15/stream.aspx?id=%2Fpersonal%2Fhelen_jarrin_epn_edu_ec%2FDocuments%2FAM%2FEXAMEN_ObjetosPerdidos.webm&share=cQr8ixJRooZKSbyLeWqeSRAKEgUDny0lgqvFw8bhQYaiDTJQpw&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0)

---

## Reflexión

- **Lo que funcionó:** repetir el mismo bloque de estilo en todos los prompts hizo que las pantallas generadas con IA fueran coherentes. Esa paleta se trasladó a `colores.ts`, así que el código respeta el diseño.
- **Lo que la IA no muestra:** una imagen enseña cómo se ve la app, pero no cómo se comporta. El mantener presionado, los diálogos de confirmación, los mensajes y las validaciones se definieron en los bocetos y se construyeron en el código.
- **El boceto primero:** dibujar en papel obligó a pensar la lógica antes que los colores. Así se detectaron incoherencias, como que el formulario de editar no tenía los mismos campos que el de crear.
- **Un estado compartido:** al principio cada pantalla tenía sus propios datos, y crear un aviso no se veía en las demás. Centralizar la lista en un Context resolvió el problema: una sola fuente de datos para toda la app.
- **Las apps no se dibujan, se ensamblan:** con pocas piezas reutilizables (encabezado, tarjeta, etiqueta, botón y un solo formulario para crear y editar) se construyeron 9 pantallas con un CRUD completo.

---
