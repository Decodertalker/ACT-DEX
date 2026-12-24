// Genera las actas a partir de las plantillas (actas originales) y lee actas/plantilla de entrada.
import { Libro, serialDe, isoDe, colName } from './xlsx.js';
import { MESES, textoPeriodo, totales, norm, actaDe, round2 } from './logic.js';

const HOJAS = { sol: 'SoL-Pago', acta: 'ACTA DE RECEPCION', cons: 'CONSOLID. TRABAJOS', serv: 'SERVICIOS_NO_PAGADOS', res: 'RESUMEN' };

function hojas(libro) {
  const r = {};
  for (const [k, n] of Object.entries(HOJAS)) { r[k] = libro.hoja(n); if (!r[k]) throw new Error(`La plantilla no tiene la hoja "${n}"`); }
  return r;
}
export function tipoDeActa(libro) {
  const c = libro.hoja(HOJAS.cons);
  if (!c) throw new Error('El archivo no parece un acta: falta CONSOLID. TRABAJOS');
  return /CAMBIO/.test(norm(c.valor('F1'))) ? 'cambio' : 'soporte';
}
/** Quita hojas ocultas de un acta antes de guardarla como plantilla. */
export async function limpiarPlantilla(datos) {
  const libro = await Libro.abrir(datos);
  const tipo = tipoDeActa(libro);
  hojas(libro);
  await libro.limpiar();
  return { tipo, datos: await libro.guardar() };
}

function bloque(hoja) {
  const cu = hoja.buscar('I', v => v === 'COSTO UNITARIO');
  const cab = hoja.buscar('A', v => v === 'ITEM');
  if (!cu || !cab) throw new Error(`No reconozco la tabla de la hoja "${hoja.nombre}"`);
  return { inicio: cab + 1, viejas: cu - 1 - (cab + 1) };
}

async function tabla(hoja, ordenes, precios, precio, motivo) {
  const b = bloque(hoja), n = Math.max(ordenes.length, 1);
  await hoja.ajustarFilas(b.inicio, b.viejas, n);
  const fin = b.inicio + n - 1;
  ordenes.forEach((o, i) => {
    const r = b.inicio + i;
    const fila = [i + 1, Number(o.codigo) || o.codigo, Number(o.telefono) || o.telefono, o.cliente, serialDe(o.fechaAsignacion), o.problema, o.tipo, o.actividad,
      serialDe(o.fechaAtencion), o.km || null, 1, o.departamento, o.municipio, o.tecnico];
    fila.forEach((v, j) => hoja.poner(colName(j + 1) + r, v));
    if (motivo) hoja.poner('O' + r, o.motivo);
  });
  if (!motivo) for (let r = b.inicio; r <= fin; r++) hoja.poner('O' + r, null);
  const t = fin + 1, km = ordenes.reduce((s, o) => s + (o.km || 0), 0), c = ordenes.length;
  hoja.poner('I' + t, 'Cantidad');
  hoja.poner('J' + t, km, `SUM(J${b.inicio}:J${fin})`);
  hoja.poner('K' + t, c, `SUM(K${b.inicio}:K${fin})`);
  hoja.poner('J' + (t + 1), precios.km); hoja.poner('K' + (t + 1), precio);
  hoja.poner('J' + (t + 2), km * precios.km, `J${t}*J${t + 1}`);
  hoja.poner('K' + (t + 2), c * precio, `K${t}*K${t + 1}`);
  hoja.poner('J' + (t + 3), km * precios.km + c * precio, `J${t + 2}+K${t + 2}`);
  hoja.poner('O' + (t + 1), null);
  return { cantidad: t, ultima: t + 3 };
}

export async function generarActa(plantilla, { acta, periodo, ordenes, precios, kpi, fecha }) {
  const libro = await Libro.abrir(plantilla);
  if (tipoDeActa(libro) !== acta) throw new Error(`La plantilla cargada no es la de ${acta}`);
  await libro.limpiar();
  const h = hojas(libro), t = totales(ordenes, acta, precios, kpi);
  const per = textoPeriodo(periodo), titulo = `PERIODO DEL ${per}`.toUpperCase();
  const hoy = serialDe(fecha);
  const precio = acta === 'soporte' ? precios.soporte : precios.cambio;

  const cons = await tabla(h.cons, t.pagadas, precios, precio, false);
  h.cons.poner('F2', titulo); h.cons.poner('M1', null);
  const serv = await tabla(h.serv, t.noPagadas, precios, precio, true);
  h.serv.poner('A2', titulo);

  // ACTA DE RECEPCION
  const a = h.acta;
  const zon = t.pagadas.filter(o => o.km > 0);
  const cab = a.buscar('A', v => v === 'FECHA'), sub0 = a.buscar('A', v => /^SUB\s*-/.test(v), cab + 1);
  const n = Math.max(zon.length, 3);
  await a.ajustarFilas(cab + 1, sub0 - cab - 1, n);
  const ini = cab + 1, fin = ini + n - 1, sub = fin + 1;
  zon.forEach((o, i) => {
    const r = ini + i;
    [['A', serialDe(o.fechaAtencion)], ['B', Number(o.codigo) || o.codigo], ['C', o.cliente], ['D', o.municipio], ['E', 'KM'], ['F', o.km]].forEach(([c, v]) => a.poner(c + r, v));
  });
  a.poner('E6', hoy); a.poner('E7', titulo);
  const qc = `'CONSOLID. TRABAJOS'!`;
  const pctRef = `D${a.buscar('A', v => v.startsWith('PORCENTAJE'))}`;
  const s = t.servicio, z = t.zonaje;
  a.poner('F9', s.cantidad, `${qc}K${cons.cantidad}`); a.poner('H9', s.precio, `${qc}K${cons.cantidad + 1}`);
  a.poner('F10', z.cantidad, `SUM(F${ini}:F${fin})`); a.poner('H10', z.precio, `${qc}J${cons.cantidad + 1}`);
  for (const [r, l] of [[9, s], [10, z]]) {
    a.poner('G' + r, l.aPagar, `${pctRef}*F${r}`);
    a.poner('I' + r, l.penalizado, `F${r}*H${r}-G${r}*H${r}`);
    a.poner('J' + r, l.total, `F${r}*H${r}-I${r}`);
  }
  a.poner('I' + sub, s.penalizado + z.penalizado, 'I9+I10');
  a.poner('J' + sub, t.subtotal, 'J9+J10');
  a.poner('J' + (sub + 1), t.iva, `J${sub}*${precios.iva}`);
  a.poner('J' + (sub + 2), t.total, `J${sub}+J${sub + 1}`);
  const base = a.buscar('B', v => v === 'BASE');
  [kpi.base, kpi.respuesta, kpi.calidad_tecnica, kpi.calidad_servicio].forEach((v, i) => a.poner('D' + (base + i), Number(v)));
  a.poner(pctRef, t.pct, `SUM(D${base}:D${base + 3})`);

  // SoL-Pago
  const so = h.sol, q = `'ACTA DE RECEPCION'!`;
  so.poner('H5', hoy);
  const texto = String(so.valor('A10') ?? '');
  so.poner('A10', texto.replace(/periodo del [\s\S]*?, por trabajos/i, `periodo del ${per}, por trabajos`));
  so.poner('A26', s.cantidad, `${qc}K${cons.cantidad}`); so.poner('F26', s.total, `${q}J9`);
  so.poner('A30', z.cantidad, `${qc}J${cons.cantidad}`); so.poner('F30', z.total, `${q}J10`);
  so.poner('F23', 0); so.poner('F24', 0);
  so.poner('F33', t.subtotal, 'SUM(F23:F32)'); so.poner('F34', t.iva, `F33*${precios.iva}`); so.poner('F35', t.total, 'SUM(F33:F34)');

  // RESUMEN
  const r = h.res;
  for (let f = 6; f <= 20; f++) { if (r.celda('F' + f)) r.poner('F' + f, null); if (r.celda('G' + f)) r.poner('G' + f, null); }
  r.poner('A2', titulo);
  const cuenta = (lista, cod) => lista.filter(o => String(o.tipo).startsWith(cod)).length;
  const causas = acta === 'soporte' ? [['136', '136 - RECONFIGURACION EN SITIO CPE'], ['137', '137 - RESET CPE']] : [['134', '134-CAMBIO CPE NUEVO']];
  const bloqueRes = (lista, filaTotal, filaCant, ref) => {
    r.poner('B' + filaCant, lista.length, ref);
    const cabR = filaCant + 2;
    causas.forEach(([cod, nom], i) => {
      const f = cabR + 1 + i, c = cuenta(lista, cod);
      r.poner('A' + f, nom); r.poner('B' + f, c); r.poner('C' + f, lista.length ? c / lista.length : 0, `IF(B${filaTotal}=0,0,B${f}/B${filaTotal})`);
    });
    for (let f = cabR + 1 + causas.length; f < filaTotal; f++) { r.poner('A' + f, null); r.poner('B' + f, null); r.poner('C' + f, null); }
    r.poner('B' + filaTotal, lista.length, `SUM(B${cabR + 1}:B${filaTotal - 1})`);
    r.poner('C' + filaTotal, lista.length ? 1 : 0, `IF(B${filaTotal}=0,0,1)`);
  };
  const tot1 = r.buscar('A', v => v === 'TOTAL'), no = r.buscar('A', v => v.startsWith('NO PAGOS')), tot2 = r.buscar('A', v => v === 'TOTAL', tot1 + 1);
  bloqueRes(t.pagadas, tot1, 4, `${qc}K${cons.cantidad}`);
  bloqueRes(t.noPagadas, tot2, no, `SERVICIOS_NO_PAGADOS!K${serv.cantidad}`);

  const bytes = await libro.guardar({
    'SoL-Pago': '$A$3:$I$50',
    'ACTA DE RECEPCION': `$A$1:$J$${sub + 24}`,
    'CONSOLID. TRABAJOS': `$A$1:$O$${Math.max(20, cons.ultima + 7)}`,
    'RESUMEN': '$A$1:$C$32',
  });
  return { bytes, totales: t };
}

// ---------- lectura de la plantilla de entrada ----------
const fechaDe = v => typeof v === 'number' ? isoDe(v) : (() => {
  const m = String(v ?? '').trim().match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})(?:\s+(\d{1,2}):(\d\d))?/);
  if (!m) return /^\d{4}-/.test(v) ? String(v) : '';
  const p = n => String(n).padStart(2, '0');
  return `${m[3].length === 2 ? '20' + m[3] : m[3]}-${p(m[2])}-${p(m[1])}T${p(m[4] || 0)}:${m[5] || '00'}`;
})();
const txt = v => String(v ?? '').trim();
// Nombres de columna del archivo del sistema y alias aceptados
const COLS = { codigo: ['COD_DANO', 'CODIGO_DANO'], telefono: ['NUMERO_SERVICIO', 'TELEFONO_ASIGNADO'], cliente: ['SUSCRIPTOR', 'CLIENTE'], fechaAsignacion: ['FECHA_REGISTRO', 'FECHA_ASIGNACION'],
  tipo: ['DESC_TIPO_DANO_FINAL'], fechaAtencion: ['FECHA_ATENCION'], municipio: ['DESC_UBICACION_GEOGRAFICA', 'MUNICIPIO'], problema: ['PROBLEMA_REPORTADO'], actividad: ['ACTIVIDAD_REALIZADA'], tecnico: ['TECNICO', 'TECNICO_ASIGNADO'] };
const OBLIGATORIAS = ['codigo', 'telefono', 'tipo', 'fechaAtencion', 'municipio'];

function columnas(hoja) {
  const col = {};
  for (let i = 1; i <= 40; i++) { const n = norm(hoja.valor(colName(i) + '1')); for (const [k, v] of Object.entries(COLS)) if (v.includes(n) && !col[k]) col[k] = colName(i); }
  return col;
}

export async function leerEntrada(datos) {
  const libro = await Libro.abrir(datos);
  const o = libro.hoja('ORDENES') || libro.hojas.find(h => !h.oculta && h.nombre !== 'AYUDA' && columnas(h).telefono);
  if (!o) throw new Error('No encontré la columna NUMERO_SERVICIO en ninguna hoja');
  const col = columnas(o);
  const faltan = OBLIGATORIAS.filter(k => !col[k]).map(k => COLS[k][0]);
  if (faltan.length) throw new Error('Faltan columnas: ' + faltan.join(', '));
  const ordenes = [], avisos = [], codigos = new Set();
  for (const fila of o.filas()) {
    const r = +fila.getAttribute('r');
    if (r < 2) continue;
    const x = {};
    for (const k of Object.keys(COLS)) x[k] = col[k] ? o.valor(col[k] + r) : '';
    if (!txt(x.codigo) && !txt(x.telefono)) continue;
    for (const k of Object.keys(COLS)) if (!k.startsWith('fecha')) x[k] = txt(x[k]);
    x.telefono = x.telefono.replace(/[\s-]/g, '');
    x.problema ||= 'SIN CONEXIÓN';
    x.departamento = '';
    x.fechaAsignacion = fechaDe(x.fechaAsignacion); x.fechaAtencion = fechaDe(x.fechaAtencion);
    if (!actaDe(x.tipo)) { avisos.push(`Fila ${r}: tipo de daño "${x.tipo}" no es 134, 136 ni 137. No se incluye.`); continue; }
    if (!x.codigo || !x.telefono || !x.fechaAtencion) { avisos.push(`Fila ${r}: falta código, teléfono o fecha de atención. No se incluye.`); continue; }
    if (codigos.has(x.codigo)) { avisos.push(`Fila ${r}: la orden ${x.codigo} está repetida. No se incluye dos veces.`); continue; }
    codigos.add(x.codigo);
    ordenes.push(x);
  }
  const ajustes = {}, aj = libro.hoja('AJUSTES');
  if (aj) for (let r = 2; r <= 30; r++) ajustes[norm(aj.valor('A' + r))] = aj.valor('B' + r);
  const num = k => ajustes[k] === null || ajustes[k] === undefined || ajustes[k] === '' ? null : Number(ajustes[k]);
  const periodo = { anio: num('ANO'), mes: num('MES (1-12)'), periodo: num('PERIODO (1, 2 O 3)') };
  const precios = { soporte: num('PRECIO SOPORTE TECNICO (C$)'), cambio: num('PRECIO CAMBIO DE EQUIPO (C$)'), km: num('PRECIO POR KM DE ZONAJE (C$)'), iva: num('IVA') };
  const k = [num('KPI BASE'), num('KPI TIEMPO DE RESPUESTA'), num('KPI CALIDAD TECNICA'), num('KPI CALIDAD DE SERVICIO')];
  const kpi = k[0] === null ? null : { base: k[0], respuesta: k[1] || 0, calidad_tecnica: k[2] || 0, calidad_servicio: k[3] || 0 };
  return { periodo, precios, kpi, ordenes, avisos, conAjustes: !!aj };
}

// ---------- lectura de un acta ya hecha (para importar) ----------
export async function leerActa(datos) {
  const libro = await Libro.abrir(datos);
  const acta = tipoDeActa(libro), h = hojas(libro);
  const m = norm(h.cons.valor('F2')).match(/(\d{1,2})\s+AL\s+\d{1,2}\s+(?:DE\s+)?([A-Z]+)\s+(?:DE\s+)?(\d{4})/);
  if (!m || !MESES.includes(m[2])) throw new Error('No pude leer el período en CONSOLID. TRABAJOS (celda F2)');
  const periodo = { anio: +m[3], mes: MESES.indexOf(m[2]) + 1, periodo: +m[1] >= 21 ? 3 : +m[1] >= 11 ? 2 : 1 };
  const leer = (hoja, pagada) => {
    const b = bloque(hoja), res = [];
    for (let r = b.inicio; r < b.inicio + b.viejas; r++) {
      const v = c => hoja.valor(c + r);
      if (!txt(v('B')) || !txt(v('C'))) continue;
      res.push({ codigo: txt(v('B')), telefono: txt(v('C')), cliente: txt(v('D')).replace(/\s+/g, ' '), fechaAsignacion: fechaDe(v('E')), problema: txt(v('F')), tipo: txt(v('G')), actividad: txt(v('H')),
        fechaAtencion: fechaDe(v('I')), km: Number(v('J')) || 0, departamento: txt(v('L')), municipio: txt(v('M')), tecnico: txt(v('N')), pagada, motivo: pagada ? '' : txt(v('O')) });
    }
    return res;
  };
  const cu = h.cons.buscar('I', v => v === 'COSTO UNITARIO');
  const base = h.acta.buscar('B', v => v === 'BASE');
  const kv = base ? [0, 1, 2, 3].map(i => Number(h.acta.valor('D' + (base + i))) || 0) : null;
  return {
    acta, periodo, ordenes: leer(h.cons, true), noPagadas: leer(h.serv, false),
    precioServicio: round2(Number(h.cons.valor('K' + cu)) || 0), precioKm: round2(Number(h.cons.valor('J' + cu)) || 0),
    kpi: kv && kv[0] ? { anio: periodo.anio, mes: periodo.mes, base: kv[0], respuesta: kv[1], calidad_tecnica: kv[2], calidad_servicio: kv[3] } : null,
  };
}

// ---------- archivo de reincidencias ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export async function excelReincidencias(historial, hasta) {
  const clave = p => p.anio * 36 + (p.mes - 1) * 3 + p.periodo;
  const grupos = new Map();
  for (const h of historial) if (!hasta || clave(h) <= clave(hasta)) grupos.set(clave(h), [...(grupos.get(clave(h)) || []), h]);
  const orden = [...grupos.keys()].sort((a, b) => b - a);
  const filas = [];
  const set = (r, c, v, s = 0) => { (filas[r] ||= []).push(`<c r="${colName(c)}${r}" t="inlineStr" s="${s}"><is><t>${esc(v)}</t></is></c>`); };
  orden.forEach((k, i) => {
    const l = grupos.get(k), col = i * 3 + 2, p = l[0];
    const [a, b] = textoPeriodo(p).split(' al ');
    set(1, col, `${a}-${b.replace(' de ', ' ')}`, 1); set(2, col, 'TELEFONO ASIGNADO', 1); set(2, col + 1, 'CLIENTE', 1);
    l.forEach((h, j) => { set(3 + j, col, h.telefono); set(3 + j, col + 1, h.cliente || ''); });
  });
  const cols = orden.map((_, i) => { const c = i * 3 + 2; return `<col min="${c}" max="${c}" width="22" customWidth="1"/><col min="${c + 1}" max="${c + 1}" width="42" customWidth="1"/>`; }).join('');
  const sheet = `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${cols ? `<cols>${cols}</cols>` : ''}<sheetData>${filas.map((c, r) => c ? `<row r="${r}">${c.join('')}</row>` : '').join('')}</sheetData></worksheet>`;
  const zip = new JSZip();
  const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  zip.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/></Relationships>`);
  zip.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets><sheet name="REINCIDENCIAS" sheetId="1" r:id="rId1"/></sheets></workbook>`);
  zip.file('xl/styles.xml', '<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf fontId="0"/><xf fontId="1" applyFont="1"/></cellXfs></styleSheet>');
  zip.file('xl/worksheets/sheet1.xml', sheet);
  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}
