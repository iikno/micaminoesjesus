// Post-proceso para PPTX generados con pptxgenjs: transiciones y animaciones de entrada nativas.
// Convención: cada forma animada lleva objectName "anim|<grupo>|<efecto>|<id>" (efectos: float, fade, zoom, wipe).
// Los grupos entran uno tras otro de forma automática; las formas del mismo grupo entran juntas.
const fs = require('fs');
const JSZip = require('jszip');

const TRANS = {
  fade: '<p:transition spd="med"><p:fade/></p:transition>',
  fadeSlow: '<p:transition spd="slow"><p:fade/></p:transition>',
  push: '<p:transition spd="med"><p:push dir="u"/></p:transition>',
};

// Helpers para etiquetar formas: nm(grupo, efecto) devuelve { objectName }.
function tagger() {
  let uid = 0;
  return (group, effect = 'float') => ({ objectName: group == null ? `s${++uid}` : `anim|${group}|${effect}|${++uid}` });
}

async function animar(file, transitions, { D = 420, STEP = 260 } = {}) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const slideFiles = Object.keys(zip.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f)).sort((a, b) => +a.match(/\d+/)[0] - +b.match(/\d+/)[0]);
  let animated = 0;
  for (let si = 0; si < slideFiles.length; si++) {
    const f = slideFiles[si];
    let xml = await zip.file(f).async('string');
    // pptxgenjs da id 25 fijo al número de lámina: si choca con otra forma se renumera (ids únicos por lámina).
    { const ids = [...xml.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => +m[1]); const max = Math.max(0, ...ids);
      xml = xml.replace(/<p:cNvPr id="(\d+)" name="Slide Number Placeholder/g, (m, id) => (ids.filter((x) => x === +id).length > 1 ? `<p:cNvPr id="${max + 1}" name="Slide Number Placeholder` : m)); }
    const shapes = [];
    const re = /<p:cNvPr id="(\d+)" name="(anim\|[^"]+)"/g; let m;
    while ((m = re.exec(xml))) { const [, id, name] = m; const [, grp, fx] = name.split('|'); shapes.push({ id, grp: +grp, fx }); }
    for (const sh of shapes) { // solo <p:sp> lleva bldP
      const pos = xml.indexOf(`<p:cNvPr id="${sh.id}" `);
      sh.isSp = /^<p:nvSpPr/.test(xml.slice(xml.lastIndexOf('<p:', pos - 1)));
    }
    const groups = [...new Set(shapes.map((s) => s.grp))].sort((a, b) => a - b);
    let timing = '';
    if (groups.length) {
      let ctn = 3;
      const effect = (sh, nodeType) => {
        const tgt = `<p:tgtEl><p:spTgt spid="${sh.id}"/></p:tgtEl>`;
        const id0 = ++ctn;
        const set = `<p:set><p:cBhvr><p:cTn id="${++ctn}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
        const fade = (dur) => `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${++ctn}" dur="${dur}"/>${tgt}</p:cBhvr></p:animEffect>`;
        const anim = (attr, from, to, dur) => `<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="${++ctn}" dur="${dur}" decel="100000" fill="hold"/>${tgt}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:strVal val="${from}"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="${to}"/></p:val></p:tav></p:tavLst></p:anim>`;
        let preset, sub, body;
        if (sh.fx === 'zoom') { preset = 53; sub = 16; body = set + anim('ppt_w', '0', '#ppt_w', D) + anim('ppt_h', '0', '#ppt_h', D) + fade(D); }
        else if (sh.fx === 'wipe') { preset = 22; sub = 8; body = set + `<p:animEffect transition="in" filter="wipe(left)"><p:cBhvr><p:cTn id="${++ctn}" dur="${D + 80}"/>${tgt}</p:cBhvr></p:animEffect>`; }
        else if (sh.fx === 'fade') { preset = 10; sub = 0; body = set + fade(D); }
        else { preset = 42; sub = 0; body = set + fade(D) + anim('ppt_x', '#ppt_x', '#ppt_x', D) + anim('ppt_y', '#ppt_y+.04', '#ppt_y', D); }
        return `<p:par><p:cTn id="${id0}" presetID="${preset}" presetClass="entr" presetSubtype="${sub}" fill="hold" grpId="0" nodeType="${nodeType}"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${body}</p:childTnLst></p:cTn></p:par>`;
      };
      let inner = '';
      groups.forEach((g, gi) => {
        const members = shapes.filter((s) => s.grp === g);
        const parId = ++ctn;
        const effs = members.map((sh, mi) => effect(sh, mi === 0 ? 'afterEffect' : 'withEffect')).join('');
        inner += `<p:par><p:cTn id="${parId}" fill="hold"><p:stCondLst><p:cond delay="${gi * STEP}"/></p:stCondLst><p:childTnLst>${effs}</p:childTnLst></p:cTn></p:par>`;
      });
      const bld = shapes.filter((s) => s.isSp).map((s) => `<p:bldP spid="${s.id}" grpId="0" animBg="1"/>`).join('');
      timing = `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>${inner}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>${bld ? `<p:bldLst>${bld}</p:bldLst>` : ''}</p:timing>`;
      animated += shapes.length;
    }
    const tr = TRANS[transitions[si]] || TRANS.fade;
    xml = xml.replace(/<p:timing>[\s\S]*?<\/p:timing>/, '').replace(/<p:transition[\s\S]*?<\/p:transition>/, '');
    zip.file(f, xml.replace('</p:sld>', `${tr}${timing}</p:sld>`));
  }
  // Tipo MIME estándar para JPG (pptxgenjs escribe image/jpg, que algunos visores rechazan).
  const ct = await zip.file('[Content_Types].xml').async('string');
  zip.file('[Content_Types].xml', ct.replace(/ContentType="image\/jpg"/g, 'ContentType="image/jpeg"'));
  // Reempaquetar solo archivos (las entradas de carpeta fallan en algunos visores en la nube).
  const clean = new JSZip();
  for (const k of Object.keys(zip.files)) if (!zip.files[k].dir) clean.file(k, await zip.file(k).async('nodebuffer'), { createFolders: false });
  fs.writeFileSync(file, await clean.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  return { slides: slideFiles.length, animated };
}

module.exports = { animar, tagger, TRANS };
