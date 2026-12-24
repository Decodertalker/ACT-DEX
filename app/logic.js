// Reglas de negocio de las actas LGB (sin dependencias de navegador).
export const MESES = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];

// [departamento, municipio, distancia desde la cabecera] - tabla MTI Zona Norte
export const ZONAJE = [
  ...Object.entries({OCOTAL:0,'CIUDAD ANTIGUA':28,DIPILTO:13,'EL JICARO':56,JALAPA:68,MACUELIZO:19,MOZONTE:9,MURRA:75,QUILALI:78,'SAN FERNANDO':25,'SANTA MARIA':50,WIWILI:116}).map(([m,d])=>['NUEVA SEGOVIA',m,d]),
  ...Object.entries({SOMOTO:0,'LAS SABANAS':21,PALACAGUINA:23,'SAN JOSE DE CUSMAPA':33,'SAN JUAN DE RIO COCO':68,'SAN LUCAS':9,TELPANECA:43,TOTOGALPA:20,YALAGUINA:12}).map(([m,d])=>['MADRIZ',m,d]),
  ...Object.entries({ESTELI:0,CONDEGA:37,'LA TRINIDAD':24,'PUEBLO NUEVO':59,'SAN JUAN DE LIMAY':47,'SAN NICOLAS':26}).map(([m,d])=>['ESTELI',m,d]),
];

export const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
export const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function buscarMunicipio(nombre) {
  let n = norm(nombre);
  if (n === 'LIMAY') n = 'SAN JUAN DE LIMAY';
  if (n === 'JICARO') n = 'EL JICARO';
  if (n === 'MOSONTE') n = 'MOZONTE';
  const f = ZONAJE.find(z => z[1] === n);
  return f ? { departamento: f[0], municipio: f[1], km: Math.max(f[2] - 30, 0) } : null;
}

export const periodoKey = p => p.anio * 36 + (p.mes - 1) * 3 + (p.periodo - 1);
export const deKey = k => ({ anio: Math.floor(k / 36), mes: Math.floor((k % 36) / 3) + 1, periodo: (k % 3) + 1 });
export const anteriores = (p, n = 3) => Array.from({ length: n }, (_, i) => deKey(periodoKey(p) - i - 1));
export function rango(p) {
  const ult = new Date(Date.UTC(p.anio, p.mes, 0)).getUTCDate();
  return p.periodo === 1 ? ['01', '10'] : p.periodo === 2 ? ['11', '20'] : ['21', String(ult)];
}
export const textoPeriodo = p => { const [a, b] = rango(p); return `${a} al ${b} de ${MESES[p.mes - 1]} ${p.anio}`; };
export const nombreActa = (p, acta) => acta === 'soporte'
  ? `ACTA LGB Norte del ${textoPeriodo(p)}.xlsx`
  : `ACTA LGB Norte del ${textoPeriodo(p)} CAMBIO EQUIPO.xlsx`;

export function actaDe(tipoDano) {
  const c = String(tipoDano ?? '').trim().match(/^(\d{3})/)?.[1];
  return c === '134' ? 'cambio' : c === '136' || c === '137' ? 'soporte' : null;
}

const dia = f => String(f ?? '').slice(0, 10);

/** Marca reincidencias. decisiones.dup[telefono] = [codigos que NO se pagan] */
export function marcarReincidencias(ordenes, historial, periodo, decisiones = {}) {
  const previos = anteriores(periodo);
  const claves = new Map(previos.map(p => [periodoKey(p), p]));
  const vistos = new Map();
  for (const h of historial) {
    const k = periodoKey(h);
    if (claves.has(k) && (!vistos.has(h.telefono) || vistos.get(h.telefono) < k)) vistos.set(h.telefono, k);
  }
  const porTel = new Map();
  for (const o of ordenes) {
    o.pagada = true; o.motivo = '';
    if (vistos.has(o.telefono)) { o.pagada = false; o.motivo = 'REINCIDENCIA: atendido en el periodo ' + textoPeriodo(deKey(vistos.get(o.telefono))); }
    else porTel.set(o.telefono, [...(porTel.get(o.telefono) || []), o]);
  }
  const preguntas = [];
  for (const [tel, lista] of porTel) {
    if (lista.length < 2) continue;
    const d = decisiones[tel];
    preguntas.push({ tipo: 'dup', clave: tel, telefono: tel, ordenes: lista, respuesta: d });
    if (!d) continue;
    for (const o of lista) if (d.includes(o.codigo)) { o.pagada = false; o.motivo = 'REINCIDENCIA: mismo telefono en este periodo'; }
  }
  const conDatos = new Set(historial.map(periodoKey));
  return { preguntas, sinHistorial: previos.filter(p => !conDatos.has(periodoKey(p))) };
}

/** Un zonaje por dia y municipio (entre ambas actas). Pregunta acta y ruta cuando hace falta. */
export function calcularZonaje(ordenes, decisiones = { acta: {}, ruta: {} }) {
  const avisos = [], preguntas = [], grupos = new Map();
  for (const o of ordenes) {
    o.km = 0;
    const m = buscarMunicipio(o.municipio);
    if (!m) { avisos.push(`Municipio no encontrado en la tabla de zonaje: "${o.municipio}" (orden ${o.codigo})`); continue; }
    o.departamento = m.departamento;
    if (!o.pagada || !m.km) continue;
    const k = `${dia(o.fechaAtencion)}|${m.municipio}`;
    if (!grupos.has(k)) grupos.set(k, { fecha: dia(o.fechaAtencion), ...m, ordenes: [] });
    grupos.get(k).ordenes.push(o);
  }
  const porDep = new Map();
  for (const g of grupos.values()) {
    const k = `${g.fecha}|${g.departamento}`;
    porDep.set(k, [...(porDep.get(k) || []), g]);
  }
  for (const [k, lista] of porDep) {
    let pagar = lista;
    if (lista.length > 1) {
      lista.sort((a, b) => b.km - a.km);
      const clave = `${k}|${lista.map(g => g.municipio).sort().join('+')}`;
      const d = decisiones.ruta[clave];
      preguntas.push({ tipo: 'ruta', clave, fecha: lista[0].fecha, grupos: lista, respuesta: d });
      if (d === 'misma') pagar = [lista[0]];
    }
    for (const g of pagar) {
      const actas = [...new Set(g.ordenes.map(o => actaDe(o.tipo)))];
      let acta = actas[0];
      const clave = `${g.fecha}|${g.municipio}`;
      if (actas.length > 1) {
        acta = decisiones.acta[clave];
        preguntas.push({ tipo: 'acta', clave, fecha: g.fecha, grupos: [g], respuesta: acta });
        if (!acta) continue;
      }
      const elegida = g.ordenes.find(o => actaDe(o.tipo) === acta);
      if (elegida) elegida.km = g.km;
    }
  }
  return { preguntas, avisos: [...new Set(avisos)] };
}

export function kpiPara(kpis, periodo) {
  const n = periodo.anio * 12 + periodo.mes;
  const previos = kpis.filter(k => k.anio * 12 + k.mes <= n).sort((a, b) => (b.anio * 12 + b.mes) - (a.anio * 12 + a.mes));
  const k = previos[0];
  if (!k) return { base: 1, respuesta: 0, calidad_tecnica: 0, calidad_servicio: 0, provisional: true, origen: 'sin KPI registrado (100 %)' };
  const provisional = k.anio * 12 + k.mes !== n;
  return { ...k, provisional, origen: `${MESES[k.mes - 1]} ${k.anio}` };
}
export const pctKpi = k => Math.round((+k.base + +k.respuesta + +k.calidad_tecnica + +k.calidad_servicio) * 1e6) / 1e6;

export function totales(ordenes, acta, precios, kpi) {
  const del = ordenes.filter(o => actaDe(o.tipo) === acta);
  const pagadas = del.filter(o => o.pagada), noPagadas = del.filter(o => !o.pagada);
  const pct = pctKpi(kpi);
  const precio = acta === 'soporte' ? precios.soporte : precios.cambio;
  const cant = pagadas.length, km = pagadas.reduce((s, o) => s + (o.km || 0), 0);
  const linea = (f, h) => { const g = f * pct, i = f * h - g * h; return { cantidad: f, aPagar: g, precio: h, penalizado: i, total: f * h - i }; };
  const servicio = linea(cant, precio), zonaje = linea(km, precios.km);
  const subtotal = servicio.total + zonaje.total, iva = subtotal * precios.iva;
  return { pagadas, noPagadas, pct, servicio, zonaje, subtotal, iva, total: subtotal + iva };
}
