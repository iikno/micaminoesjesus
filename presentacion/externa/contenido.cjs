// Contenido compartido de la presentación externa de MCJ (PPTX, móvil y carta salen de aquí).
// Para colegios, parroquias, asociaciones y personas: qué es MCJ y qué ofrece.
// El catálogo se lee de src/data/retreats.js; los textos de presentación viven en este archivo.
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const ROOT = path.join(HERE, '../..');
const ASSETS = path.join(ROOT, 'src/assets');

// Listas según el equipo aunque el sitio aún no las marque como publicadas.
const READY_OVERRIDE = new Set(['Gólgota']);

const HEX = {
  ink: '14293A', ink2: '0E1F2C', red: '8B1E2B', gold: 'C79A2B', cream: 'F3E4BB',
  bg: 'FAF6EF', bgAlt: 'F1ECE0', white: 'FFFFFF', gray: '6B6B6B', green: '3F7D4D',
  adviento: '4B3F72', cuaresma: '7A2E4D', pascua: '8A6403', pentecostes: 'C1272D', ordinario: '3F7D4D',
  inkSoft: '22394B', line: 'D9D2C3',
};

const CONTACTO = {
  whatsapp: '222 609 3097', waUrl: 'https://wa.me/522226093097',
  instagram: '@micaminoesjesusorg', igUrl: 'https://instagram.com/micaminoesjesusorg',
  web: 'micaminoesjesus.org', webUrl: 'https://micaminoesjesus.org',
  ciudad: 'Puebla, Puebla, México',
  qrWa: path.join(HERE, 'qr-whatsapp.png'), qrIg: path.join(HERE, 'qr-instagram.png'), qrWeb: path.join(HERE, 'qr-web.png'),
};

const TEXTOS = {
  lema: 'Un punto de quiebre para el mundo actual',
  intro: 'Somos una escuela católica de Nueva Evangelización nacida en Puebla. Diseñamos y acompañamos retiros, talleres y Horas Santas para que cada persona, sin importar su edad, se encuentre con Jesucristo, se forme y salga a anunciarlo.',
  origen: 'Nacimos sirviendo en nuestra parroquia. En agosto de 2026 vivimos nuestra primera experiencia abierta, Levántate y Sé Hombre, y hoy llevamos el camino a colegios, parroquias y comunidades que nos abren la puerta.',
  mision: 'Formar discípulos misioneros, jóvenes y adultos, que vivan, anuncien y sirvan el Evangelio con alegría, siendo un punto de quiebre para el mundo actual.',
  vision: 'Ser una escuela de referencia en la Nueva Evangelización, donde cada persona, sin importar su edad, encuentre un camino claro de encuentro, formación y misión con Jesucristo.',
  pilares: [
    ['ENCUENTRO', 'con Cristo vivo'],
    ['FORMACIÓN', 'Palabra, oración y sacramentos'],
    ['COMUNIDAD', 'nadie camina solo'],
    ['MISIÓN', 'anunciar lo vivido'],
  ],
  xplev: [
    ['XP', 'JI-RHO', 'Las dos primeras letras de “Cristo” en griego (Χριστός), uno de los monogramas cristianos más antiguos. Todo empieza y termina en Él.'],
    ['LEV', 'CORAZÓN', '“Lev” es corazón en hebreo: el centro de la persona, donde se decide, se ama y se cree. Por eso nuestros caminos llevan nombres hebreos.'],
    ['//', 'EL CAMINO', 'La franja diagonal es el camino (Dérej) que cruza la vida, en el oro y el rojo de MCJ.'],
  ],
  xplevLema: 'Experiencias (XP) que llegan al corazón (Lev).',
  estructura: [
    ['Evocación bíblica', 'Un pasaje que abre el tema'],
    ['Actividad introductoria', 'Una dinámica que lo hace vivencia'],
    ['Contenido', 'La enseñanza, clara y aterrizada'],
    ['Símbolos', 'Signos que se llevan a casa'],
    ['Reflexión', 'Oración y compromiso personal'],
  ],
  formatos: [
    ['RETIRO', '2 a 3 días', '25 a 80 personas', 'Inmersión completa: varios temas, oración y comunidad.'],
    ['TALLER', '4 a 6 horas', '15 a 40 personas', 'Una mañana o tarde de formación práctica y dinámica.'],
    ['HORA SANTA', '1 a 3 horas', '30 a 120 personas', 'Adoración guiada ante el Santísimo, con meditaciones.'],
  ],
  espacio: 'Capilla con Sagrario y salón con sillas móviles.',
  aportacion: {
    titulo: 'Sin costo fijo',
    texto: 'No cobramos por evangelizar. Solo pedimos a la comunidad que nos recibe que nos ayude con:',
    puntos: [
      ['LOS MATERIALES', 'Los materiales del retiro, taller u Hora Santa: los símbolos, impresos y lo necesario para las dinámicas. Te damos la lista completa.'],
      ['UN DONATIVO DE AMOR', 'Voluntario, del tamaño de tu corazón, para sostener el camino pastoral y el crecimiento de MCJ.'],
      ['VIÁTICOS, SI APLICA', 'Transporte, alojamiento en una casa (no hotel) y alimentos para el equipo cuando la experiencia lo requiera.'],
    ],
  },
  publicos: [
    ['COLEGIOS', 'Secundaria, prepa y universidad con Oz; kínder y primaria con Simjá.', ['oz', 'simja']],
    ['PARROQUIAS', 'Un camino para cada grupo y experiencias para toda la comunidad en cada tiempo litúrgico.', ['jaim', 'mesharet', 'guibor', 'kavod']],
    ['MOVIMIENTOS Y ASOCIACIONES', 'Formación para servidores y retiros por público: hombres, mujeres o jóvenes.', ['mesharet', 'guibor', 'kavod']],
    ['FAMILIAS Y PERSONAS', 'Retiros abiertos para hombres y mujeres, y peregrinaciones con Peregrinos.', ['guibor', 'kavod', 'jaim']],
  ],
  pasos: [
    ['ESCRÍBENOS', 'Por WhatsApp o Instagram. Cuéntanos quiénes son y qué buscan.'],
    ['ELEGIMOS JUNTOS', 'La experiencia ideal según su público, el tiempo litúrgico y el formato.'],
    ['COORDINAMOS', 'Fecha, lugar, materiales y, si aplica, los viáticos del equipo.'],
    ['LO VIVIMOS', 'MCJ guía la experiencia; ustedes convocan y acompañan.'],
  ],
  // Actividades abiertas ya programadas (sin pilotos ni entregas internas).
  proximas: [
    ['FEB 2027', 'Levántate y Sé Hombre', 'Retiro para hombres · 2ª edición', 'guibor'],
    ['MAR 2027', 'Fuiste Hecha Mujer', 'Retiro para mujeres · 1ª edición', 'kavod'],
    ['SEMANA SANTA', 'Barrabás', 'Retiro para toda la comunidad', 'jaim'],
    ['ABR–MAY 2027', 'Sansón', 'Retiro para hombres · paso 2', 'guibor'],
  ],
  peregrinos: {
    texto: 'Peregrinaciones por México y por el mundo para acercar a las personas a Cristo y a la historia de la fe: los lugares donde la fe se vivió, se defendió y se sigue viviendo.',
    puntos: [
      ['QUÉ ES', 'Viajes con sentido: preparados, acompañados y vividos en oración.'],
      ['PARA QUIÉN', 'Para fieles y para quienes aún no conocen a Cristo: el camino también evangeliza.'],
      ['CÓMO SE VIVE', 'Cada peregrinación es un retiro en movimiento: encuentro, formación, comunidad y misión.'],
    ],
    logo: 'La cruz de Jerusalén (Cristo y los cuatro evangelistas), PER del latín per, “a través de”, y el arco del camino.',
  },
  equipo: [
    ['jehosua', 'Jehosua A. Castañeda Ortiz', 'Fundador', 'Equipo pastoral'],
    ['cristopher', 'Pbro. Cristopher Cortés Pliego', 'Fundador', 'Asesor espiritual'],
    ['maribel', 'Maribel Pinto Corona', 'Equipo pastoral', ''],
    ['angelica', 'Angélica M. Romero Hernández', 'Equipo pastoral', ''],
    ['silvia', 'Silvia “Silber” Ponce', 'Peregrinos', 'Agente de viajes certificada'],
  ],
  aliados: [
    ['images/karposhub.png', 'KARPOS HUB', 'Red profesional católica: profesionales y empresas que viven su fe en el trabajo.'],
    ['images/proyecto-ignis.webp', 'IGNIS', 'Ropa urbana católica: fe y estilo para expresarla todos los días.'],
    ['images/proyecto-ignis-et-logos.webp', 'IGNIS ET LOGOS', 'Evangelización en redes: reels y videos con el Evangelio.'],
  ],
  versiculo: ['Sé fuerte y valiente', 'No tengas miedo ni te acobardes, porque el Señor tu Dios estará contigo dondequiera que vayas.', 'Josué 1:9'],
  hashtags: '#micaminoesjesus #xplev #nuevaevangelizacion #peregrinos',
};

// Presentación de cada Dérej para alguien de fuera.
const DJ = {
  guibor: { code: 'GBR', heb: 'Guibor: guerrero, valiente', esq: '6 retiros en orden', desc: 'Itinerario que recorre, paso a paso, lo que significa ser hombre a la luz de Cristo: identidad, fortaleza, familia, amistad, paternidad y herencia. Cada paso se apoya en un hombre de la Biblia.', ideal: 'Grupos de hombres, padres de familia, pastoral familiar y matrimonios.' },
  kavod: { code: 'KVD', heb: 'Kavod: gloria, dignidad', esq: '6 retiros en orden', desc: 'Camino de autodescubrimiento y sanación para mujeres: dignidad original, lealtad, sed de amor verdadero, servicio y valentía, de la mano de mujeres de la Biblia.', ideal: 'Grupos de mujeres, mamás, pastoral familiar y grupos de oración.' },
  oz: { code: 'OZ', heb: 'Oz: fortaleza', esq: '10 hitos · orden sugerido', desc: 'Pastoral juvenil de 13 a 30 años en tres movimientos: el llamado, el discipulado y el envío. Cada hito puede vivirse por separado.', ideal: 'Secundarias, preparatorias y universidades, pastoral juvenil y grupos de confirmación.' },
  simja: { code: 'SMJ', heb: 'Simjá: alegría', esq: 'Circuitos de estaciones', desc: 'Pedagogía bíblica, asombro y oración para niños, en circuitos de estaciones. Dos niveles: Kínder (4 a 6 años) y Primaria (7 a 12).', ideal: 'Kínder y primaria, catequesis infantil y preparación a la Primera Comunión.' },
  mesharet: { code: 'MSH', heb: 'Mesharét: el que sirve', esq: 'Módulos por ministerio', desc: 'Talleres para renovar el celo pastoral, la técnica evangelizadora y la comunión de quienes sirven. Un módulo por ministerio.', ideal: 'Predicadores, intercesores, catequistas, monaguillos y equipos de hospitalidad.' },
  jaim: { code: 'JM', heb: 'Jaím: vida', esq: 'Según el tiempo litúrgico', desc: 'Retiros de impacto, talleres y Horas Santas temáticas para toda la comunidad, al ritmo del calendario de la Iglesia.', ideal: 'Toda la parroquia o comunidad: Adviento, Cuaresma, Pascua y Tiempo Ordinario.' },
};
const ORDER = ['guibor', 'kavod', 'oz', 'simja', 'mesharet', 'jaim'];
const TIPO = { Retiro: 'Retiro', Taller: 'Taller', 'Adoración': 'Hora Santa', retiro: 'Retiro', taller: 'Taller', hora_santa: 'Hora Santa', estaciones: 'Estaciones' };
const SEASON = { ordinario: 'Ordinario', adviento: 'Adviento', cuaresma: 'Cuaresma', pascua: 'Pascua', pentecostes: 'Pentecostés' };

async function cargar() {
  const file = path.join(ROOT, 'src/data/retreats.js');
  const src = fs.readFileSync(file, 'utf8');
  const imports = {};
  for (const m of src.matchAll(/^import (\w+) from '([^']+)';?$/gm)) imports[m[1]] = path.resolve(path.dirname(file), m[2]);
  // Las importaciones de imágenes se sustituyen por su ruta absoluta (texto) para poder evaluar el módulo en Node.
  const stubs = Object.entries(imports).map(([k, p]) => `const ${k} = ${JSON.stringify(p)};`).join('\n');
  const code = stubs + '\n' + src.replace(/^import .*$/gm, '');
  const { retreats, DEREJ, CORTES_SIMJA } = await import('data:text/javascript,' + encodeURIComponent(code));
  const READY = new Set(['publicado', 'disponible']);
  const isReady = (r) => READY.has(r.estado) || READY_OVERRIDE.has(r.title);
  const tipoOf = (r) => TIPO[r.category] || TIPO[r.tipo] || '';
  const byDerej = {};
  for (const r of retreats) (byDerej[r.derej] ??= []).push(r);
  for (const k in byDerej) byDerej[k].sort((a, b) => (isReady(b) - isReady(a)) || ((a.paso ?? 99) - (b.paso ?? 99)));
  const ready = retreats.filter(isReady);
  return { retreats, DEREJ, CORTES_SIMJA, isReady, tipoOf, byDerej, ready };
}

module.exports = { HERE, ROOT, ASSETS, HEX, CONTACTO, TEXTOS, DJ, ORDER, TIPO, SEASON, cargar };
