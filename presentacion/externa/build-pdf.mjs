// Genera las versiones PDF de la presentación externa de MCJ a partir de contenido.cjs:
//   movil → MCJ-Presentacion-MCJ-Movil.pdf (vertical 9:16, 540 x 960 px, una lámina por página)
//   carta → MCJ-Presentacion-MCJ-Carta.pdf (tamaño carta 8.5 x 11", folleto imprimible de fondo claro)
// Uso: node presentacion/externa/build-pdf.mjs [movil|carta]   (sin argumento: ambos)
// Motor: Playwright si está instalado; si no, Chrome/Edge en modo headless (variable CHROME para otra ruta).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const C = require('./contenido.cjs');
const { HEX, TEXTOS: T, DJ, ORDER, SEASON, CONTACTO } = C;
const OUTDIR = path.join(C.HERE, '..');
const url = (p) => pathToFileURL(path.isAbsolute(p) ? p : path.join(C.ASSETS, p)).href;
const FOTO = (k) => url(path.join(OUTDIR, 'fotos', `${k}.jpg`));
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const em = (parts) => parts.map((p) => (typeof p === 'string' ? esc(p) : `<em>${esc(p.em)}</em>`)).join('');

const data = await C.cargar();
const { retreats, DEREJ, CORTES_SIMJA, isReady, tipoOf, byDerej, ready } = data;
const meta = (r) => [tipoOf(r), SEASON[r.season], r.corte && CORTES_SIMJA?.[r.corte]?.name].filter(Boolean).join(' · ');
const split = (r) => r.title.split(' · ');
const shortTitle = (r) => split(r)[0].split(':')[0];
const NOTA = {
  kavod: 'Su primer retiro, Fuiste Hecha Mujer, será en marzo de 2027.',
  simja: 'Las primeras experiencias para niños llegan en 2027. Pregúntanos por fechas.',
  mesharet: 'Los primeros talleres para servidores llegan en 2027. Pregúntanos por fechas.',
};

// ---------------- Bloques reutilizables ----------------
const head = (eyebrow, parts) => `<div class="head"><div class="eyebrow">${esc(eyebrow)}</div><h2>${em(parts)}</h2></div>`;
const pilares = () => `<div class="pilares">${T.pilares.map(([t, d], i) => `<div class="pilar p${i}"><b>0${i + 1}</b><strong>${t}</strong><span>${esc(d)}</span></div>`).join('')}</div>`;
const misionVision = () => [['MISIÓN', T.mision], ['VISIÓN', T.vision]].map(([l, t]) => `<div class="card mv"><div class="lab">${l}</div><p>${esc(t)}</p></div>`).join('');
const xplev = () => `<div class="xplev"><div class="xplogo"><img src="${url('images/xp-lev.png')}"></div><div class="xpitems">${T.xplev.map(([ic, t, d], i) => `<div class="xpi"><span class="ic i${i}">${esc(ic)}</span><div><div class="lab">${t}</div><p>${esc(d)}</p></div></div>`).join('')}</div></div><p class="note">${esc(T.xplevLema)}</p>`;
const estructura = () => `<div class="estr">${T.estructura.map(([t, d], i) => `<div class="es ${i % 2 ? 'alt' : ''}"><b>${i + 1}</b><strong>${esc(t)}</strong><span>${esc(d)}</span></div>`).join('')}</div>`;
const formatos = () => `<div class="formatos">${T.formatos.map(([t, dur, ppl, d], i) => `<div class="card fmt f${i}"><strong>${t}</strong><div class="fm"><b>${dur}</b> · ${ppl}</div><p>${esc(d)}</p></div>`).join('')}</div><p class="note"><b class="red">ESPACIO</b> ${esc(T.espacio)}</p>`;
const stats = () => `<div class="stats">${[['6', 'caminos (Dérej), uno para cada público'], ['3', 'formatos: retiro, taller y Hora Santa'], [String(ready.length), 'experiencias disponibles hoy']].map(([n, l], i) => `<div class="stat s${i}"><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;
const derejGrid = () => `<div class="dgrid">${ORDER.map((k, i) => `<div class="dg"><span class="code c${i % 2}">${DJ[k].code}</span><div><strong>${esc(DEREJ[k].name)}</strong><i>${esc(DEREJ[k].subtitle)}</i><small><b>${esc(DEREJ[k].audience)}</b> · ${esc(DJ[k].esq)}</small></div></div>`).join('')}</div><div class="band"><b>+ PEREGRINOS</b> peregrinaciones por México y el mundo para acercarse a Cristo y a la historia de la fe</div>`;
const publicos = () => `<div class="publicos">${T.publicos.map(([t, d, ks], i) => `<div class="card pub"><div class="pt"><b>0${i + 1}</b> ${t}</div><p>${esc(d)}</p><div class="chips">${ks.map((k) => `<span>${DEREJ[k].name.replace('Dérej ', '')}</span>`).join('')}</div></div>`).join('')}</div>`;

const derej = (k, idx, mode) => {
  const d = DJ[k], info = DEREJ[k], all = byDerej[k] || [];
  const avail = all.filter(isReady), next = all.filter((r) => !isReady(r));
  const longest = Math.max(0, ...next.map((r) => split(r)[0].length));
  const cols = mode === 'carta' ? 0 : longest > 28 ? 2 : 3;
  const panel = `<div class="dpanel ${idx % 2 ? 'dark' : ''}"><div class="dn">DÉREJ ${idx + 1} DE 6 · ${esc(info.audience.toUpperCase())}</div><h3>${esc(info.name)}</h3><div class="dsub">${esc(info.subtitle)} · <i>${esc(d.heb)}</i></div><div class="desq">${esc(d.esq)}</div><p>${esc(d.desc)}</p><div class="ideal"><b>IDEAL PARA</b>${esc(d.ideal)}</div></div>`;
  const av = avail.length
    ? `<div class="lab green">DISPONIBLES HOY</div>${avail.map((r) => `<div class="av">${r.image ? `<img src="${url(r.image)}">` : ''}<div><strong>${esc(split(r)[0])}</strong> <small>${esc(split(r)[1] ? split(r)[1] + ' · ' : '')}${esc(meta(r))}</small><p>${esc(r.conceptoCentral)}</p></div></div>`).join('')}`
    : NOTA[k] ? `<div class="nota"><b>SE ABRE EN 2027</b>${esc(NOTA[k])}</div>` : '';
  const rows = mode !== 'carta' && avail.length <= 1 && next.length <= 6;
  const nx = rows ? `<div class="lab gray">PRÓXIMAMENTE</div><div class="nx rows">${next.map((r) => `<span class="${r.paso != null ? 'np' : ''}">${r.paso != null ? `<em class="pn">${r.paso}</em>` : `<i style="background:#${HEX[r.season] || HEX.green}"></i>`}<b>${esc(split(r)[0])} <small>${esc(meta(r))}</small></b>${esc(r.conceptoCentral)}</span>`).join('')}</div>`
    : next.length ? `<div class="lab gray">PRÓXIMAMENTE</div><div class="nx" style="${cols ? `grid-template-columns:repeat(${cols},1fr)` : ''}">${next.map((r) => `<span><i style="background:#${HEX[r.season] || HEX.green}"></i><b>${esc(split(r)[0])}</b>${mode === 'carta' ? '' : `<small>${esc(split(r)[1] || meta(r))}</small>`}</span>`).join('')}</div>` : '';
  return `<div class="derej">${panel}<div class="dlist">${av}${nx}</div></div>`;
};

const calendario = () => `<div class="cal">${['adviento', 'cuaresma', 'pascua', 'pentecostes'].map((sk) => {
  const it = retreats.filter((r) => r.season === sk).sort((a, b) => isReady(b) - isReady(a));
  return `<div class="cs"><div class="ch" style="background:#${HEX[sk]}">${SEASON[sk].toUpperCase()}</div>${it.map((r) => `<span class="${isReady(r) ? 'ok' : ''}">${esc(shortTitle(r))}</span>`).join('')}</div>`;
}).join('')}</div><p class="note"><b class="green">Verde</b> = disponible hoy · <b>Gris</b> = próximamente · Y muchas más para cualquier momento del Tiempo Ordinario.</p>`;
const proximas = () => `<div class="prox">${T.proximas.map(([f, t, d, k]) => { const r = retreats.find((q) => q.title === t); return `<div class="card px">${r?.image ? `<img src="${url(r.image)}">` : ''}<div class="pxb"><div class="pfe">${f}</div><strong>${esc(t)}</strong><small class="red">${esc(d)}</small><small>${esc(DEREJ[k].name)}</small></div></div>`; }).join('')}</div>`;
const aportacion = () => `<div class="aport"><div class="sincosto"><b>SIN COSTO<br><span>FIJO</span></b><p>${esc(T.aportacion.texto)}</p><i>Mt 10:8 · “Gratis lo recibieron; denlo gratis.”</i></div><div class="apts">${T.aportacion.puntos.map(([t, d], i) => `<div class="apt"><b>0${i + 1}</b><div><strong>${t}</strong><p>${esc(d)}</p></div></div>`).join('')}<div class="apt esp"><b>+</b><div><strong>Y EL ESPACIO</strong><p>${esc(T.espacio)}</p></div></div></div></div>`;
const pasos = () => `<div class="pasos">${T.pasos.map(([t, d], i) => `<div class="paso ${i === 3 ? 'last' : ''}"><b>${i + 1}</b><strong>${t}</strong><p>${esc(d)}</p></div>`).join('')}</div>`;
const contacto = () => `<div class="contacto"><div><div class="lab gold">ESCRÍBENOS</div><div class="cv"><small>WhatsApp</small> ${CONTACTO.whatsapp}</div><div class="cv"><small>Instagram</small> ${CONTACTO.instagram}</div><div class="cv"><small>Web</small> ${CONTACTO.web}</div><small class="city">${CONTACTO.ciudad}</small></div><div class="qrs">${[[CONTACTO.qrWa, 'WHATSAPP'], [CONTACTO.qrIg, 'INSTAGRAM'], [CONTACTO.qrWeb, 'WEB']].map(([q, l]) => `<figure><img src="${url(q)}"><figcaption>${l}</figcaption></figure>`).join('')}</div></div>`;
const peregrinos = () => `<div class="pere"><div class="plogo"><img src="${url(path.join(OUTDIR, 'logos/peregrinos.png'))}"></div><div><p class="lead">${esc(T.peregrinos.texto)}</p><p class="note">${esc(T.peregrinos.logo)}</p></div></div><div class="ppts">${T.peregrinos.puntos.map(([t, d]) => `<div class="ppt"><b>${t}</b><p>${esc(d)}</p></div>`).join('')}</div><div class="silvia"><img src="${FOTO('silvia')}"><div><small class="red">A CARGO DE</small><strong>Silvia “Silber” Ponce</strong><p>Agente de viajes certificada · ex agente de la Pastoral Vocacional de Piedras Negras, Coahuila</p></div></div>`;
const equipo = () => `<div class="equipo">${T.equipo.map(([k, n, r1, r2]) => `<div class="card mem"><img src="${FOTO(k)}"><strong>${esc(n)}</strong><small class="red">${esc(r1.toUpperCase())}</small>${r2 ? `<span>${esc(r2)}</span>` : ''}</div>`).join('')}</div>`;
const aliados = () => `<div class="aliados">${T.aliados.map(([p, t, d]) => `<div class="card ali"><div class="alogo"><img src="${url(p)}"></div><div><strong>${t}</strong><p>${esc(d)}</p></div></div>`).join('')}</div>`;
const versiculo = () => `<div class="verso"><b>“SÉ FUERTE Y <em>VALIENTE</em>”</b><small>${esc(T.versiculo[2].toUpperCase())}</small><p>${esc(T.versiculo[1])}</p></div>`;

// ---------------- Formato MÓVIL: una lámina por página ----------------
function movil() {
  const S = (cls, body) => `<section class="s ${cls}" data-max="1.45"><img class="iso" src="${url(cls.includes('dark') ? 'logos/isotipo-bn.png' : 'logos/isotipo.png')}"><div class="in">${body}</div><div class="foot">MI CAMINO ES JESÚS · ESCUELA DE NUEVA EVANGELIZACIÓN</div></section>`;
  const pages = [
    `<section class="s cover"><div class="cphoto" style="background-image:url('${FOTO('retiro-grupo')}')"></div><div class="cbody"><img class="clogo" src="${url('logos/isotipo-bn.png')}"><div class="ey">ESCUELA CATÓLICA DE NUEVA EVANGELIZACIÓN</div><h1>MI CAMINO<br>ES <em>JESÚS</em></h1><div class="pill">${T.lema.toUpperCase()}</div><p>Retiros, talleres y Horas Santas para colegios, parroquias, movimientos y familias.</p></div><div class="cfoot">${CONTACTO.web.toUpperCase()} · WHATSAPP ${CONTACTO.whatsapp} · ${CONTACTO.instagram.toUpperCase()}</div></section>`,
    S('', `${head('Quiénes somos', ['UNA ESCUELA PARA ', { em: 'ENCONTRAR A JESÚS' }])}<p class="lead">${esc(T.intro)}</p><figure class="photo"><img src="${FOTO('retiro-grupo')}"><figcaption>LEVÁNTATE Y SÉ HOMBRE · AGOSTO 2026</figcaption></figure><p class="soft">${esc(T.origen)}</p>${stats()}`),
    S('alt', `${head('Nuestra identidad', ['LO QUE NOS ', { em: 'MUEVE' }])}${misionVision()}<div class="lab">LOS 4 PILARES DE TODA EXPERIENCIA</div>${pilares()}`),
    S('', `${head('Nuestro método', ['XP LEV: ', { em: 'CRISTO EN EL CORAZÓN' }])}${xplev()}`),
    S('alt', `${head('Cómo es una experiencia', ['CADA TEMA SE VIVE EN ', { em: 'CINCO MOMENTOS' }])}${estructura()}<div class="lab">TRES FORMATOS</div>${formatos()}`),
    S('dark', `${head('Dérej significa “camino” en hebreo', ['SEIS CAMINOS, ', { em: 'UNO PARA CADA PÚBLICO' }])}${derejGrid()}`),
    S('', `${head('Lo que te ofrecemos', ['¿QUÉ PUEDE VIVIR ', { em: 'TU COMUNIDAD?' }])}${publicos()}`),
    ...ORDER.map((k, i) => S('dj', derej(k, i, 'movil'))),
    S('alt', `${head('Calendario litúrgico', ['QUÉ VIVIR EN ', { em: 'CADA TIEMPO' }])}${calendario()}`),
    S('', `${head('Próximas fechas', ['VEN A ', { em: 'VIVIRLO' }, ' CON NOSOTROS'])}${proximas()}<div class="band light"><b class="red">¿PREFIERES LLEVARLO A TU COMUNIDAD?</b> Escríbenos por WhatsApp al ${CONTACTO.whatsapp} y lo organizamos contigo.</div>`),
    S('dark', `${head('Aportación', ['EVANGELIZAR ', { em: 'NO TIENE PRECIO' }])}${aportacion()}`),
    S('alt', `${head('Cómo solicitar una experiencia', ['CUATRO PASOS ', { em: 'Y LISTO' }])}${pasos()}${contacto()}`),
    S('dark', `${head('Nueva dimensión', ['PEREGRINOS: ', { em: 'CAMINAR PARA ENCONTRARLO' }])}${peregrinos()}`),
    S('alt', `${head('Nuestro equipo', ['QUIÉNES ', { em: 'TE ACOMPAÑAN' }])}${equipo()}<p class="note center">Laicos y sacerdote, un mismo camino.</p>`),
    S('', `${head('Proyectos aliados', ['NO CAMINAMOS ', { em: 'SOLOS' }])}${aliados()}<p class="note center">Proyectos hermanos que comparten la misma misión: llevar a Cristo a cada espacio de la vida.</p>`),
    `<section class="s closing" data-max="1.5"><div class="in"><div class="logobox"><img src="${url('logos/logotipo.png')}"></div>${versiculo()}<p class="thanks">Gracias por abrirnos la puerta. Caminemos juntos.</p>${contacto()}<div class="tags">${T.hashtags}</div></div><div class="cfoot">© 2026 MI CAMINO ES JESÚS · ${CONTACTO.web.toUpperCase()}</div></section>`,
  ];
  return { pages, page: '@page{size:540px 960px;margin:0}', cls: 'movil' };
}

// ---------------- Formato CARTA: folleto imprimible ----------------
function carta() {
  const P = (n, body, cls = '') => `<section class="s ${cls}" data-max="1.15"><header class="ph"><img src="${url('logos/isotipo.png')}"><span>MI CAMINO ES JESÚS · ESCUELA DE NUEVA EVANGELIZACIÓN</span><b>${n}</b></header><div class="in">${body}</div><footer class="pf">${CONTACTO.web} · WhatsApp ${CONTACTO.whatsapp} · ${CONTACTO.instagram} · ${CONTACTO.ciudad}</footer></section>`;
  const pages = [
    `<section class="s cover"><div class="cphoto" style="background-image:url('${FOTO('retiro-grupo')}')"></div><div class="cbody"><img class="clogo" src="${url('logos/isotipo-bn.png')}"><div class="ey">ESCUELA CATÓLICA DE NUEVA EVANGELIZACIÓN</div><h1>MI CAMINO ES <em>JESÚS</em></h1><div class="pill">${T.lema.toUpperCase()}</div><p>${esc(T.intro)}</p></div><div class="cfacts"><div>${stats()}</div><p>${esc(T.origen)}</p></div><div class="cfoot">${CONTACTO.web.toUpperCase()} · WHATSAPP ${CONTACTO.whatsapp} · ${CONTACTO.instagram.toUpperCase()}</div></section>`,
    P(2, `${head('Nuestra identidad', ['LO QUE NOS ', { em: 'MUEVE' }])}<div class="two">${misionVision()}</div><div class="lab">LOS 4 PILARES DE TODA EXPERIENCIA</div>${pilares()}${head('Nuestro método', ['XP LEV: ', { em: 'CRISTO EN EL CORAZÓN' }])}${xplev()}`),
    P(3, `${head('Cómo es una experiencia', ['CADA TEMA SE VIVE EN ', { em: 'CINCO MOMENTOS' }])}${estructura()}<div class="lab">TRES FORMATOS</div>${formatos()}${head('Dérej significa “camino” en hebreo', ['SEIS CAMINOS, ', { em: 'UNO PARA CADA PÚBLICO' }])}${derejGrid()}`),
    P(4, `${head('Lo que te ofrecemos', ['¿QUÉ PUEDE VIVIR ', { em: 'TU COMUNIDAD?' }])}${publicos()}${['guibor', 'kavod'].map((k) => derej(k, ORDER.indexOf(k), 'carta')).join('')}`),
    P(5, ['oz', 'simja', 'mesharet'].map((k) => derej(k, ORDER.indexOf(k), 'carta')).join('')),
    P(6, ['jaim'].map((k) => derej(k, ORDER.indexOf(k), 'carta')).join('') + head('Calendario litúrgico', ['QUÉ VIVIR EN ', { em: 'CADA TIEMPO' }]) + calendario()),
    P(7, `${head('Próximas fechas', ['VEN A ', { em: 'VIVIRLO' }, ' CON NOSOTROS'])}${proximas()}${head('Aportación', ['EVANGELIZAR ', { em: 'NO TIENE PRECIO' }])}${aportacion()}${head('Cómo solicitar una experiencia', ['CUATRO PASOS ', { em: 'Y LISTO' }])}${pasos()}`),
    P(8, `${head('Nueva dimensión', ['PEREGRINOS: ', { em: 'CAMINAR PARA ENCONTRARLO' }])}${peregrinos()}${head('Nuestro equipo', ['QUIÉNES ', { em: 'TE ACOMPAÑAN' }])}${equipo()}`),
    P(9, `${head('Proyectos aliados', ['NO CAMINAMOS ', { em: 'SOLOS' }])}${aliados()}<div class="closing">${versiculo()}<p class="thanks">Gracias por abrirnos la puerta. Caminemos juntos.</p>${contacto()}<div class="tags">${T.hashtags}</div></div>`),
  ];
  return { pages, page: '@page{size:8.5in 11in;margin:0}', cls: 'carta' };
}


// Ajuste por página: cada bloque .in se escala (zoom) para llenar el alto disponible sin desbordarse.
const FIT = `<script>
function fit(el){const s=el.parentElement,cs=getComputedStyle(s);const top=el.getBoundingClientRect().top;const avail=s.getBoundingClientRect().bottom-parseFloat(cs.paddingBottom)-top;
const H=()=>{let m=0;el.querySelectorAll('*').forEach(e=>{m=Math.max(m,e.getBoundingClientRect().bottom);});return m-top;};
let z=Math.min(+s.dataset.max||1,avail/H());el.style.zoom=z;
for(let i=0;i<8;i++){const h=H();if(h>avail+.5){z*=Math.max(.9,avail/h*.995);el.style.zoom=z;}else break;}
el.dataset.zoom=z.toFixed(3);}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})))).then(()=>{document.querySelectorAll('section.s>.in').forEach(fit);document.body.dataset.ready='1';});
</script>`;

const CSS = fs.readFileSync(path.join(C.HERE, 'externa.css'), 'utf8');
const FORMATS = { movil: [movil, 'MCJ-Presentacion-MCJ-Movil.pdf'], carta: [carta, 'MCJ-Presentacion-MCJ-Carta.pdf'] };
const wanted = process.argv[2] ? [process.argv[2]] : Object.keys(FORMATS);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mcj-ext-'));
let pw = null;
try { pw = require('playwright'); } catch { /* se usa Chrome */ }
const browser = pw ? await pw.chromium.launch() : null;

for (const name of wanted) {
  if (!FORMATS[name]) throw new Error('formato: movil | carta');
  const [fn, outName] = FORMATS[name];
  const { pages, page, cls } = fn();
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Mi Camino es Jesús</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<style>${CSS}${page}</style></head><body class="${cls}">${pages.join('\n')}${FIT}</body></html>`;
  const file = path.join(tmp, `${name}.html`);
  fs.writeFileSync(file, html);
  if (process.env.KEEP_HTML) fs.copyFileSync(file, path.join(process.env.KEEP_HTML, `${name}.html`));
  const out = path.join(OUTDIR, outName);
  if (browser) {
    const p = await browser.newPage();
    await p.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
    await p.waitForFunction(() => document.body.dataset.ready === '1');
    const fonts = await p.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(','));
    if (!/Manrope/.test(fonts)) console.warn('AVISO: no cargaron las fuentes de Google; se usa Arial');
    // Escala aplicada por página y aviso si alguna se desborda.
    const info = await p.$$eval('section.s', (ss) => ss.map((s, i) => { const r = s.getBoundingClientRect(); let m = 0; s.querySelectorAll('.in *').forEach((e) => { m = Math.max(m, e.getBoundingClientRect().bottom - r.top); }); const z = s.querySelector('.in')?.dataset.zoom; return [i + 1, z, Math.round(m), Math.round(r.height)]; }));
    const over = info.filter(([, , m, h]) => m > h - 40);
    if (over.length) console.warn(`AVISO ${name}: páginas desbordadas`, JSON.stringify(over));
    if (process.env.DEBUG) console.log(JSON.stringify(info));
    await p.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
    await p.close();
  } else {
    const chrome = process.env.CHROME || ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);
    if (!chrome) throw new Error('No se encontró Playwright ni Chrome/Edge (define CHROME).');
    execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${out}`, pathToFileURL(file).href], { stdio: 'ignore' });
  }
  console.log(`OK ${out} · ${pages.length} páginas`);
}
if (browser) await browser.close();
