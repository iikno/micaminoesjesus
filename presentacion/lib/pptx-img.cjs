// Imágenes sin deformar en pptxgenjs.
// pptxgenjs solo recorta bien ("cover") si w/h son las medidas proporcionales de la imagen y sizing.w/h el recuadro;
// si se le pasa el recuadro como w/h, estira la foto. "contain" se resuelve aquí centrando un marco proporcional.
const imageSize = require('image-size');
const sizeOf = imageSize.imageSize || imageSize.default || imageSize;
const fs = require('fs');

const cache = new Map();
function dims(p) {
  if (!cache.has(p)) { const d = sizeOf(fs.readFileSync(p)); cache.set(p, { w: d.width, h: d.height }); }
  return cache.get(p);
}

// Devuelve las opciones de posición/tamaño (en pulgadas) para addImage.
function fit(p, x, y, w, h, contain = false) {
  const { w: iw, h: ih } = dims(p);
  const ir = ih / iw;
  if (contain) {
    const fw = Math.min(w, h / ir), fh = fw * ir;
    return { x: x + (w - fw) / 2, y: y + (h - fh) / 2, w: fw, h: fh };
  }
  return { x, y, w, h: w * ir, sizing: { type: 'cover', w, h } };
}

// PowerPoint web/móvil y Google Slides no aceptan WebP: se usa la copia JPG/PNG de presentacion/media.
const path = require('path');
const MEDIA = path.join(__dirname, '..', 'media');
function compat(p) {
  if (!/\.webp$/i.test(p)) return p;
  const base = path.basename(p, path.extname(p));
  const alt = ['.jpg', '.png'].map((e) => path.join(MEDIA, base + e)).find(fs.existsSync);
  if (!alt) throw new Error(`Falta la copia JPG/PNG de ${p} en presentacion/media (conviértela antes de generar).`);
  return alt;
}

module.exports = { fit, dims, compat };
