# Mober

App para iOS y Android para apuntar quién te debe dinero, cuánto y por qué. Luego te lo
recuerda sola con notificaciones. El nombre viene de _money_ + _remember_.

Apuntar una deuda son unos segundos: cantidad, nombre y, si quieres, el concepto. No hay
cuentas ni servidor, todo se queda en el móvil. También la he sacado como web para poder
pasar un enlace y probarla.

**Versión web:** https://moberapp.vercel.app

**Repositorio:** https://github.com/davidsnhz/Mober

## Capturas

|               Inicio                |                  Nueva deuda                  |              Detalle de persona               |
| :---------------------------------: | :-------------------------------------------: | :-------------------------------------------: |
| ![Inicio](docs/capturas/inicio.jpg) | ![Nueva deuda](docs/capturas/nueva-deuda.jpg) | ![Detalle](docs/capturas/detalle-persona.jpg) |

|                Ajustes                |                   Modo oscuro                   |
| :-----------------------------------: | :---------------------------------------------: |
| ![Ajustes](docs/capturas/ajustes.jpg) | ![Modo oscuro](docs/capturas/inicio-oscuro.jpg) |

## Qué hace

- En el inicio sale el total y una fila por persona, con las deudas más viejas arriba. Las que
  pasan de un mes llevan la etiqueta "+30 días".
- Para apuntar una deuda hay un teclado numérico propio y los nombres se autocompletan sin
  mirar mayúsculas ni tildes, así "Pedro" y "pedro" son la misma persona.
- En el detalle de cada persona deslizas a la derecha para marcar como cobrada (con 5 segundos
  para deshacer) y ves el historial de lo que ya te han devuelto.
- Recordar por WhatsApp: abre el chat con el mensaje escrito en el tono que elijas (amable,
  directo, con humor o una plantilla tuya). No se manda solo, siempre lo revisas antes.
- Notificaciones locales: un resumen cada cierto tiempo y avisos a los 7 y 30 días, nunca más
  de una al día. Traen botones de "Cobrado" y "Recordar a...".
- En ajustes eliges cada cuánto y a qué hora avisa, puedes ocultar las cantidades, cambiar el
  tema y exportar una copia en JSON.

## Con qué está hecha

React Native con Expo (SDK 58) y TypeScript. Expo Router para la navegación, Zustand para el
estado y expo-sqlite para guardar los datos, detrás de un repositorio para poder cambiarlo. Las
notificaciones son de expo-notifications y los gestos de gesture-handler + reanimated. La web
es react-native-web exportada como SPA en Vercel. Tests con Jest, y ESLint + Prettier.

### Estructura

```
src/
  app/         Rutas (Expo Router): inicio, nueva-deuda, persona/[id], historial, ajustes…
  theme/       Tokens de diseño: colores (claro y oscuro), tipografía, radios
  db/          Repositorio: interfaz, SQLite, localStorage de reserva y migraciones
  store/       Stores de Zustand y selectores
  features/    Pantallas y lógica por función: home, debts, person, settings,
               notifications, whatsapp, contacts
  components/  Componentes reutilizables: botones, hojas, teclado, fila deslizable…
  lib/         Utilidades puras: dinero, fechas, texto, teléfono
```

El dinero se guarda en céntimos (`amount_cents INTEGER`) para no tener problemas con los
decimales, y solo se formatea al enseñarlo (`Intl`, `es-ES`).

## Ejecutarla en local

Hace falta Node 20 o más.

```bash
npm install
```

```bash
npm run web
```

Se abre en `http://localhost:8081`. En modo de desarrollo la web guarda los datos en
`localStorage`; para probarla tal y como se despliega (con SQLite en el navegador):

```bash
npm run build:web
```

```bash
npm run serve:web
```

Otros comandos:

| Comando             | Qué hace                                     |
| ------------------- | -------------------------------------------- |
| `npm test`          | Tests con Jest                               |
| `npm run typecheck` | Comprobación de tipos                        |
| `npm run lint`      | ESLint                                       |
| `npm run format`    | Prettier                                     |
| `npm run check`     | Tipos + lint + tests                         |
| `npm run icons`     | Regenera los iconos a partir de la identidad |

## Probarla en el móvil

### Como web

Abre https://moberapp.vercel.app en el navegador del móvil. Para tenerla como una app:

- **iPhone (Safari):** Compartir → _Añadir a pantalla de inicio_.
- **Android (Chrome):** menú ⋮ → _Añadir a pantalla de inicio_ o _Instalar app_.

La dirección anterior, https://mober-beta.vercel.app, redirige a esta. En web los datos se
guardan en el navegador y por dirección, así que lo apuntado en la antigua no pasa a la nueva.

En web no existen las notificaciones, vincular contactos ni la vibración: aparecen desactivados
con la nota "Disponible en la app de iOS y Android".

### Con Expo Go

Instala [Expo Go](https://expo.dev/go) en el móvil, con el móvil y el ordenador en la misma wifi:

```bash
npx expo start --go
```

Escanea el código QR con la cámara (iPhone) o desde Expo Go (Android). Expo Go sirve para ver
las pantallas y los gestos, pero **no** para probar las notificaciones con botones ni los
contactos: para eso hace falta un development build.

### Con un development build

El development build es tu propia app con las herramientas de desarrollo dentro. Necesitas una
cuenta gratuita de [Expo](https://expo.dev):

```bash
npx eas-cli@latest login
```

```bash
npx eas-cli@latest build --profile development --platform android
```

Al terminar, EAS te da un enlace para instalar el APK en el móvil. Después arranca el servidor y
abre la app instalada:

```bash
npx expo start --dev-client
```

Para iPhone necesitas una cuenta de Apple Developer:

```bash
npx eas-cli@latest build --profile development --platform ios
```

## Publicar en las tiendas

```bash
npx eas-cli@latest build --profile production --platform all
```

```bash
npx eas-cli@latest submit --profile production --platform all
```

El identificador de la app es `com.mober.app` en las dos plataformas. El perfil `preview` genera
un APK instalable para repartir entre amigos antes de publicar:

```bash
npx eas-cli@latest build --profile preview --platform android
```

## Desplegar la web

La web se despliega en [Vercel](https://vercel.com) y cada push a `main` publica una versión
nueva. La configuración está en [`vercel.json`](vercel.json):

- Compilación: `npx expo export -p web`, que genera la carpeta `dist`.
- Todas las rutas se reescriben a `/index.html` (es una SPA).
- Cabeceras `Cross-Origin-Embedder-Policy` y `Cross-Origin-Opener-Policy`, necesarias para que
  expo-sqlite funcione en el navegador.

Para desplegar a mano:

```bash
npx vercel --prod
```

### Persistencia en web

Mober usa expo-sqlite también en el navegador cuando este lo permite. Si el navegador no lo
soporta, usa `localStorage` detrás de la misma interfaz del repositorio, sin que la app note la
diferencia. La elección se recuerda para que los datos no cambien de sitio entre visitas.

## Documentación del proyecto

- [Documento de proyecto](docs/Mober-documento.md): funciones, notificaciones, identidad y hoja
  de ruta.
- [Pantallas de diseño](docs/diseno/): las ocho pantallas de referencia.
- [Guía de marca](docs/marca/): logotipo e icono en SVG, colores, tipografía y voz.

Cosas que de momento no voy a meter: widget, pagos parciales, dividir gastos, fecha prometida,
Face ID, cuentas/nube y la pestaña "Yo debo".
