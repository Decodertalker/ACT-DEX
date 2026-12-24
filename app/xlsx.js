// Lectura y edicion de .xlsx directamente sobre el XML (conserva logos, firmas y formatos).
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const parse = s => new DOMParser().parseFromString(s, 'application/xml');
const ser = d => new XMLSerializer().serializeToString(d);
export const els = (node, name) => Array.from(node.getElementsByTagName('*')).filter(e => e.localName === name);
const kids = (node, name) => Array.from(node.childNodes).filter(e => e.nodeType === 1 && (!name || e.localName === name));

export const colNum = c => [...c].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
export const colName = n => { let s = ''; while (n) { n--; s = String.fromCharCode(65 + n % 26) + s; n = Math.floor(n / 26); } return s; };
const splitRef = r => { const m = r.match(/^\$?([A-Z]+)\$?(\d+)$/); return [m[1], +m[2]]; };
export const serialDe = iso => { const m = String(iso).match(/^(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d):(\d\d))?/); return m ? (Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) - Date.UTC(1899, 11, 30)) / 864e5 : null; };
export const isoDe = n => new Date(Math.round((n * 864e5 + Date.UTC(1899, 11, 30)) / 1000) * 1000).toISOString().slice(0, 16);

function resolve(base, target) {
  if (target.startsWith('/')) return target.slice(1);
  const parts = base.split('/').slice(0, -1);
  for (const p of target.split('/')) p === '..' ? parts.pop() : parts.push(p);
  return parts.join('/');
}
const relsPath = p => p.replace(/([^/]+)$/, '_rels/$1.rels');

export class Libro {
  static async abrir(datos) {
    const l = new Libro();
    l.zip = await JSZip.loadAsync(datos);
    l.wb = parse(await l.zip.file('xl/workbook.xml').async('string'));
    l.wbRels = parse(await l.zip.file('xl/_rels/workbook.xml.rels').async('string'));
    const ss = l.zip.file('xl/sharedStrings.xml');
    l.strings = ss ? kids(parse(await ss.async('string')).documentElement, 'si').map(si => els(si, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('')) : [];
    const rels = Object.fromEntries(els(l.wbRels, 'Relationship').map(r => [r.getAttribute('Id'), r]));
    l.hojas = [];
    for (const s of els(l.wb, 'sheet')) {
      const id = s.getAttribute('r:id'), ruta = resolve('xl/workbook.xml', rels[id].getAttribute('Target'));
      const h = new Hoja(l, s.getAttribute('name'), ruta, parse(await l.zip.file(ruta).async('string')));
      h.oculta = !!s.getAttribute('state') && s.getAttribute('state') !== 'visible';
      h.nodo = s; h.rel = rels[id];
      l.hojas.push(h);
    }
    return l;
  }
  hoja(nombre) { return this.hojas.find(h => h.nombre.trim().toUpperCase() === nombre.toUpperCase()); }

  /** Quita hojas ocultas, tablas dinamicas, enlaces y textos sobrantes. */
  async limpiar() {
    const zip = this.zip;
    for (const h of this.hojas.filter(h => h.oculta)) {
      h.nodo.parentNode.removeChild(h.nodo);
      h.rel.parentNode.removeChild(h.rel);
      zip.remove(h.ruta); zip.remove(relsPath(h.ruta));
    }
    this.hojas = this.hojas.filter(h => !h.oculta);
    for (const tag of ['pivotCaches', 'externalReferences']) for (const e of els(this.wb, tag)) e.parentNode.removeChild(e);
    for (const d of els(this.wb, 'definedName')) d.parentNode.removeChild(d);
    for (const v of els(this.wb, 'workbookView')) { v.setAttribute('activeTab', '0'); v.setAttribute('firstSheet', '0'); }
    for (const r of els(this.wbRels, 'Relationship')) if (/pivotCache|externalLink|calcChain|sharedStrings/.test(r.getAttribute('Type'))) r.parentNode.removeChild(r);
    for (const h of this.hojas) {
      const rp = relsPath(h.ruta), f = zip.file(rp);
      if (!f) continue;
      const d = parse(await f.async('string'));
      for (const r of els(d, 'Relationship')) if (/pivotTable|table$/.test(r.getAttribute('Type'))) r.parentNode.removeChild(r);
      zip.file(rp, ser(d));
      for (const e of els(h.doc, 'tableParts')) e.parentNode.removeChild(e);
    }
    Object.keys(zip.files).filter(n => /^xl\/(pivotTables|pivotCache|tables|externalLinks)\/|calcChain|sharedStrings|absPath/.test(n)).forEach(n => zip.remove(n));
    for (const e of els(this.wb, 'AlternateContent')) e.parentNode.removeChild(e);
  }

  async guardar(areas = {}) {
    // areas de impresion
    const wbRoot = this.wb.documentElement;
    const nombres = Object.entries(areas);
    for (const e of els(this.wb, 'definedNames')) e.parentNode.removeChild(e);
    if (nombres.length) {
      const dn = this.wb.createElementNS(NS, 'definedNames');
      for (const [hoja, ref] of nombres) {
        const i = this.hojas.findIndex(h => h.nombre === hoja);
        if (i < 0) continue;
        const d = this.wb.createElementNS(NS, 'definedName');
        d.setAttribute('name', '_xlnm.Print_Area'); d.setAttribute('localSheetId', String(i));
        d.appendChild(this.wb.createTextNode(`'${hoja}'!${ref}`));
        dn.appendChild(d);
      }
      const calc = kids(wbRoot, 'calcPr')[0];
      wbRoot.insertBefore(dn, calc || null);
    }
    for (const h of this.hojas) { h.sinCompartidas(); this.zip.file(h.ruta, ser(h.doc)); }
    this.zip.file('xl/workbook.xml', ser(this.wb));
    this.zip.file('xl/_rels/workbook.xml.rels', ser(this.wbRels));
    const ct = parse(await this.zip.file('[Content_Types].xml').async('string'));
    for (const o of els(ct, 'Override')) if (!this.zip.file(o.getAttribute('PartName').slice(1))) o.parentNode.removeChild(o);
    this.zip.file('[Content_Types].xml', ser(ct));
    const app = this.zip.file('docProps/app.xml');
    if (app) this.zip.file('docProps/app.xml', (await app.async('string')).replace(/<HeadingPairs>[\s\S]*<\/TitlesOfParts>/, ''));
    return this.zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  }
}

export class Hoja {
  constructor(libro, nombre, ruta, doc) {
    this.libro = libro; this.nombre = nombre; this.ruta = ruta; this.doc = doc;
    this.data = els(doc, 'sheetData')[0];
    // cadenas compartidas -> en linea, para no arrastrar textos de hojas eliminadas
    for (const c of els(this.data, 'c')) if (c.getAttribute('t') === 's') {
      const v = kids(c, 'v')[0];
      this._inline(c, v ? libro.strings[+v.textContent] : '');
    }
  }
  _inline(c, texto) {
    while (c.firstChild) c.removeChild(c.firstChild);
    c.setAttribute('t', 'inlineStr');
    const is = this.doc.createElementNS(NS, 'is'), t = this.doc.createElementNS(NS, 't');
    t.setAttribute('xml:space', 'preserve');
    t.appendChild(this.doc.createTextNode(texto)); is.appendChild(t); c.appendChild(is);
  }
  filas() { return kids(this.data, 'row'); }
  fila(n, crear) {
    let antes = null;
    for (const r of this.filas()) { const i = +r.getAttribute('r'); if (i === n) return r; if (i > n) { antes = r; break; } }
    if (!crear) return null;
    const r = this.doc.createElementNS(NS, 'row'); r.setAttribute('r', n); this.data.insertBefore(r, antes);
    return r;
  }
  celda(ref, crear) {
    const [col, n] = splitRef(ref), fila = this.fila(n, crear);
    if (!fila) return null;
    let antes = null;
    for (const c of kids(fila, 'c')) {
      const [cc] = splitRef(c.getAttribute('r'));
      if (cc === col) return c;
      if (colNum(cc) > colNum(col)) { antes = c; break; }
    }
    if (!crear) return null;
    const c = this.doc.createElementNS(NS, 'c'); c.setAttribute('r', ref); fila.insertBefore(c, antes);
    return c;
  }
  valor(ref) {
    const c = this.celda(ref);
    if (!c) return null;
    const t = c.getAttribute('t');
    if (t === 'inlineStr') return els(c, 't').map(x => x.textContent).join('');
    const v = kids(c, 'v')[0];
    if (!v) return null;
    return t === 'str' || t === 'e' ? v.textContent : t === 'b' ? v.textContent === '1' : +v.textContent;
  }
  /** valor: numero, texto o null. formula opcional (sin "=") con su valor calculado. */
  poner(ref, valor, formula) {
    const c = this.celda(ref, true);
    while (c.firstChild) c.removeChild(c.firstChild);
    c.removeAttribute('t'); c.removeAttribute('cm'); c.removeAttribute('vm');
    if (formula) { const f = this.doc.createElementNS(NS, 'f'); f.appendChild(this.doc.createTextNode(formula)); c.appendChild(f); }
    if (valor === null || valor === undefined || valor === '') return;
    if (typeof valor === 'number') {
      const v = this.doc.createElementNS(NS, 'v'); v.appendChild(this.doc.createTextNode(String(valor))); c.appendChild(v);
    } else if (formula) {
      c.setAttribute('t', 'str');
      const v = this.doc.createElementNS(NS, 'v'); v.appendChild(this.doc.createTextNode(valor)); c.appendChild(v);
    } else this._inline(c, String(valor));
  }
  sinCompartidas() {
    for (const f of els(this.data, 'f')) if (f.getAttribute('t') === 'shared' || f.getAttribute('t') === 'array') f.parentNode.removeChild(f);
  }
  /** primera referencia cuya celda cumple la prueba, buscando en una columna */
  buscar(col, prueba, desde = 1) {
    for (const r of this.filas()) {
      const n = +r.getAttribute('r');
      if (n >= desde && prueba(String(this.valor(col + n) ?? '').trim().toUpperCase())) return n;
    }
    return null;
  }
  /** Reemplaza el bloque de filas [inicio, inicio+viejas-1] por "nuevas" filas con el formato de la primera. */
  async ajustarFilas(inicio, viejas, nuevas) {
    const delta = nuevas - viejas, fin = inicio + viejas - 1;
    const molde = this.fila(inicio, true).cloneNode(true);
    const posteriores = this.filas().filter(r => +r.getAttribute('r') > fin);
    for (const r of this.filas()) { const n = +r.getAttribute('r'); if (n >= inicio && n <= fin) this.data.removeChild(r); }
    const renum = (r, n) => { r.setAttribute('r', n); for (const c of kids(r, 'c')) c.setAttribute('r', splitRef(c.getAttribute('r'))[0] + n); };
    for (const r of posteriores) renum(r, +r.getAttribute('r') + delta);
    const ancla = posteriores[0] || null;
    for (let i = 0; i < nuevas; i++) {
      const r = molde.cloneNode(true); renum(r, inicio + i);
      for (const c of kids(r, 'c')) { while (c.firstChild) c.removeChild(c.firstChild); c.removeAttribute('t'); c.removeAttribute('cm'); }
      this.data.insertBefore(r, ancla);
    }
    const mover = ref => {
      const p = ref.split(':').map(splitRef);
      if (p[0][1] >= inicio && p[p.length - 1][1] <= fin) return null;
      return p.map(([c, n]) => c + (n > fin ? n + delta : n)).join(':');
    };
    for (const tag of ['mergeCell', 'conditionalFormatting', 'dataValidation', 'hyperlink', 'autoFilter']) {
      for (const e of els(this.doc, tag)) {
        const attr = e.hasAttribute('ref') ? 'ref' : 'sqref';
        const res = (e.getAttribute(attr) || '').split(' ').map(mover).filter(Boolean);
        if (res.length) e.setAttribute(attr, res.join(' ')); else e.parentNode.removeChild(e);
      }
    }
    for (const m of els(this.doc, 'mergeCells')) m.setAttribute('count', els(m, 'mergeCell').length);
    for (const e of els(this.doc, 'dimension')) e.parentNode.removeChild(e);
    for (const b of els(this.doc, 'brk')) if (+b.getAttribute('id') >= fin) b.setAttribute('id', +b.getAttribute('id') + delta);
    // firmas y logos
    const rp = relsPath(this.ruta), f = this.libro.zip.file(rp);
    if (!f || !delta) return;
    for (const r of els(parse(await f.async('string')), 'Relationship')) {
      if (!/\/drawing$/.test(r.getAttribute('Type'))) continue;
      const dr = resolve(this.ruta, r.getAttribute('Target')), d = parse(await this.libro.zip.file(dr).async('string'));
      for (const tag of ['from', 'to']) for (const e of els(d, tag)) {
        const row = kids(e, 'row')[0];
        if (row && +row.textContent >= fin) row.textContent = String(Math.max(0, +row.textContent + delta));
      }
      this.libro.zip.file(dr, ser(d));
    }
  }
}
