// Genera MCJ-Presentacion-MCJ.pptx (16:9): presentación externa de MCJ para colegios, parroquias,
// asociaciones y personas, con transiciones y animaciones nativas.
// Uso: NODE_PATH=<carpeta con pptxgenjs y jszip> node presentacion/externa/build-pptx.cjs
// Unidades de diseño: puntos (1 pt = 1/72"). Lámina = 960 x 540 pt (13.333" x 7.5").
const path = require('path');
const PptxGenJS = require('pptxgenjs');
const { animar, tagger } = require('../lib/pptx-anim.cjs');
const { fit, compat } = require('../lib/pptx-img.cjs');
const C = require('./contenido.cjs');

const { HEX, TEXTOS: T, DJ, ORDER, SEASON, CONTACTO } = C;
const OUT = path.join(C.HERE, '..', 'MCJ-Presentacion-MCJ.pptx');
const img = (p) => compat(path.isAbsolute(p) ? p : path.join(C.ASSETS, p));
const FOTO = (k) => path.join(C.HERE, '..', 'fotos', `${k}.jpg`);
const I = (pt) => pt / 72;
const FONT = 'Arial';

(async () => {
  const { retreats, DEREJ, CORTES_SIMJA, isReady, tipoOf, byDerej, ready } = await C.cargar();

  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = 'Mi Camino es Jesús · Escuela de Nueva Evangelización';
  pres.author = 'Mi Camino es Jesús';
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

  // ---------------- Layouts ----------------
  const foot = (dark) => ({ fontSize: 8, bold: true, charSpacing: 2, color: dark ? '8FA0AE' : HEX.gray, fontFace: FONT, margin: 0 });
  const layoutBase = (name, bg, dark, withTitle = true) => {
    const objects = [
      { image: { path: img(dark ? 'logos/isotipo-bn.png' : 'logos/isotipo.png'), x: I(48), y: I(24), w: I(42), h: I(42) } },
      { text: { text: 'MI CAMINO ES JESÚS', options: { x: I(48), y: I(510), w: I(300), h: I(14), ...foot(dark) } } },
      { text: { text: 'ESCUELA DE NUEVA EVANGELIZACIÓN', options: { x: I(512), y: I(510), w: I(400), h: I(14), align: 'right', ...foot(dark) } } },
    ];
    if (withTitle) {
      objects.push(
        { rect: { x: I(48), y: I(86), w: I(26), h: I(2), fill: { color: HEX.gold }, line: { color: HEX.gold, width: 0 } } },
        { placeholder: { options: { name: 'eyebrow', type: 'body', x: I(84), y: I(80), w: I(780), h: I(14), fontFace: FONT, fontSize: 10, bold: true, charSpacing: 3, color: dark ? HEX.gold : HEX.red, align: 'left', margin: 0, valign: 'middle' }, text: '' } },
        { placeholder: { options: { name: 'title', type: 'title', x: I(48), y: I(100), w: I(864), h: I(46), fontFace: FONT, fontSize: 30, bold: true, color: dark ? HEX.bg : HEX.ink, align: 'left', valign: 'top', margin: 0, lineSpacingMultiple: 0.92 }, text: '' } },
      );
    }
    pres.defineSlideMaster({
      title: name, background: { color: bg }, objects,
      slideNumber: { x: I(852), y: I(36), w: I(60), h: I(18), fontFace: FONT, fontSize: 11, bold: true, color: HEX.gold, align: 'right', margin: 0 },
    });
  };
  layoutBase('MCJ_CLARO', HEX.bg, false);
  layoutBase('MCJ_CREMA', HEX.bgAlt, false);
  layoutBase('MCJ_OSCURO', HEX.ink, true);
  layoutBase('MCJ_DEREJ', HEX.bg, false, false);
  pres.defineSlideMaster({ title: 'MCJ_PORTADA', background: { color: HEX.ink }, objects: [] });

  // ---------------- Helpers ----------------
  const nm = tagger();
  const box = (s, x, y, w, h, fill, o = {}) => s.addShape(o.ellipse ? pres.ShapeType.ellipse : o.round === false ? pres.ShapeType.rect : pres.ShapeType.roundRect, {
    x: I(x), y: I(y), w: I(w), h: I(h), fill: { color: fill, transparency: o.transparency || 0 },
    line: o.line ? { color: o.line, width: o.lineW || 0.75 } : { color: fill, width: 0, transparency: 100 },
    ...(o.ellipse || o.round === false ? {} : { rectRadius: Math.min(o.r ?? 0.14, I(Math.min(w, h)) / 2) }), // adj ≤ 50000 (PowerPoint) shadow: o.shadow ? { type: 'outer', color: '14293A', opacity: 0.12, blur: 8, offset: 3, angle: 90 } : undefined,
    ...nm(o.g, o.fx),
  });
  const txt = (s, text, x, y, w, h, o = {}) => s.addText(text, {
    x: I(x), y: I(y), w: I(w), h: I(h), fontFace: FONT, fontSize: o.size || 12, bold: !!o.bold, italic: !!o.italic,
    color: o.color || HEX.ink, align: o.align || 'left', valign: o.valign || 'top', margin: 0,
    charSpacing: o.cs, lineSpacingMultiple: o.lh || 1.15, isTextBox: true, fit: 'none', ...nm(o.g, o.fx),
  });
  const pic = (s, p, x, y, w, h, o = {}) => s.addImage({
    path: img(p), altText: path.basename(p, path.extname(p)), ...fit(img(p), I(x), I(y), I(w), I(h), o.contain), rounding: !!o.round, ...nm(o.g, o.fx),
  });
  const head = (s, eyebrow, parts, dark) => {
    s.addText(eyebrow.toUpperCase(), { placeholder: 'eyebrow' });
    s.addText(parts.map((p) => (typeof p === 'string' ? { text: p, options: {} } : { text: p.em, options: { color: dark ? HEX.gold : HEX.red } })), { placeholder: 'title' });
  };
  const transitions = [];
  const slide = (master, section, transition, note) => {
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    transitions.push(transition);
    if (note) s.addNotes(note);
    return s;
  };
  const L = 48, R = 912, W = R - L;
  const label = (s, t, x, y, w, g, color = HEX.red) => txt(s, t, x, y, w, 14, { size: 9.5, bold: true, cs: 2.5, color, g, fx: 'fade' });
  const shortTitle = (r) => r.title.split(' · ')[0].split(':')[0];

  // ======================= CONÓCENOS =======================
  pres.addSection({ title: 'Conócenos' });

  // PORTADA
  {
    const s = slide('MCJ_PORTADA', 'Conócenos', 'fadeSlow', 'Presentación de Mi Camino es Jesús: quiénes somos, qué ofrecemos y cómo llevarlo a tu comunidad.');
    pic(s, FOTO('retiro-grupo'), 440, 0, 520, 540, { g: 1, fx: 'fade' });
    box(s, 440, 0, 520, 540, HEX.ink, { round: false, transparency: 68, g: 1, fx: 'fade' });
    box(s, 440, 0, 70, 540, HEX.ink, { round: false, transparency: 15, g: 1, fx: 'fade' });
    pic(s, 'logos/isotipo-bn.png', L, 56, 100, 92, { contain: true, g: 2, fx: 'zoom' });
    txt(s, 'ESCUELA CATÓLICA DE NUEVA EVANGELIZACIÓN', L, 178, 390, 18, { size: 11, bold: true, cs: 2.5, color: HEX.cream, g: 3, fx: 'fade' });
    txt(s, [{ text: 'MI CAMINO', options: { color: HEX.bg, breakLine: true } }, { text: 'ES ', options: { color: HEX.bg } }, { text: 'JESÚS', options: { color: HEX.gold } }], L, 202, 400, 110, { size: 48, bold: true, lh: 0.95, g: 3 });
    box(s, L, 326, 330, 30, HEX.red, { r: 0.1, g: 4, fx: 'wipe' });
    txt(s, T.lema.toUpperCase(), L, 326, 330, 30, { size: 10, bold: true, cs: 1.5, color: HEX.white, align: 'center', valign: 'middle', g: 4, fx: 'wipe' });
    txt(s, 'Retiros, talleres y Horas Santas para colegios, parroquias, movimientos y familias.', L, 374, 360, 50, { size: 14, color: 'C9D1D8', lh: 1.4, g: 5, fx: 'fade' });
    txt(s, `${CONTACTO.web.toUpperCase()}  ·  ${CONTACTO.instagram.toUpperCase()}`, L, 506, 390, 14, { size: 8, bold: true, cs: 2, color: '8FA0AE' });
  }

  // QUIÉNES SOMOS
  {
    const s = slide('MCJ_CLARO', 'Conócenos', 'fade');
    head(s, 'Quiénes somos', ['UNA ESCUELA PARA ', { em: 'ENCONTRAR A JESÚS' }]);
    txt(s, T.intro, L, 166, 440, 110, { size: 15, lh: 1.4, g: 1 });
    txt(s, T.origen, L, 282, 440, 70, { size: 12, color: HEX.gray, lh: 1.35, g: 2, fx: 'fade' });
    [['6', 'caminos (Dérej), uno para cada público'], ['3', 'formatos: retiro, taller y Hora Santa'], [String(ready.length), 'experiencias disponibles hoy']].forEach(([n, l], i) => {
      const x = L + i * 148, g = 3 + i;
      box(s, x, 370, 140, 110, i === 1 ? HEX.red : i === 2 ? HEX.green : HEX.ink, { g, fx: 'zoom' });
      txt(s, n, x + 16, 382, 110, 44, { size: 34, bold: true, color: i === 0 ? HEX.gold : HEX.white, g, fx: 'zoom' });
      txt(s, l, x + 16, 430, 112, 44, { size: 10.5, bold: true, color: HEX.white, g, fx: 'zoom' });
    });
    pic(s, FOTO('retiro-grupo'), 520, 166, 392, 294, { g: 6, fx: 'fade' });
    box(s, 520, 460, 392, 26, HEX.ink, { round: false, g: 6, fx: 'fade' });
    txt(s, 'LEVÁNTATE Y SÉ HOMBRE · AGOSTO 2026', 532, 460, 370, 26, { size: 8.5, bold: true, cs: 2, color: HEX.cream, valign: 'middle', g: 6, fx: 'fade' });
  }

  // MISIÓN, VISIÓN Y PILARES
  {
    const s = slide('MCJ_CREMA', 'Conócenos', 'fade');
    head(s, 'Nuestra identidad', ['LO QUE NOS ', { em: 'MUEVE' }]);
    [['MISIÓN', T.mision, HEX.gold], ['VISIÓN', T.vision, HEX.red]].forEach(([l, t, c], i) => {
      const y = 166 + i * 156;
      box(s, L, y, 430, 144, HEX.white, { shadow: true, g: 1 + i });
      box(s, L + 20, y + 22, 10, 10, c, { ellipse: true, g: 1 + i });
      txt(s, l, L + 40, y + 19, 300, 16, { size: 10, bold: true, cs: 3, color: HEX.red, g: 1 + i });
      txt(s, t, L + 20, y + 46, 390, 90, { size: 14, lh: 1.35, g: 1 + i });
    });
    label(s, 'LOS 4 PILARES DE TODA EXPERIENCIA', 510, 166, 400, 3);
    const PC = [[HEX.cream, HEX.ink], [HEX.red, HEX.white], [HEX.ink, HEX.white], [HEX.gold, HEX.ink2]];
    T.pilares.forEach(([t, d], i) => {
      const x = 510 + (i % 2) * 206, y = 190 + Math.floor(i / 2) * 142, [bg, fg] = PC[i], g = 4 + i;
      box(s, x, y, 196, 130, bg, { g, fx: 'zoom' });
      txt(s, `0${i + 1}`, x + 18, y + 16, 60, 28, { size: 24, bold: true, color: fg, g, fx: 'zoom' });
      txt(s, t, x + 18, y + 64, 170, 20, { size: 15, bold: true, color: fg, g, fx: 'zoom' });
      txt(s, d, x + 18, y + 88, 170, 34, { size: 11.5, color: fg, g, fx: 'zoom' });
    });
  }

  // ======================= QUÉ OFRECEMOS =======================
  pres.addSection({ title: 'Qué ofrecemos' });

  // XP LEV
  {
    const s = slide('MCJ_CLARO', 'Qué ofrecemos', 'fadeSlow', 'XP Lev es el método de MCJ: Cristo (XP) en el corazón (Lev).');
    head(s, 'Nuestro método', ['XP LEV: ', { em: 'CRISTO EN EL CORAZÓN' }]);
    box(s, L, 166, 300, 300, HEX.bgAlt, { r: 0.25, g: 1, fx: 'zoom' });
    pic(s, 'images/xp-lev.png', L + 24, 190, 252, 252, { contain: true, g: 1, fx: 'zoom' });
    T.xplev.forEach(([ic, t, d], i) => {
      const y = 166 + i * 104, g = 2 + i;
      box(s, 376, y, 536, 94, HEX.white, { shadow: true, g });
      box(s, 392, y + 18, 58, 58, i === 1 ? HEX.red : HEX.ink, { r: 0.25, g });
      txt(s, ic, 392, y + 18, 58, 58, { size: i === 1 ? 15 : 20, bold: true, color: i === 1 ? HEX.cream : HEX.gold, align: 'center', valign: 'middle', g });
      txt(s, t, 466, y + 14, 430, 16, { size: 10.5, bold: true, cs: 2, color: HEX.red, g });
      txt(s, d, 466, y + 34, 432, 56, { size: 11.5, lh: 1.3, g });
    });
    txt(s, T.xplevLema, 376, 476, 536, 18, { size: 11, italic: true, color: HEX.gray, g: 5, fx: 'fade' });
  }

  // CÓMO ES UNA EXPERIENCIA
  {
    const s = slide('MCJ_CREMA', 'Qué ofrecemos', 'fade');
    head(s, 'Cómo es una experiencia', ['CADA TEMA SE VIVE EN ', { em: 'CINCO MOMENTOS' }]);
    const bw = (W - 4 * 10) / 5;
    T.estructura.forEach(([t, d], i) => {
      const x = L + i * (bw + 10), g = 1 + i, alt = i % 2;
      box(s, x, 166, bw, 96, alt ? HEX.red : HEX.white, { g, fx: 'zoom' });
      txt(s, String(i + 1), x + 16, 176, 40, 30, { size: 24, bold: true, color: alt ? HEX.cream : HEX.red, g, fx: 'zoom' });
      txt(s, t, x + 16, 210, bw - 28, 18, { size: 12.5, bold: true, color: alt ? HEX.white : HEX.ink, g, fx: 'zoom' });
      txt(s, d, x + 16, 230, bw - 28, 28, { size: 10, color: alt ? 'F3DADD' : HEX.gray, g, fx: 'zoom' });
    });
    label(s, 'TRES FORMATOS', L, 286, 300, 6);
    const fw = (W - 2 * 12) / 3;
    T.formatos.forEach(([t, dur, ppl, d], i) => {
      const x = L + i * (fw + 12), g = 7 + i;
      box(s, x, 308, fw, 150, HEX.white, { shadow: true, g });
      box(s, x, 308, fw, 6, i === 1 ? HEX.red : HEX.gold, { round: false, g });
      txt(s, t, x + 20, 326, fw - 40, 20, { size: 15, bold: true, g });
      txt(s, [{ text: dur, options: { bold: true, color: HEX.red } }, { text: '   ·   ' + ppl, options: { color: HEX.gray } }], x + 20, 352, fw - 40, 18, { size: 11.5, g });
      txt(s, d, x + 20, 380, fw - 40, 64, { size: 11.5, lh: 1.3, g });
    });
    txt(s, [{ text: 'ESPACIO  ', options: { bold: true, color: HEX.red, charSpacing: 1.5 } }, { text: T.espacio }], L, 470, W, 18, { size: 11, color: HEX.gray, g: 10, fx: 'fade' });
  }

  // LOS 6 DÉREJ
  {
    const s = slide('MCJ_OSCURO', 'Qué ofrecemos', 'fade', 'Dérej significa camino en hebreo. Cada Dérej está pensado para un público concreto.');
    head(s, 'Dérej significa “camino” en hebreo', ['SEIS CAMINOS, ', { em: 'UNO PARA CADA PÚBLICO' }], true);
    ORDER.forEach((k, i) => {
      const x = L + (i % 3) * 292, y = 166 + Math.floor(i / 3) * 128, g = 1 + i;
      box(s, x, y, 280, 116, HEX.inkSoft, { line: '2E475B', g });
      box(s, x + 16, y + 16, 46, 46, i % 2 ? HEX.gold : HEX.red, { r: 0.2, g });
      txt(s, DJ[k].code, x + 16, y + 16, 46, 46, { size: 11.5, bold: true, color: i % 2 ? HEX.ink : HEX.bg, align: 'center', valign: 'middle', g });
      txt(s, DEREJ[k].name.toUpperCase(), x + 74, y + 16, 196, 20, { size: 13.5, bold: true, color: HEX.bg, g });
      txt(s, DEREJ[k].subtitle, x + 74, y + 38, 196, 16, { size: 10.5, italic: true, color: HEX.cream, g });
      txt(s, [{ text: DEREJ[k].audience.toUpperCase(), options: { bold: true, color: HEX.gold, charSpacing: 1 } }, { text: '   ' + DJ[k].esq, options: { color: 'AEBBC6' } }], x + 16, y + 80, 252, 24, { size: 9.5, g });
    });
    box(s, L, 432, W, 46, HEX.red, { g: 8, fx: 'zoom' });
    txt(s, [{ text: '+ PEREGRINOS', options: { bold: true, color: HEX.cream } }, { text: '   peregrinaciones por México y el mundo para acercarse a Cristo y a la historia de la fe', options: { color: HEX.white } }], L + 18, 432, W - 36, 46, { size: 12.5, valign: 'middle', g: 8, fx: 'zoom' });
  }

  // PARA QUIÉN
  {
    const s = slide('MCJ_CLARO', 'Qué ofrecemos', 'fade');
    head(s, 'Lo que te ofrecemos', ['¿QUÉ PUEDE VIVIR ', { em: 'TU COMUNIDAD?' }]);
    const cw = (W - 12) / 2;
    T.publicos.forEach(([t, d, ks], i) => {
      const x = L + (i % 2) * (cw + 12), y = 166 + Math.floor(i / 2) * 160, g = 1 + i;
      box(s, x, y, cw, 148, HEX.white, { shadow: true, g });
      box(s, x, y, 6, 148, i % 2 ? HEX.gold : HEX.red, { round: false, g });
      txt(s, `0${i + 1}`, x + 24, y + 18, 40, 22, { size: 18, bold: true, color: HEX.red, g });
      txt(s, t, x + 66, y + 20, cw - 90, 20, { size: 14, bold: true, g });
      txt(s, d, x + 24, y + 52, cw - 48, 40, { size: 12, color: '3B4B58', lh: 1.3, g });
      let cx = x + 24;
      ks.forEach((k) => {
        const n = DEREJ[k].name.replace('Dérej ', '');
        const w = n.length * 6.2 + 24;
        box(s, cx, y + 106, w, 22, HEX.bgAlt, { r: 0.5, g });
        txt(s, n.toUpperCase(), cx, y + 106, w, 22, { size: 8.5, bold: true, cs: 1, color: HEX.ink, align: 'center', valign: 'middle', g });
        cx += w + 8;
      });
    });
  }

  // UNA LÁMINA POR DÉREJ
  const NOTA = {
    kavod: ['SE ABRE EN 2027', 'Su primer retiro, Fuiste Hecha Mujer, será en marzo de 2027.'],
    simja: ['SE ABRE EN 2027', 'Las primeras experiencias para niños llegan en 2027. Pregúntanos por fechas.'],
    mesharet: ['SE ABRE EN 2027', 'Los primeros talleres para servidores llegan en 2027. Pregúntanos por fechas.'],
  };
  ORDER.forEach((k, idx) => {
    const d = DJ[k], info = DEREJ[k], all = byDerej[k] || [];
    const avail = all.filter(isReady), next = all.filter((r) => !isReady(r));
    const s = slide('MCJ_DEREJ', 'Qué ofrecemos', 'push', `${info.name}: ${d.desc} Ideal para: ${d.ideal}`);
    const PW = 300, dark = idx % 2 === 1, color = dark ? HEX.ink : HEX.red, accent = dark ? HEX.gold : HEX.cream;
    box(s, L, 88, PW, 404, color, { g: 1, fx: 'zoom' });
    txt(s, `DÉREJ ${idx + 1} DE 6`, L + 20, 104, 200, 14, { size: 9, bold: true, cs: 2, color: accent, g: 1, fx: 'zoom' });
    txt(s, info.audience.toUpperCase(), L + 20, 120, 260, 14, { size: 9, bold: true, cs: 1.5, color: HEX.white, g: 1, fx: 'zoom' });
    txt(s, info.name.toUpperCase(), L + 20, 150, PW - 40, 32, { size: 26, bold: true, color: HEX.white, g: 1, fx: 'zoom' });
    txt(s, [{ text: info.subtitle, options: { breakLine: true } }, { text: d.heb, options: { italic: true, color: accent } }], L + 20, 184, PW - 40, 34, { size: 11, color: 'E6E0D6', g: 1, fx: 'zoom' });
    txt(s, d.esq.toUpperCase(), L + 20, 230, PW - 40, 14, { size: 9, bold: true, cs: 1.5, color: accent, g: 2, fx: 'fade' });
    txt(s, d.desc, L + 20, 250, PW - 40, 120, { size: 11.5, color: 'F1ECE0', lh: 1.32, g: 2, fx: 'fade' });
    box(s, L + 14, 390, PW - 28, 88, HEX.white, { transparency: 88, r: 0.12, g: 2, fx: 'fade' });
    txt(s, 'IDEAL PARA', L + 28, 400, PW - 56, 12, { size: 8, bold: true, cs: 2, color: accent, g: 2, fx: 'fade' });
    txt(s, d.ideal, L + 28, 416, PW - 56, 56, { size: 11, color: HEX.white, lh: 1.25, g: 2, fx: 'fade' });

    const x = L + PW + 20, cw = R - x;
    let y = 88, g = 3;
    const meta = (r) => [tipoOf(r), SEASON[r.season], r.corte && CORTES_SIMJA?.[r.corte]?.name].filter(Boolean).join(' · ');
    if (avail.length) {
      label(s, 'DISPONIBLES HOY', x, y, 300, g, HEX.green); y += 20;
      const ch = avail.length >= 4 ? 50 : 56; // tarjetas más compactas si hay muchas
      avail.forEach((r) => {
        const [name, suffix] = r.title.split(' · ');
        box(s, x, y, cw, ch, HEX.white, { line: HEX.green, lineW: 1.25, r: 0.1, g });
        if (r.image) pic(s, r.image, x + 1, y + 1, Math.round((ch - 2) * 2.36), ch - 2, { g });
        const tx = x + (r.image ? Math.round((ch - 2) * 2.36) + 14 : 14), tw = x + cw - 10 - tx;
        txt(s, [{ text: name, options: { bold: true, fontSize: 12 } }, { text: `   ${suffix ? suffix + ' · ' : ''}${meta(r)}`, options: { fontSize: 9, color: HEX.gray } }], tx, y + 5, tw, 16, { g });
        txt(s, r.conceptoCentral || '', tx, y + 21, tw, ch - 23, { size: 9.5, color: '3B4B58', lh: 1.1, g });
        y += ch + 5; g++;
      });
      y += 8;
    } else if (NOTA[k]) {
      box(s, x, y, cw, 54, HEX.cream, { r: 0.12, g });
      txt(s, NOTA[k][0], x + 16, y + 10, cw - 32, 14, { size: 9, bold: true, cs: 2, color: HEX.red, g });
      txt(s, NOTA[k][1], x + 16, y + 26, cw - 32, 22, { size: 12, bold: true, g });
      y += 66; g++;
    }
    if (next.length) {
      label(s, 'PRÓXIMAMENTE', x, y, 300, g, HEX.gray); y += 20;
      const rowsH = next.length * 50;
      if (y + rowsH <= 496) {
        next.forEach((r) => {
          const [name, suffix] = r.title.split(' · ');
          box(s, x, y, cw, 45, HEX.white, { line: 'E2DCCF', r: 0.1, g });
          if (r.paso != null) txt(s, String(r.paso), x + 6, y, 24, 45, { size: 14, bold: true, color: HEX.red, align: 'center', valign: 'middle', g });
          else box(s, x + 12, y + 12, 8, 8, HEX[r.season] || HEX.green, { ellipse: true, g });
          const tx = x + 34, tw = cw - 44;
          txt(s, [{ text: name, options: { bold: true, fontSize: 11.5 } }, { text: `   ${suffix ? suffix + ' · ' : ''}${meta(r)}`, options: { fontSize: 9, color: HEX.gray } }], tx, y + 5, tw, 15, { g });
          txt(s, r.conceptoCentral || '', tx, y + 21, tw, 22, { size: 9, color: '5A5650', lh: 1.05, g });
          y += 50;
        });
      } else {
        const longest = Math.max(...next.map((r) => r.title.split(' · ')[0].length));
        const cols = longest > 28 ? 2 : next.length > 9 ? 4 : 3, gap = 8, chw = (cw - (cols - 1) * gap) / cols;
        next.forEach((r, i) => {
          const [name, suffix] = r.title.split(' · ');
          const cx = x + (i % cols) * (chw + gap), cy = y + Math.floor(i / cols) * 42;
          box(s, cx, cy, chw, 38, HEX.white, { line: 'E2DCCF', r: 0.18, g });
          box(s, cx + 9, cy + 9, 7, 7, HEX[r.season] || HEX.green, { ellipse: true, g });
          txt(s, name, cx + 22, cy + 5, chw - 28, 15, { size: 9.5, bold: true, g });
          txt(s, suffix || meta(r), cx + 22, cy + 21, chw - 28, 13, { size: 8, color: HEX.gray, g });
        });
        y += Math.ceil(next.length / cols) * 42;
      }
    }
    if (y > 498) console.warn(`AVISO: ${info.name} se pasa (${Math.round(y)} pt)`);
  });

  // CALENDARIO
  {
    const s = slide('MCJ_CREMA', 'Qué ofrecemos', 'fade');
    head(s, 'Calendario litúrgico', ['QUÉ VIVIR EN ', { em: 'CADA TIEMPO' }]);
    const cw = (W - 3 * 12) / 4;
    ['adviento', 'cuaresma', 'pascua', 'pentecostes'].forEach((sk, i) => {
      const it = retreats.filter((r) => r.season === sk).sort((a, b) => isReady(b) - isReady(a));
      const x = L + i * (cw + 12), g = 1 + i;
      box(s, x, 166, cw, 270, HEX.white, { g });
      box(s, x, 166, cw, 38, HEX[sk], { r: 0.2, g });
      txt(s, SEASON[sk].toUpperCase(), x + 14, 166, cw - 28, 38, { size: 11.5, bold: true, cs: 2, color: HEX.white, valign: 'middle', g });
      it.forEach((r, j) => {
        const ok = isReady(r), y = 216 + j * 34;
        box(s, x + 12, y, cw - 24, 28, ok ? HEX.green : HEX.bgAlt, { r: 0.5, g });
        txt(s, shortTitle(r), x + 22, y, cw - 44, 28, { size: 10.5, bold: true, color: ok ? HEX.white : HEX.ink, valign: 'middle', g });
      });
    });
    txt(s, [{ text: 'Verde', options: { bold: true, color: HEX.green } }, { text: ' = disponible hoy   ·   ' }, { text: 'Gris', options: { bold: true, color: HEX.ink } }, { text: ' = próximamente   ·   Y muchas más para vivirse en cualquier momento del Tiempo Ordinario.' }], L, 452, W, 30, { size: 11, color: HEX.gray, valign: 'middle', g: 6, fx: 'fade' });
  }

  // PRÓXIMAS FECHAS
  {
    const s = slide('MCJ_CLARO', 'Qué ofrecemos', 'push', 'Actividades abiertas ya programadas por MCJ.');
    head(s, 'Próximas fechas', ['VEN A ', { em: 'VIVIRLO' }, ' CON NOSOTROS']);
    const cw = (W - 3 * 14) / 4;
    box(s, L + cw / 2, 205, W - cw, 2, HEX.line, { round: false, g: 1, fx: 'wipe' });
    T.proximas.forEach(([f, t, d, k], i) => {
      const x = L + i * (cw + 14), g = 2 + i;
      txt(s, f, x, 170, cw, 16, { size: 10.5, bold: true, cs: 1.5, color: HEX.gold, align: 'center', g });
      box(s, x + cw / 2 - 9, 197, 18, 18, i % 2 ? HEX.ink : HEX.red, { ellipse: true, line: HEX.bg, lineW: 2.5, g, fx: 'zoom' });
      box(s, x, 232, cw, 200, HEX.white, { shadow: true, g });
      const r = retreats.find((q) => q.title === t);
      if (r?.image) pic(s, r.image, x, 232, cw, 86, { g });
      txt(s, t, x + 16, 330, cw - 32, 40, { size: 15, bold: true, lh: 1.1, g });
      txt(s, d, x + 16, 374, cw - 32, 18, { size: 10.5, color: HEX.red, bold: true, g });
      txt(s, DEREJ[k].name, x + 16, 396, cw - 32, 18, { size: 10, color: HEX.gray, g });
    });
    box(s, L, 450, W, 40, HEX.cream, { g: 7, fx: 'fade' });
    txt(s, [{ text: '¿PREFIERES LLEVARLO A TU COMUNIDAD?  ', options: { bold: true, color: HEX.red, charSpacing: 1.5 } }, { text: `Escríbenos por WhatsApp al ${CONTACTO.whatsapp} y lo organizamos contigo.` }], L + 16, 450, W - 32, 40, { size: 11.5, valign: 'middle', g: 7, fx: 'fade' });
  }

  // ======================= CÓMO TRAERNOS =======================
  pres.addSection({ title: 'Cómo traernos' });

  // APORTACIÓN
  {
    const s = slide('MCJ_OSCURO', 'Cómo traernos', 'fadeSlow', 'No hay costo fijo: los materiales de la experiencia, un donativo de amor voluntario y, si aplica, viáticos del equipo (transporte, alojamiento en casa y alimentos).');
    head(s, 'Aportación', ['EVANGELIZAR ', { em: 'NO TIENE PRECIO' }], true);
    box(s, L, 166, 320, 300, HEX.gold, { g: 1, fx: 'zoom' });
    txt(s, 'SIN COSTO', L + 26, 196, 280, 44, { size: 36, bold: true, color: HEX.ink2, g: 1, fx: 'zoom' });
    txt(s, 'FIJO', L + 26, 238, 280, 44, { size: 36, bold: true, color: HEX.white, g: 1, fx: 'zoom' });
    txt(s, T.aportacion.texto, L + 26, 300, 268, 80, { size: 14, color: HEX.ink2, lh: 1.35, g: 1, fx: 'zoom' });
    txt(s, 'Mt 10:8 · “Gratis lo recibieron; denlo gratis.”', L + 26, 420, 268, 30, { size: 10.5, italic: true, color: HEX.ink2, g: 1, fx: 'zoom' });
    T.aportacion.puntos.forEach(([t, d], i) => {
      const y = 166 + i * 82, g = 2 + i;
      box(s, 392, y, 520, 74, HEX.inkSoft, { line: '2E475B', g });
      txt(s, `0${i + 1}`, 412, y + 14, 50, 30, { size: 24, bold: true, color: HEX.gold, g });
      txt(s, t, 468, y + 12, 430, 16, { size: 12, bold: true, cs: 1.5, color: HEX.bg, g });
      txt(s, d, 468, y + 31, 430, 40, { size: 11.5, color: 'C9D1D8', lh: 1.25, g });
    });
    box(s, 392, 414, 520, 52, HEX.red, { g: 5, fx: 'wipe' });
    txt(s, [{ text: 'Y EL ESPACIO  ', options: { bold: true, color: HEX.cream, charSpacing: 1.5 } }, { text: T.espacio, options: { color: HEX.white } }], 410, 414, 490, 52, { size: 12, valign: 'middle', g: 5, fx: 'wipe' });
  }

  // CÓMO SOLICITAR
  {
    const s = slide('MCJ_CREMA', 'Cómo traernos', 'push');
    head(s, 'Cómo solicitar una experiencia', ['CUATRO PASOS ', { em: 'Y LISTO' }]);
    const cw = (W - 3 * 12) / 4;
    T.pasos.forEach(([t, d], i) => {
      const x = L + i * (cw + 12), g = 1 + i;
      box(s, x, 166, cw, 150, i === 3 ? HEX.red : HEX.white, { shadow: i !== 3, g, fx: 'float' });
      txt(s, String(i + 1), x + 18, 178, 50, 40, { size: 32, bold: true, color: i === 3 ? HEX.cream : HEX.gold, g, fx: 'float' });
      txt(s, t, x + 18, 226, cw - 36, 18, { size: 13, bold: true, cs: 1, color: i === 3 ? HEX.white : HEX.ink, g, fx: 'float' });
      txt(s, d, x + 18, 248, cw - 36, 60, { size: 11.5, color: i === 3 ? 'F3DADD' : '3B4B58', lh: 1.3, g, fx: 'float' });
      if (i < 3) txt(s, '→', x + cw - 4, 230, 16, 20, { size: 14, bold: true, color: HEX.gold, align: 'center', g, fx: 'float' });
    });
    box(s, L, 336, W, 140, HEX.ink, { g: 5, fx: 'zoom' });
    txt(s, 'ESCRÍBENOS', L + 26, 354, 300, 14, { size: 9.5, bold: true, cs: 2.5, color: HEX.gold, g: 5, fx: 'zoom' });
    txt(s, [{ text: 'WhatsApp  ', options: { color: 'AEBBC6', fontSize: 13 } }, { text: CONTACTO.whatsapp, options: { bold: true, color: HEX.white, breakLine: true } }, { text: 'Instagram  ', options: { color: 'AEBBC6', fontSize: 13 } }, { text: CONTACTO.instagram, options: { bold: true, color: HEX.white, breakLine: true } }, { text: 'Web  ', options: { color: 'AEBBC6', fontSize: 13 } }, { text: CONTACTO.web, options: { bold: true, color: HEX.white } }], L + 26, 372, 440, 80, { size: 19, lh: 1.2, g: 5, fx: 'zoom' });
    txt(s, CONTACTO.ciudad, L + 26, 452, 300, 16, { size: 10.5, color: 'AEBBC6', g: 5, fx: 'zoom' });
    [[CONTACTO.qrWa, 'WHATSAPP'], [CONTACTO.qrIg, 'INSTAGRAM'], [CONTACTO.qrWeb, 'WEB']].forEach(([q, l], i) => {
      const x = 560 + i * 116;
      box(s, x, 348, 104, 104, HEX.white, { r: 0.08, g: 6, fx: 'zoom' });
      pic(s, q, x + 6, 354, 92, 92, { g: 6, fx: 'zoom' });
      txt(s, l, x, 456, 104, 12, { size: 7.5, bold: true, cs: 2, color: HEX.cream, align: 'center', g: 6, fx: 'zoom' });
    });
  }

  // ======================= FAMILIA MCJ =======================
  pres.addSection({ title: 'Familia MCJ' });

  // PEREGRINOS
  {
    const s = slide('MCJ_OSCURO', 'Familia MCJ', 'fadeSlow', `Peregrinos: ${T.peregrinos.logo}`);
    head(s, 'Nueva dimensión', ['PEREGRINOS: ', { em: 'CAMINAR PARA ENCONTRARLO' }], true);
    box(s, L, 166, 250, 250, HEX.bg, { r: 0.2, g: 1, fx: 'zoom' });
    pic(s, path.join(C.HERE, '..', 'logos', 'peregrinos.png'), L + 15, 181, 220, 220, { contain: true, g: 1, fx: 'zoom' });
    txt(s, T.peregrinos.logo, L, 426, 250, 60, { size: 10, italic: true, color: 'AEBBC6', lh: 1.3, g: 1, fx: 'fade' });
    txt(s, T.peregrinos.texto, 322, 166, 590, 60, { size: 14, color: 'DCE3E8', lh: 1.4, g: 2, fx: 'fade' });
    T.peregrinos.puntos.forEach(([t, d], i) => {
      const x = 322 + i * 200, g = 3 + i;
      box(s, x, 240, 190, 120, HEX.inkSoft, { line: '2E475B', g });
      txt(s, t, x + 16, 254, 160, 14, { size: 9.5, bold: true, cs: 2, color: HEX.gold, g });
      txt(s, d, x + 16, 274, 160, 80, { size: 11.5, color: HEX.bg, lh: 1.3, g });
    });
    box(s, 322, 376, 590, 100, HEX.bg, { g: 6, fx: 'zoom' });
    pic(s, FOTO('silvia'), 340, 392, 68, 68, { round: true, g: 6, fx: 'zoom' });
    txt(s, 'A CARGO DE', 424, 394, 300, 12, { size: 8.5, bold: true, cs: 2, color: HEX.red, g: 6, fx: 'zoom' });
    txt(s, 'Silvia “Silber” Ponce', 424, 408, 300, 24, { size: 18, bold: true, g: 6, fx: 'zoom' });
    txt(s, 'Agente de viajes certificada · ex agente de la Pastoral Vocacional de Piedras Negras, Coahuila', 424, 434, 470, 32, { size: 11, color: '3B4B58', lh: 1.25, g: 6, fx: 'zoom' });
  }

  // EQUIPO
  {
    const s = slide('MCJ_CREMA', 'Familia MCJ', 'fade');
    head(s, 'Nuestro equipo', ['QUIÉNES ', { em: 'TE ACOMPAÑAN' }]);
    const cw = (W - 4 * 12) / 5;
    T.equipo.forEach(([k, n, r1, r2], i) => {
      const x = L + i * (cw + 12), g = 1 + i;
      box(s, x, 166, cw, 290, HEX.white, { shadow: true, g });
      pic(s, FOTO(k), x + (cw - 120) / 2, 186, 120, 120, { round: true, g });
      txt(s, n, x + 10, 322, cw - 20, 40, { size: 12.5, bold: true, align: 'center', lh: 1.15, g });
      txt(s, r1.toUpperCase(), x + 10, 368, cw - 20, 14, { size: 8.5, bold: true, cs: 1, color: HEX.red, align: 'center', g });
      if (r2) txt(s, r2, x + 10, 388, cw - 20, 36, { size: 10.5, color: HEX.gray, align: 'center', g });
    });
    txt(s, 'Laicos y sacerdote, un mismo camino.', L, 468, W, 20, { size: 12.5, italic: true, color: HEX.gray, align: 'center', g: 6, fx: 'fade' });
  }

  // ALIADOS
  {
    const s = slide('MCJ_CLARO', 'Familia MCJ', 'fade');
    head(s, 'Proyectos aliados', ['NO CAMINAMOS ', { em: 'SOLOS' }]);
    const cw = (W - 2 * 16) / 3;
    T.aliados.forEach(([p, t, d], i) => {
      const x = L + i * (cw + 16), g = 1 + i;
      box(s, x, 166, cw, 290, HEX.white, { shadow: true, g, fx: 'float' });
      box(s, x + 20, 186, cw - 40, 150, HEX.bgAlt, { r: 0.1, g, fx: 'float' });
      pic(s, p, x + (cw - 120) / 2, 201, 120, 120, { contain: true, g, fx: 'float' });
      txt(s, t, x + 20, 354, cw - 40, 20, { size: 15, bold: true, g, fx: 'float' });
      txt(s, d, x + 20, 380, cw - 40, 64, { size: 12, color: HEX.gray, lh: 1.3, g, fx: 'float' });
    });
    txt(s, 'Proyectos hermanos que comparten la misma misión: llevar a Cristo a cada espacio de la vida.', L, 468, W, 20, { size: 12, italic: true, color: HEX.gray, align: 'center', g: 4, fx: 'fade' });
  }

  // CIERRE
  {
    const s = slide('MCJ_PORTADA', 'Familia MCJ', 'fadeSlow', 'Cierre. Josué 1:9. Dejar en pantalla los códigos QR.');
    box(s, 380, 40, 200, 140, HEX.bg, { r: 0.12, g: 1, fx: 'zoom' });
    pic(s, 'logos/logotipo.png', 396, 50, 168, 120, { contain: true, g: 1, fx: 'zoom' });
    txt(s, [{ text: '“SÉ FUERTE Y ', options: { color: HEX.bg } }, { text: 'VALIENTE', options: { color: HEX.gold } }, { text: '”', options: { color: HEX.bg } }], L, 200, W, 46, { size: 34, bold: true, align: 'center', g: 2 });
    txt(s, 'JOSUÉ 1:9', L, 248, W, 16, { size: 11, bold: true, cs: 3, color: HEX.cream, align: 'center', g: 2 });
    txt(s, 'Gracias por abrirnos la puerta. Caminemos juntos.', L, 276, W, 22, { size: 14, italic: true, color: 'C9D1D8', align: 'center', g: 3, fx: 'fade' });
    [[CONTACTO.qrWa, 'WHATSAPP', CONTACTO.whatsapp], [CONTACTO.qrIg, 'INSTAGRAM', CONTACTO.instagram], [CONTACTO.qrWeb, 'WEB', CONTACTO.web]].forEach(([q, l, v], i) => {
      const x = 200 + i * 200;
      box(s, x + 40, 316, 100, 100, HEX.white, { r: 0.08, g: 4 + i, fx: 'zoom' });
      pic(s, q, x + 46, 322, 88, 88, { g: 4 + i, fx: 'zoom' });
      txt(s, l, x, 424, 180, 12, { size: 8, bold: true, cs: 2, color: HEX.gold, align: 'center', g: 4 + i, fx: 'zoom' });
      txt(s, v, x, 438, 180, 18, { size: 13, bold: true, color: HEX.bg, align: 'center', g: 4 + i, fx: 'zoom' });
    });
    txt(s, T.hashtags, L, 474, W, 16, { size: 10.5, bold: true, color: HEX.gold, align: 'center', g: 6, fx: 'fade' });
    txt(s, `© 2026 MI CAMINO ES JESÚS · ${CONTACTO.web.toUpperCase()} · PUEBLA, MÉXICO`, L, 506, W, 14, { size: 8, bold: true, cs: 2, color: '8FA0AE', align: 'center' });
  }

  await pres.writeFile({ fileName: OUT });
  const { slides, animated } = await animar(OUT, transitions);
  console.log(`OK ${OUT} · ${slides} láminas · ${animated} formas animadas`);
})().catch((e) => { console.error(e); process.exit(1); });
