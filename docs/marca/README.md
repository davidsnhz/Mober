# Guía de marca de Mober

Una página con lo necesario para que Mober se vea siempre igual, dentro y fuera de la app. Los
archivos de esta carpeta se generan con `npm run icons` (scripts/generate-icons.mjs); no se editan
a mano.

## Logotipo

| Sobre claro                               | Sobre oscuro                                        |
| ----------------------------------------- | --------------------------------------------------- |
| ![Logotipo de Mober](logotipo.svg)        | ![Logotipo de Mober en blanco](logotipo-blanco.svg) |
| `logotipo.svg`: negro tinta y € `#009A58` | `logotipo-blanco.svg`: blanco y € `#00C26F`         |

"mob€r": "mober" en Inter Bold, minúsculas y con el espaciado algo cerrado (−4 %), con la "e"
cambiada por un € de Inter Black al 76 % del tamaño, que así mide y pesa como las demás letras. El
€ es el único elemento de color del logo. En un texto el nombre se escribe normal: Mober.

- **Espacio libre:** alrededor del logo, como mínimo la altura de la "o". Los SVG ya lo incluyen.
- **Tamaño mínimo:** 16 px de cuerpo. Por debajo, usa el símbolo.

## Símbolo e icono

| Icono de la app                | Símbolo sobre claro     | Símbolo sobre oscuro                     |
| ------------------------------ | ----------------------- | ---------------------------------------- |
| ![Icono](icono.svg)            | ![Símbolo](simbolo.svg) | ![Símbolo en blanco](simbolo-blanco.svg) |
| `icono.svg`: fondo negro tinta | `simbolo.svg`           | `simbolo-blanco.svg`                     |

La "m" con el € pequeño arriba a la derecha: el logotipo es para tamaños grandes y el símbolo
para los pequeños (icono, pestaña del navegador, notificaciones). El conjunto va desplazado un poco a la izquierda para que se vea
centrado: el € pesa menos que la "m". En las versiones monocromas (icono tintado de iOS, icono
monocromo de Android, notificaciones) el € va en blanco como la "m".

## Color

| Color       | Hex       | Uso                                                           |
| ----------- | --------- | ------------------------------------------------------------- |
| Negro tinta | `#0B0B0C` | Texto, tarjeta del total, icono                               |
| Blanco      | `#FFFFFF` | Tarjetas y texto en modo oscuro                               |
| Gris niebla | `#F4F4F2` | Fondo de la app y de la pantalla de carga                     |
| Gris texto  | `#6E6E6A` | Texto secundario                                              |
| Verde Mober | `#00C26F` | Botones, € sobre negro, icono. El texto encima, siempre negro |
| Verde €     | `#009A58` | € de las cantidades grandes y del logo sobre fondo claro      |
| Verde texto | `#067A46` | Enlaces y texto verde sobre blanco                            |

El verde nunca ocupa más del 10 % de la pantalla: aparece solo donde hay dinero o una acción.

## Tipografía

Inter en todo, con cifras tabulares en las cantidades. Solo estos tamaños (`typeScale` en
src/theme/theme.ts; la app no acepta otros):

| Nombre     | Tamaño | Uso                                           |
| ---------- | ------ | --------------------------------------------- |
| caption    | 12     | Etiquetas pequeñas y notas                    |
| footnote   | 13     | Texto secundario de las filas, cabeceras      |
| subhead    | 15     | Texto de apoyo, chips, opciones               |
| body       | 16     | Nombres, conceptos y cantidades de las listas |
| headline   | 17     | Títulos de hojas y modales, botones grandes   |
| title      | 20     | Títulos de pantalla y nombre de la persona    |
| largeTitle | 26     | Estado vacío y teclado numérico               |
| display    | 48–56  | Cantidades protagonistas                      |

## Voz

- Desde el punto de vista de quien usa Mober: lo que te deben se **cobra**. "Pagado" solo
  aparece en los mensajes que mandas a la otra persona.
- Frases cortas y en tú. Nunca culpabiliza ni mete prisa: "Nadie te debe nada", "Te recuerdo los
  20 € de la cena".
- Eslogan: **Lo que te deben, recordado.**

## Lo que no se hace

- Cambiar el color del €, o moverlo: en el logotipo va en lugar de la "e" y en el símbolo arriba a
  la derecha de la "m".
- Estirar, inclinar, añadir sombras, degradados o contornos.
- Poner el logo sobre fotos o sobre el verde.
- Texto blanco sobre el verde Mober.
- Emojis, ilustraciones o iconos decorativos.
