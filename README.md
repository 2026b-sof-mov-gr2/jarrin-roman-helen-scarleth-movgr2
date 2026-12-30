# Informe: clonación de la interfaz de WhatsApp en React Native

**Taller:** Native UI Re-Engineering & UX Analysis  
**Institución:** Escuela Politécnica Nacional, Facultad de Ingeniería de Sistemas  
**Docente:** Vicente Adrián Eguez Sarzosa  
**Estudiante:** Helen Jarrin  
**Grupo:** GR2SW

## Contenido

- [Informe: clonación de la interfaz de WhatsApp en React Native](#informe-clonación-de-la-interfaz-de-whatsapp-en-react-native)
  - [Contenido](#contenido)
  - [1. Resumen](#1-resumen)
  - [2. Objetivos y alcance](#2-objetivos-y-alcance)
  - [3. Fase A: selección y análisis](#3-fase-a-selección-y-análisis)
    - [3.1 Mercado objetivo](#31-mercado-objetivo)
    - [3.2 Psicología del color](#32-psicología-del-color)
    - [3.3 Auditoría de componentes](#33-auditoría-de-componentes)
  - [4. Fase B: desarrollo técnico](#4-fase-b-desarrollo-técnico)
    - [4.1 Tecnologías](#41-tecnologías)
    - [4.2 Estructura del proyecto](#42-estructura-del-proyecto)
    - [4.3 Modelos de datos](#43-modelos-de-datos)
    - [4.4 Implementación de las listas](#44-implementación-de-las-listas)
    - [4.5 Microanimaciones](#45-microanimaciones)
  - [5. Fase C: crítica y mejora](#5-fase-c-crítica-y-mejora)
    - [5.1 Falla detectada](#51-falla-detectada)
    - [5.2 Mejora implementada](#52-mejora-implementada)
    - [5.3 Comparación](#53-comparación)
  - [6. Resultados y pruebas](#6-resultados-y-pruebas)
  - [7. Limitaciones](#7-limitaciones)
  - [8. Conclusiones](#8-conclusiones)
  - [9. Cómo ejecutar el proyecto](#9-cómo-ejecutar-el-proyecto)
  - [10. Referencias](#10-referencias)

## 1. Resumen

Este proyecto replica la interfaz de WhatsApp para Android, en modo oscuro, con React Native y TypeScript. Incluye tres listas distintas: chats, mensajes y llamadas. Toda la interfaz usa componentes nativos, sin WebViews.

El análisis encontró que WhatsApp no ofrece filtros a la vista por tipo de mensaje dentro de una conversación. El clon los agrega, y permite volver desde cada resultado a su lugar en el chat.

Es un trabajo académico sin relación con WhatsApp ni Meta. Todos los datos son ficticios.

## 2. Objetivos y alcance

**Objetivo general.** Replicar una interfaz móvil compleja, con listas eficientes y fidelidad visual, y proponer una mejora sustentada.

**Objetivos específicos**

- Analizar el mercado y la psicología del color de la aplicación.
- Implementar tres listas diferentes con datos simulados extensos.
- Incluir microanimaciones de entrada, de presión y de carga.
- Detectar una falla de la aplicación original y resolverla en el clon.

**Alcance.** Solo se replica la interfaz. No hay backend, cuentas ni envío real de mensajes.

## 3. Fase A: selección y análisis

### 3.1 Mercado objetivo

WhatsApp se dirige a casi cualquier persona con celular. La empresa habla de tres mil millones de usuarios en el mundo [1].

| Aspecto              | Perfil                                                                        | Efecto en el diseño                               |
| -------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------- |
| Edad                 | Desde los 13 años [2], sin límite superior                                    | Texto legible, íconos conocidos y pocas pantallas |
| Intereses            | Hablar con familia y amigos, coordinar estudios o trabajo, comprar a negocios | La lista de chats es la pantalla de inicio        |
| Nivel socioeconómico | Todos: la app es gratuita                                                     | Debe funcionar bien en teléfonos de gama baja     |

En Ecuador había 15,6 millones de usuarios de internet en octubre de 2026, el 84,2 % de la población [3]. Esa cifra representa el mercado disponible, no los usuarios de WhatsApp.

### 3.2 Psicología del color

Los colores se midieron sobre capturas propias de la aplicación original.

| Uso                      | Color              | Código    | Qué comunica                                |
| ------------------------ | ------------------ | --------- | ------------------------------------------- |
| Botones y contadores     | Verde vivo         | `#21C063` | Acción, disponibilidad y cercanía           |
| Filtro y pestaña activos | Verde oscuro       | `#103629` | Selección, sin competir con el primario     |
| Burbuja enviada          | Verde profundo     | `#134D37` | Distingue lo propio y mantiene la identidad |
| Fondo principal          | Casi negro azulado | `#0B1014` | Descanso visual y concentración             |
| Burbuja recibida         | Gris oscuro        | `#1F272A` | Neutralidad; separa sin líneas              |
| Buscador                 | Gris oscuro        | `#23282C` | Indica dónde se puede tocar                 |

**Por qué verde.** Se asocia con equilibrio, seguridad y comunicación abierta. También es el color habitual del botón de contestar una llamada.

**Por qué tantos neutros.** En su rediseño de 2024, el equipo de WhatsApp aumentó los tonos neutros para usar el verde de forma más selectiva. También oscureció el modo oscuro para reducir la fatiga visual [4].

### 3.3 Auditoría de componentes

| Lista    | Contenido                                        | Reto de renderizado                          |
| -------- | ------------------------------------------------ | -------------------------------------------- |
| Chats    | Avatar, nombre, último mensaje, hora y no leídos | Muchas filas que cambian con los filtros     |
| Mensajes | Texto, enlaces, fotos y documentos               | Altura variable y gran cantidad de elementos |
| Llamadas | Avatar, nombre, dirección y fecha                | Filas iguales con un encabezado propio       |

## 4. Fase B: desarrollo técnico

### 4.1 Tecnologías

| Herramienta                     | Uso                                     |
| ------------------------------- | --------------------------------------- |
| React Native 0.88 y Expo SDK 58 | Base de la aplicación                   |
| TypeScript en modo estricto     | Modelos de datos y detección de errores |
| FlashList 2                     | Listas de chats y mensajes              |
| Reanimated 4                    | Animaciones                             |
| React Navigation 7              | Pestañas y navegación entre pantallas   |

### 4.2 Estructura del proyecto

```
src/
├── components/   piezas visuales reutilizables
├── context/      estado compartido de los chats
├── data/         generadores de datos simulados
├── hooks/        lógica de filtros, búsqueda y envío
├── screens/      pantallas
├── theme/        colores y espaciados
├── types/        modelos de datos
└── utils/        formato de fechas y de texto
```

Los componentes dibujan, los hooks contienen la lógica y los datos se generan aparte. Así cada archivo tiene una sola responsabilidad, el primer principio de SOLID.

### 4.3 Modelos de datos

`Message` es una unión de cuatro tipos: texto, enlace, foto y documento. TypeScript exige que cada tipo tenga sus propios campos, y la burbuja decide qué dibujar según `type`.

```ts
export type Message =
  | TextMessage
  | LinkMessage
  | PhotoMessage
  | DocumentMessage;
```

### 4.4 Implementación de las listas

| Lista    | Componente  | Elementos             | Optimización                                                |
| -------- | ----------- | --------------------- | ----------------------------------------------------------- |
| Chats    | `FlashList` | 200, con 2 archivados | Reciclaje de celdas y filas con `memo`                      |
| Mensajes | `FlashList` | 1000 por chat         | `getItemType` recicla cada celda con otra de la misma forma |
| Llamadas | `FlatList`  | 100                   | `getItemLayout` evita medir filas de altura fija            |

No se usó `ScrollView` con `.map()` para estas listas porque dibujaría todos los elementos a la vez.

### 4.5 Microanimaciones

- **Carga:** siluetas que parpadean antes de mostrar los chats.
- **Entrada:** la lista de chats y los mensajes enviados aparecen con desplazamiento.
- **Presión:** los botones se encogen ligeramente al tocarlos.
- **Cambio de estado:** el micrófono se convierte en botón de enviar al escribir.

## 5. Fase C: crítica y mejora

### 5.1 Falla detectada

WhatsApp no ofrece filtros a la vista por tipo de mensaje dentro de una conversación. Encontrar un documento antiguo, sin recordar su nombre ni su fecha, obliga a salir del chat.

| Ayuda existente                              | Limitación                                                      |
| -------------------------------------------- | --------------------------------------------------------------- |
| Buscador del chat                            | Muestra un campo de texto y un calendario, sin filtros por tipo |
| Archivos multimedia, enlaces y documentos    | Está en la información del contacto, fuera de la conversación   |
| Mensajes fijados                             | Máximo tres por chat [5]                                        |
| Filtros Todos, No leídos, Favoritos y Grupos | Ordenan la lista de chats, no los mensajes                      |

### 5.2 Mejora implementada

El clon lleva los filtros al interior del chat: Todos, Destacados, Enlaces, Fotos y Documentos.

1. El usuario toca un filtro y la conversación muestra solo ese tipo de mensaje, con el número de resultados.
2. Al tocar un resultado, el chat vuelve a ese punto y resalta el mensaje.
3. Al mantener presionado un mensaje, se destaca o deja de estarlo.

**Sustento.** Los usuarios ya conocen este patrón, porque WhatsApp lo usa en la lista de chats. Además, el resultado conserva su contexto: se ve de qué se hablaba en ese momento.

**Sustento técnico.** El filtro trabaja sobre los datos con `useMemo`, y la lista solo dibuja los resultados cercanos a la pantalla. El componente `FilterChips` es genérico y se reutiliza en ambas pantallas.

### 5.3 Comparación

| Criterio                                      | WhatsApp | Clon |
| --------------------------------------------- | -------- | ---- |
| Toques para ver los documentos, desde el chat | 3        | 1    |
| Hay que salir de la conversación              | Sí       | No   |

En el clon puede ser necesario deslizar la fila de filtros para ver "Documentos".

## 6. Resultados y pruebas

Capturas del clon en un emulador Pixel 7 de Android Studio:

|                                                Lista de chats                                                |                                                        Conversación                                                        |
| :----------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/capturas/01-chats.png" width="300" alt="Lista de chats con filtros, archivados y contadores"> | <img src="docs/capturas/02-conversacion.png" width="300" alt="Conversación de grupo con textos, un documento y un enlace"> |

|                                           Mejora: filtro de enlaces                                            |                                                Lista de llamadas                                                |
| :------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------: |
| <img src="docs/capturas/03-filtro-enlaces.png" width="300" alt="Conversación filtrada que muestra 56 enlaces"> | <img src="docs/capturas/04-llamadas.png" width="300" alt="Lista de llamadas recientes con una perdida en rojo"> |

El engranaje gris pertenece a las herramientas de desarrollo de Expo.

| Prueba                                             | Resultado                                        |
| -------------------------------------------------- | ------------------------------------------------ |
| Verificación de tipos con TypeScript               | Sin errores                                      |
| Las tres listas se muestran en el emulador Pixel 7 | Correcto                                         |
| Filtro de enlaces en un chat de 1000 mensajes      | 56 resultados                                    |
| Volver al mensaje, destacar y enviar               | Correcto en navegador                            |
| Teclado sin tapar el campo de texto                | [COMPLETAR: probar en el emulador]               |
| Fluidez del scroll en FPS                          | [COMPLETAR: medir con el monitor de rendimiento] |

## 7. Limitaciones

- Los mensajes enviados se pierden al salir del chat, porque no hay almacenamiento.
- Las fotos y los avatares son simulados.
- La cámara, los adjuntos, las llamadas y los menús son solo visuales.
- Novedades y Comunidades son versiones simplificadas; no forman parte de las tres listas evaluadas.

## 8. Conclusiones

1. La lista adecuada depende de los datos. Las filas de altura variable se benefician del reciclaje por tipo de `FlashList`; las de altura fija funcionan con `FlatList` y `getItemLayout`.
2. El color cumple una función: WhatsApp reserva el verde vivo para lo que requiere atención y deja el resto en tonos neutros.
3. Una mejora útil no siempre es una función nueva. En este caso bastó con acercar una que existía a donde el usuario la necesita.

## 9. Cómo ejecutar el proyecto

**Requisitos:** Node.js 22.13 o superior de la rama 22, o 24.3 o superior de la 24, y Android Studio con un emulador.

1. Encender el emulador desde el Device Manager de Android Studio.
2. Ejecutar en la carpeta del proyecto:

```
npm install
npm run android
```

## 10. Referencias

1. WhatsApp. [Preguntas sobre privacidad](https://www.whatsapp.com/privacyquestions?lang=es).
2. WhatsApp. [Condiciones del servicio, Región Europea](https://whatsapp.com/legal/terms-of-service-eea?lang=es).
3. DataReportal. [Digital 2027: Ecuador](https://datareportal.com/reports/digital-2027-ecuador).
4. Yaniv, I. (2024). [Keeping WhatsApp fresh, simple and approachable](https://www.meta.com/design-at-meta/blog/whatsapp-user-interface-update/). Design at Meta.
5. WhatsApp. [Organiza tus mensajes](https://www.whatsapp.com/messaging?lang=es).
