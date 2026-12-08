// Genera todos los iconos de Mober a partir de la identidad: una "m" de Inter 700 con el símbolo
// del euro pequeño y verde arriba a la derecha. Uso: npm run icons
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import opentype from 'opentype.js';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fontFile = resolve(root, 'node_modules/@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf');
const fontData = readFileSync(fontFile);
const font = opentype.parse(
  fontData.buffer.slice(fontData.byteOffset, fontData.byteOffset + fontData.byteLength),
);

const INK = '#0B0B0C';
const WHITE = '#FFFFFF';
const GREEN = '#00C26F';
// € sobre fondo claro: el verde Mober algo más oscuro, como en la app (src/theme/theme.ts).
const GREEN_SYMBOL = '#009A58';

// Medidas del diseño (icono de 140 px): "m" a 100 px y "€" a 35 px.
const DESIGN = 140;
const M_SIZE = 100;
const EURO_SIZE = 35;
const M_BASELINE = 100.4;
const EURO_BASELINE = 54.9;
const EURO_RIGHT = 127;
// Centrado óptico: con la "m" centrada, el € carga el conjunto hacia la derecha (7,7 px de 140).
// Se corrige algo más de la mitad, porque el € es pequeño y pesa menos que la "m".
const OPTICAL_SHIFT = -5;

/** Trazados de la marca en el lienzo de 140 px. */
function markPaths(mColor, euroColor) {
  const mWidth = font.getAdvanceWidth('m', M_SIZE);
  const euroWidth = font.getAdvanceWidth('€', EURO_SIZE);
  const mLeft = (DESIGN - mWidth) / 2 + OPTICAL_SHIFT;
  const euroLeft = EURO_RIGHT - euroWidth + OPTICAL_SHIFT;
  const m = font.getPath('m', mLeft, M_BASELINE, M_SIZE).toPathData(2);
  const euro = font.getPath('€', euroLeft, EURO_BASELINE, EURO_SIZE).toPathData(2);
  return `<path d="${m}" fill="${mColor}"/><path d="${euro}" fill="${euroColor}"/>`;
}

/**
 * SVG cuadrado de `size` px con la marca escalada a `scale` (1 = como en el diseño) y centrada.
 * `background` es opcional; `radius` redondea el fondo (en proporción al lado).
 */
function svg({
  size,
  scale = 1,
  background = null,
  radius = 0,
  mColor = WHITE,
  euroColor = GREEN,
}) {
  const factor = (size / DESIGN) * scale;
  const offset = (size - DESIGN * factor) / 2;
  const rect = background
    ? `<rect width="${size}" height="${size}" rx="${size * radius}" fill="${background}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${rect}<g transform="translate(${offset} ${offset}) scale(${factor})">${markPaths(mColor, euroColor)}</g></svg>`;
}

async function write(file, options) {
  const target = resolve(root, file);
  mkdirSync(dirname(target), { recursive: true });
  await sharp(Buffer.from(svg(options)))
    .png()
    .toFile(target);
  console.warn(`  ${file} (${options.size} px)`);
}

function loadFont(weight) {
  const file = resolve(root, `node_modules/@expo-google-fonts/inter/${weight}/Inter_${weight}.ttf`);
  const data = readFileSync(file);
  return opentype.parse(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
}

/** Texto en trazados con tracking (en em), empezando en `x`. Devuelve el trazado y su ancho. */
function textPath(typeface, text, x, baseline, size, tracking = 0) {
  let cursor = x;
  const parts = [];
  for (const char of text) {
    parts.push(typeface.getPath(char, cursor, baseline, size).toPathData(2));
    cursor += typeface.getAdvanceWidth(char, size) + tracking * size;
  }
  return { d: parts.join(''), width: cursor - x - tracking * size };
}

/**
 * Imagen de vista previa (1200 × 630) que enseñan WhatsApp, Telegram o iMessage al compartir el
 * enlace: el logotipo "mober€" en blanco sobre negro tinta y el eslogan debajo.
 */
async function writeSocialImage(file) {
  const width = 1200;
  const height = 630;
  const medium = loadFont('500Medium');

  const wordSize = 200;
  const tracking = -0.04;
  const euroSize = wordSize / 2;
  const euroGap = wordSize * 0.03;
  const wordWidth = textPath(font, 'mober', 0, 0, wordSize, tracking).width;
  const euroWidth = font.getAdvanceWidth('€', euroSize);
  const left = (width - (wordWidth + euroGap + euroWidth)) / 2;
  const baseline = 330;
  const word = textPath(font, 'mober', left, baseline, wordSize, tracking);
  const euro = font
    .getPath('€', left + wordWidth + euroGap, baseline - wordSize * 0.42, euroSize)
    .toPathData(2);

  const tagline = 'Lo que te deben, recordado.';
  const tagSize = 46;
  const tagWidth = textPath(medium, tagline, 0, 0, tagSize, -0.01).width;
  // El eslogan se centra bajo la palabra "mober" (el € tira del conjunto a la derecha y, centrado en
  // el lienzo, parece descolgado), con un pequeño ajuste óptico hacia el €.
  const wordCenter = left + wordWidth / 2;
  const tagNudge = 14;
  const tag = textPath(medium, tagline, wordCenter - tagWidth / 2 + tagNudge, 440, tagSize, -0.01);

  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${INK}"/><path d="${word.d}" fill="${WHITE}"/><path d="${euro}" fill="${GREEN}"/><path d="${tag.d}" fill="#A3A3A0"/></svg>`;
  const target = resolve(root, file);
  await sharp(Buffer.from(image)).png().toFile(target);
  console.warn(`  ${file} (${width} × ${height} px)`);
}

/**
 * Logotipo "mober€" en SVG, recortado a su contorno con un margen igual a la altura de la "o"
 * (el espacio libre mínimo de la guía de marca). Mismas proporciones que el componente Logo.
 */
function writeWordmark(file, textColor, euroColor) {
  const size = 100;
  const tracking = -0.04;
  const word = textPath(font, 'mober', 0, 0, size, tracking);
  const euroLeft = word.width + size * 0.03;
  const euroBaseline = -size * 0.42;
  const euro = font.getPath('€', euroLeft, euroBaseline, size / 2);

  // Contorno real de los trazos para recortar el lienzo.
  const boxes = [euro.getBoundingBox()];
  let cursor = 0;
  for (const char of 'mober') {
    boxes.push(font.getPath(char, cursor, 0, size).getBoundingBox());
    cursor += font.getAdvanceWidth(char, size) + tracking * size;
  }
  const x1 = Math.min(...boxes.map((box) => box.x1));
  const y1 = Math.min(...boxes.map((box) => box.y1));
  const x2 = Math.max(...boxes.map((box) => box.x2));
  const y2 = Math.max(...boxes.map((box) => box.y2));
  // Espacio libre: la altura de la "o" (la parte superior queda por encima de la línea base).
  const clear = -font.getPath('o', 0, 0, size).getBoundingBox().y1;

  const left = x1 - clear;
  const top = y1 - clear;
  const width = x2 - x1 + clear * 2;
  const height = y2 - y1 + clear * 2;
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left.toFixed(1)} ${top.toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}" width="${Math.round(width * 2)}" height="${Math.round(height * 2)}"><title>Mober</title><path d="${word.d}" fill="${textColor}"/><path d="${euro.toPathData(2)}" fill="${euroColor}"/></svg>\n`;
  writeSvg(file, image);
}

function writeSvg(file, image) {
  const target = resolve(root, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, image);
  console.warn(`  ${file}`);
}

console.warn('Generando iconos de Mober:');

// App nativa
await write('assets/icon.png', { size: 1024, background: INK });
// Variantes de iOS 18: oscura y tintada, sobre transparente para que el sistema ponga el fondo.
await write('assets/icon-ios-dark.png', { size: 1024 });
await write('assets/icon-ios-tinted.png', { size: 1024, euroColor: WHITE });
// Icono adaptable de Android: el sistema recorta, así que la marca va en la zona segura central.
await write('assets/adaptive-icon.png', { size: 1024, scale: 0.62 });
await write('assets/adaptive-icon-monochrome.png', { size: 1024, scale: 0.62, euroColor: WHITE });
// Pantalla de carga: mismo fondo que Inicio, para que no haya un fogonazo al abrir la app.
await write('assets/splash-icon.png', { size: 512, mColor: INK, euroColor: GREEN_SYMBOL });
await write('assets/splash-icon-dark.png', { size: 512 });
// Icono pequeño de las notificaciones en Android: silueta blanca sobre transparente.
await write('assets/notification-icon.png', { size: 96, scale: 1.1, euroColor: WHITE });
await write('assets/favicon.png', { size: 96, background: INK, radius: 0.22 });

// Web y PWA
await write('public/icon-192.png', { size: 192, background: INK });
await write('public/icon-512.png', { size: 512, background: INK });
await write('public/icon-maskable-512.png', { size: 512, scale: 0.78, background: INK });
await write('public/apple-touch-icon.png', { size: 180, background: INK });

// Vista previa al compartir el enlace
await writeSocialImage('public/og.png');

// Archivos de marca en vectorial (docs/marca)
writeWordmark('docs/marca/logotipo.svg', INK, GREEN_SYMBOL);
writeWordmark('docs/marca/logotipo-blanco.svg', WHITE, GREEN);
writeSvg('docs/marca/icono.svg', `${svg({ size: 1024, background: INK })}\n`);
writeSvg('docs/marca/simbolo.svg', `${svg({ size: 140, mColor: INK, euroColor: GREEN_SYMBOL })}\n`);
writeSvg('docs/marca/simbolo-blanco.svg', `${svg({ size: 140 })}\n`);

console.warn('Listo.');
