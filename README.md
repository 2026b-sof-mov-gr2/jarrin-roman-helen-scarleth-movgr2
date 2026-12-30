# Objetos Perdidos · Taller de Intents Nativos

Helen Jarrín

> **Rama `taller-intents`**

**Descripción:** Esta rama contiene el taller _"Comunicación Inter-App mediante Intents Nativos"_ aplicado a Objetos Perdidos, la app en React Native + TypeScript que centraliza los avisos de objetos perdidos y encontrados en el campus. Se agregó una sección **Intents nativos** con dos pestañas. En **Salientes**, la app delega acciones al sistema operativo: el _Llamador misterioso_ abre el marcador nativo con el número ya digitado (sin llamar) y la _Foto express_ abre la cámara nativa, se pausa a la espera del **Activity Result** y muestra en un recuadro la miniatura capturada, con sus bytes, tamaño y peso. En **Entrantes**, la app se registra en el `AndroidManifest.xml` con dos filtros `ACTION_SEND` (`text/plain` e `image/*`), así que aparece en el menú **Compartir** de cualquier app del dispositivo. Al compartir un enlace desde Chrome o una foto desde la Galería, la app se abre directamente en Entrantes y muestra el texto o la imagen recibida (con su Uri `content://`). Funciona tanto si la app estaba **cerrada** (`onCreate`) como si **ya estaba abierta** (`onNewIntent`), sin reiniciarse, y valida los datos: al recibir una imagen la caja de texto indica que el dato es binario, y al recibir texto se limpia el contenedor de la imagen.

**Objetivo:** Configurar el ciclo de vida y los filtros de comunicación de la aplicación para interactuar con el sistema operativo Android, delegando acciones (marcador y cámara) y capturando flujos de datos externos (texto e imágenes compartidas) desde cualquier otra app del dispositivo, usando React Native con un módulo nativo propio para el manejo de los Intents entrantes.

---

## Contenido

- [Objetos Perdidos · Taller de Intents Nativos](#objetos-perdidos--taller-de-intents-nativos)
  - [Contenido](#contenido)
  - [Arquitectura del taller](#arquitectura-del-taller)
  - [Sección A · Intents salientes](#sección-a--intents-salientes)
    - [Panel 1 · "Llamador misterioso"](#panel-1--llamador-misterioso)
    - [Panel 2 · "Foto express" (con retorno)](#panel-2--foto-express-con-retorno)
  - [Sección B · Intents entrantes](#sección-b--intents-entrantes)
    - [Filtros en `AndroidManifest.xml`](#filtros-en-androidmanifestxml)
    - [Flujo de entrada de datos](#flujo-de-entrada-de-datos)
    - [Pantalla de recepción](#pantalla-de-recepción)
  - [Módulo nativo propio](#módulo-nativo-propio)
    - [`MainActivity.kt`: los dos puntos de entrada](#mainactivitykt-los-dos-puntos-de-entrada)
    - [Archivos del módulo](#archivos-del-módulo)
  - [Qué encontramos](#qué-encontramos)
  - [Estructura del proyecto](#estructura-del-proyecto)
  - [Cómo ejecutar y probar](#cómo-ejecutar-y-probar)
  - [Pruebas realizadas](#pruebas-realizadas)
  - [Conclusiones](#conclusiones)

Acceso: **Perfil → Herramientas del taller → Intents nativos**.

---

## Arquitectura del taller

|                    | Sección A · Salientes                        | Sección B · Entrantes                                        |
| ------------------ | -------------------------------------------- | ------------------------------------------------------------ |
| **Rol**            | Mi app **delega** tareas al sistema          | Mi app **recibe** contenido de otras apps                    |
| **Tipo de Intent** | Implícito, lanzado por mi app                | Implícito, resuelto por Android con los filtros del Manifest |
| **Casos**          | Marcador (`tel:`) y cámara (`IMAGE_CAPTURE`) | Texto (`text/plain`) e imagen (`image/*`)                    |

---

## Sección A · Intents salientes

### Panel 1 · "Llamador misterioso"

|                |                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acción**     | El usuario escribe un número y presiona **Iniciar dial**                                                                                      |
| **Mecánica**   | `Linking.openURL('tel:0987654321')` envía al sistema un Intent con el esquema URI `tel:`                                                      |
| **Resultado**  | La app pasa a segundo plano y se abre el **marcador nativo con el número ya digitado**. No llama hasta que el usuario presiona el botón verde |
| **Validación** | Número de al menos 7 dígitos; error controlado si no hay app de teléfono                                                                      |

### Panel 2 · "Foto express" (con retorno)

|                 |                                                                                                                                                                                                                                                          |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acción**      | El usuario presiona **Tomar foto**                                                                                                                                                                                                                       |
| **Mecánica**    | `launchCamera()` de `react-native-image-picker` lanza `MediaStore.ACTION_IMAGE_CAPTURE`. Al ser una solicitud **con retorno de datos (Activity Result)**, la app se pausa con `await` y el botón muestra el estado "esperando el resultado de la cámara" |
| **Resultado**   | El usuario toma y acepta la foto, el sistema cierra la cámara y devuelve el control. La app recibe los **bytes de la imagen (base64)** y los dibuja en el recuadro como `data:image/jpeg;base64,…`, junto con el tamaño (px), el peso (KB) y "RESULT_OK" |
| **Cancelación** | Si el usuario sale sin tomar la foto, se detecta `didCancel` (equivalente a `RESULT_CANCELED`) y se conserva la foto anterior                                                                                                                            |

<table>
  <tr>
    <td align="center"><img src="docs/capturas/intents-dial.png" width="200"/><br/><b>Marcador con el número</b></td>
    <td align="center"><img src="docs/capturas/intents-camara.png" width="200"/><br/><b>Miniatura capturada</b></td>
  </tr>
</table>

---

## Sección B · Intents entrantes

### Filtros en `AndroidManifest.xml`

Declarados **dentro de la Activity principal**, así la app no necesita estar abierta para recibir datos:

```xml
<activity
  android:name=".MainActivity"
  android:launchMode="singleTask"
  android:exported="true">

  <!-- Receptor de Chismes -->
  <intent-filter>
    <action android:name="android.intent.action.SEND" />
    <category android:name="android.intent.category.DEFAULT" />
    <data android:mimeType="text/plain" />
  </intent-filter>

  <!-- Lector de Imágenes -->
  <intent-filter>
    <action android:name="android.intent.action.SEND" />
    <category android:name="android.intent.category.DEFAULT" />
    <data android:mimeType="image/*" />
  </intent-filter>
</activity>
```

| Caso de uso         | Action                       | MimeType     | Origen probado                         |
| ------------------- | ---------------------------- | ------------ | -------------------------------------- |
| Receptor de Chismes | `android.intent.action.SEND` | `text/plain` | Chrome (compartir enlace), comando ADB |
| Lector de Imágenes  | `android.intent.action.SEND` | `image/*`    | Archivos / Galería del emulador        |

- **Triple coincidencia:** Android valida la **acción** (`SEND`), la **categoría** (`DEFAULT`, obligatoria para todo Intent implícito) y el **tipo MIME**.
- `android:exported="true"` es obligatorio desde Android 12 para que otras apps puedan abrir la Activity.
- `launchMode="singleTask"` hace que, si la app ya está abierta, Android **reutilice** la misma Activity y entregue el nuevo Intent en `onNewIntent`.

### Flujo de entrada de datos

```
01 Selección   →  02 Compartir   →  03 Tu app        →  04 Inyección              →  05 Dibujo
Foto o enlace     Botón global      Aparece en el       Android abre MainActivity    Se extrae EXTRA_TEXT
en otra app       "Compartir"       selector            con el Intent                o el Uri de EXTRA_STREAM
```

### Pantalla de recepción

| Estado           | Caja de texto                                                 | Contenedor de imagen                               |
| ---------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| Sin datos        | `[ Aquí aparecerá el texto compartido ]`                      | "Contenedor dinámico para imagen recibida"         |
| **Llega texto**  | Muestra el enlace o mensaje                                   | Se limpia: _"Sin imagen: el dato actual es texto"_ |
| **Llega imagen** | Se limpia: _"El dato actual es un archivo binario (image/…)"_ | Muestra la imagen y su Uri `content://media/...`   |

La pantalla también muestra **de dónde llegó el dato** ("App cerrada (onCreate)" o "App abierta (onNewIntent)") y la hora, y tiene un botón para limpiar y esperar otro dato.

<table>
  <tr>
    <td align="center"><img src="docs/capturas/intents-texto.png" width="200"/><br/><b>Texto recibido</b></td>
    <td align="center"><img src="docs/capturas/intents-imagen.png" width="200"/><br/><b>Imagen recibida</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/capturas/intents-validacion-texto.png" width="200"/><br/><b>Validación: texto</b></td>
    <td align="center"><img src="docs/capturas/intents-validacion-binario.png" width="200"/><br/><b>Validación: binario</b></td>
  </tr>
</table>

---

## Módulo nativo propio

React Native no expone los extras de un `ACTION_SEND`, así que se creó un **módulo nativo pequeño en Kotlin** (sin C++) que conecta el ciclo de vida de la Activity con JavaScript.

```
Android: Compartir ─▶ MainActivity.onCreate / onNewIntent
                           │
                 IntentCompartido.procesar(intent)   ← lee EXTRA_TEXT o EXTRA_STREAM
                           │
          ┌────────────────┴─────────────────┐
  App cerrada: guarda el dato "pendiente"      App abierta: emite el evento "datoCompartido"
          │                                    │
  JS: obtenerPendiente()                       JS: escucharCompartidos(...)
          └────────────────┬─────────────────┘
                  CompartidoContext → navega a "Intents · Entrantes"
```

### `MainActivity.kt`: los dos puntos de entrada

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(null)
  IntentCompartido.procesar(intent, "onCreate")        // App CERRADA
}

override fun onNewIntent(intent: Intent) {
  super.onNewIntent(intent)
  setIntent(intent)                                     // reemplaza el Intent anterior
  IntentCompartido.procesar(intent, "onNewIntent")      // App ABIERTA
}
```

### Archivos del módulo

| Archivo                             | Responsabilidad                                                                                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `IntentCompartido.kt`               | Inspecciona el Intent: si es `text/*` extrae `EXTRA_TEXT`; si es `image/*` extrae el `Uri` de `EXTRA_STREAM` (con la API nueva en Android 13+). Marca el Intent como procesado para no repetirlo |
| `CompartidoModule.kt`               | Puente hacia JavaScript: `obtenerPendiente()` (app cerrada) y el evento `datoCompartido` (app abierta)                                                                                           |
| `CompartidoPackage.kt`              | Registra el módulo en `MainApplication.kt`                                                                                                                                                       |
| `src/servicios/compartido.ts`       | Lado JavaScript: `obtenerPendiente()` y `escucharCompartidos()` con `NativeEventEmitter`                                                                                                         |
| `src/context/CompartidoContext.tsx` | Guarda **un solo dato a la vez** (texto o imagen) y abre la pestaña Entrantes                                                                                                                    |
| `src/navigation/navegacion.ts`      | Navega desde fuera de una pantalla (`navigationRef`), incluso si la navegación aún no está lista                                                                                                 |

**Buenas prácticas aplicadas** (según la guía de Intents):

- ✅ `android:exported` declarado (Android 12+).
- ✅ Verificación previa: errores controlados si no hay app de teléfono o cámara.
- ✅ **Extras ligeros:** la imagen entrante llega como **Uri**, no como bytes pesados.

---

## Qué encontramos

| Tema                                | Hallazgo                                                                                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`Linking` no sirve para recibir** | El PDF sugiere `Linking`, pero `Linking.getInitialURL()` solo lee URLs (`ACTION_VIEW`). **No emite eventos para `ACTION_SEND`** ni lee `EXTRA_TEXT` / `EXTRA_STREAM`                                                           |
| **Librería del ecosistema**         | Probamos `react-native-nitro-share-intent`. Falló al compilar en Windows: su parte en C++ entró en un ciclo de CMake/Ninja (`build.ninja still dirty after 100 tries`) y generó rutas de más de 260 caracteres                 |
| **Solución**                        | Un **módulo nativo propio** en Kotlin, sin C++: más simple, más confiable y con control total sobre `onCreate` y `onNewIntent`                                                                                                 |
| **API protegida**                   | En versiones recientes de React Native, `reactApplicationContext` es `protected`. Hubo que exponer una función pública (`estaActivo()`) en el módulo                                                                           |
| **Marcador**                        | `Linking.openURL('tel:')` lanza un Intent `ACTION_VIEW` con el esquema `tel:`. Para ese esquema, Android abre el marcador **sin llamar**, con el mismo resultado que `ACTION_DIAL`                                             |
| **Cámara**                          | `ACTION_IMAGE_CAPTURE` en nativo devuelve un `Bitmap` pequeño en el extra `"data"`. `react-native-image-picker` usa un archivo temporal y lo reduce, así que se obtiene una miniatura de mejor calidad con sus bytes en base64 |
| **`singleTask`**                    | Es la clave del criterio "persistencia en segundo plano": sin `onNewIntent` + `setIntent`, la app ignoraría el dato nuevo o se comportaría mal al estar abierta                                                                |

---

## Estructura del proyecto

```
android/app/src/main/
├── AndroidManifest.xml                  # 2 intent-filters ACTION_SEND
└── java/com/objetosperdidos/
    ├── MainActivity.kt                  # onCreate + onNewIntent
    ├── MainApplication.kt               # registra CompartidoPackage
    ├── IntentCompartido.kt              # lee EXTRA_TEXT / EXTRA_STREAM
    ├── CompartidoModule.kt              # puente hacia JavaScript
    └── CompartidoPackage.kt
src/
├── screens/IntentsScreen.tsx            # pestañas Salientes / Entrantes
├── servicios/compartido.ts              # obtenerPendiente + escucharCompartidos
├── context/CompartidoContext.tsx        # dato recibido (texto o imagen)
└── navigation/navegacion.ts             # navegación desde fuera de las pantallas
```

---

## Cómo ejecutar y probar

```bash
npm install
npm start          # terminal 1
npm run android    # terminal 2
```

> `android/gradle.properties` está configurado con `reactNativeArchitectures=x86_64` para compilar más rápido en el emulador. Para un celular real, usa `armeabi-v7a,arm64-v8a,x86,x86_64`.

**Probar el texto entrante:** en el emulador, Chrome → ⋮ → **Compartir → Objetos Perdidos**.

**Probar la imagen entrante:** arrastra una foto a la ventana del emulador (se guarda en Descargas) → app **Archivos** → mantén presionada la foto → **Compartir → Objetos Perdidos**.

**Enviar el Intent a mano con ADB:**

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" shell am start -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT "Encontre_una_mochila_azul"
```

---

## Pruebas realizadas

| #   | Criterio        | Prueba                                 | Resultado                                                 |
| --- | --------------- | -------------------------------------- | --------------------------------------------------------- |
| 1   | Marcador        | Iniciar dial con `0987654321`          | Se abre el Teléfono con el número, sin llamar ✅          |
| 2   | Marcador        | Iniciar dial sin número                | Mensaje de validación ✅                                  |
| 3   | Cámara          | Tomar y aceptar la foto                | La miniatura aparece con "RESULT_OK" ✅                   |
| 4   | Cámara          | Salir de la cámara sin tomar foto      | "RESULT_CANCELED" y se conserva la foto anterior ✅       |
| 5   | Filtros         | Abrir "Compartir" en Chrome o Archivos | Objetos Perdidos aparece en la lista ✅                   |
| 6   | **App cerrada** | Compartir un enlace con la app cerrada | Arranca en Entrantes con el texto ("onCreate") ✅         |
| 7   | **App abierta** | Compartir una foto con la app abierta  | Cambia a Entrantes **sin reiniciarse** ("onNewIntent") ✅ |
| 8   | **Validación**  | Imagen → luego texto                   | El contenedor de imagen se limpia ✅                      |
| 9   | **Validación**  | Texto → luego imagen                   | El texto indica "archivo binario" ✅                      |
| 10  | ADB             | Enviar `ACTION_SEND` desde la terminal | El texto aparece al instante ✅                           |

---

## Conclusiones

- **Los Intents son el pegamento de Android:** con unas pocas líneas, la app usa el marcador y la cámara del sistema sin reprogramarlos, y recibe contenido de cualquier app instalada.
- **Declarar no es lo mismo que procesar:** los filtros del Manifest hacen que la app _aparezca_ en Compartir, pero hay que leer el Intent en el ciclo de vida (`onCreate` y `onNewIntent`) para _usar_ el dato.
- **El ciclo de vida importa:** con `singleTask`, una app abierta no se reinicia. Si no se maneja `onNewIntent`, el dato nuevo se pierde. Ese es el caso que más se evalúa.
- **Un framework multiplataforma no cubre todo:** React Native resuelve bien el marcador y la cámara, pero para recibir `ACTION_SEND` hizo falta bajar al código nativo. Cuando la librería del ecosistema falló, un módulo propio pequeño fue la solución más confiable.
- **Validar el tipo de dato** (texto vs. binario) evita mostrar información inconsistente y deja claro qué recibió la app.

---
