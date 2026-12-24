// Cache local (IndexedDB), cola de cambios sin internet y sincronizacion con Supabase.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { periodoKey } from './logic.js';

export const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let idb;
function abrir() {
  return idb ||= new Promise((ok, no) => {
    const r = indexedDB.open('actas-lgb-v2', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
}
async function op(modo, fn) {
  const db = await abrir();
  return new Promise((ok, no) => {
    const t = db.transaction('kv', modo), r = fn(t.objectStore('kv'));
    t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error);
  });
}
export const leer = k => op('readonly', s => s.get(k));
export const escribir = (k, v) => op('readwrite', s => s.put(v, k));
export const vaciar = () => op('readwrite', s => s.clear());

const vacio = () => ({ periodos: {}, historial: [], kpis: [], rutas: {} });
export let D = vacio();
export const reiniciar = () => { D = vacio(); };
export async function cargarLocal() { D = (await leer('datos')) || vacio(); }
const guardarLocal = () => escribir('datos', D);
export const pendientes = async () => ((await leer('cola')) || []).length;

const clavePer = p => ({ anio: p.anio, mes: p.mes, periodo: p.periodo });
export const periodoLocal = p => D.periodos[periodoKey(p)] ||= { ...clavePer(p), ordenes: [], comentarios: [], archivos: [], precios: null };

// ---- aplicar un cambio en la cache ----
function aplicar(c) {
  if (c.tipo === 'kpi') { D.kpis = D.kpis.filter(k => !(k.anio === c.kpi.anio && k.mes === c.kpi.mes)).concat(c.kpi); return; }
  if (c.tipo === 'ruta') { D.rutas[c.departamento + '|' + c.municipios.join('+')] = c.misma; return; }
  if (c.tipo === 'plantilla') return;
  const per = periodoLocal(c.periodo);
  if (c.tipo === 'comentario') { if (!per.comentarios.some(x => x.creado_en === c.creado_en)) per.comentarios.push({ texto: c.texto, creado_en: c.creado_en }); return; }
  // tipo 'periodo'
  per.precios = c.precios;
  per.ordenes = per.ordenes.filter(o => !c.actas.includes(o.acta)).concat(c.ordenes);
  for (const a of c.archivos) per.archivos = per.archivos.filter(x => x.ruta !== a.ruta).concat(a);
  const k = periodoKey(c.periodo);
  if (c.reemplazarHistorial) D.historial = D.historial.filter(h => periodoKey(h) !== k);
  const ya = new Set(D.historial.filter(h => periodoKey(h) === k).map(h => h.telefono));
  for (const h of c.historial) if (!ya.has(h.telefono)) { ya.add(h.telefono); D.historial.push({ ...clavePer(c.periodo), ...h }); }
}

export async function registrar(cambio) {
  aplicar(cambio);
  await guardarLocal();
  await escribir('cola', ((await leer('cola')) || []).concat(cambio));
}

// ---- enviar un cambio al servidor ----
const ok = r => { if (r.error) throw new Error(r.error.message); return r.data; };
async function idPeriodo(p, precios) {
  const q = () => sb.from('periodos').select('id').match(clavePer(p)).maybeSingle();
  const hay = ok(await q());
  const fila = precios && { ...clavePer(p), precio_soporte: precios.soporte, precio_cambio: precios.cambio, precio_km: precios.km, iva: precios.iva, generado_en: new Date().toISOString() };
  if (hay) { if (fila) ok(await sb.from('periodos').update(fila).eq('id', hay.id)); return hay.id; }
  return ok(await sb.from('periodos').insert(fila || { ...clavePer(p), precio_soporte: 0, precio_cambio: 0, precio_km: 0 }).select('id').single()).id;
}
async function subirArchivo(ruta) {
  const datos = await leer('archivo:' + ruta);
  if (datos) ok(await sb.storage.from('actas').upload(ruta, new Blob([datos]), { upsert: true, contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
}
async function enviar(c) {
  if (c.tipo === 'plantilla') return subirArchivo(c.ruta);
  if (c.tipo === 'kpi') return ok(await sb.from('kpi_mensual').upsert(c.kpi, { onConflict: 'anio,mes' }));
  if (c.tipo === 'ruta') return ok(await sb.from('rutas').upsert({ departamento: c.departamento, municipios: c.municipios, misma_ruta: c.misma }, { onConflict: 'departamento,municipios' }));
  if (c.tipo === 'comentario') {
    const id = await idPeriodo(c.periodo);
    if (!ok(await sb.from('comentarios').select('id').match({ periodo_id: id, creado_en: c.creado_en })).length)
      ok(await sb.from('comentarios').insert({ periodo_id: id, texto: c.texto, creado_en: c.creado_en }));
    return;
  }
  const id = await idPeriodo(c.periodo, c.precios);
  ok(await sb.from('ordenes').delete().eq('periodo_id', id).in('acta', c.actas));
  if (c.ordenes.length) ok(await sb.from('ordenes').upsert(c.ordenes.map(o => ({ ...o, periodo_id: id })), { onConflict: 'periodo_id,codigo_dano' }));
  if (c.reemplazarHistorial) ok(await sb.from('reincidencias').delete().match(clavePer(c.periodo)));
  if (c.historial.length) ok(await sb.from('reincidencias').upsert(c.historial.map(h => ({ ...clavePer(c.periodo), ...h })), { onConflict: 'anio,mes,periodo,telefono', ignoreDuplicates: true }));
  for (const a of c.archivos) {
    await subirArchivo(a.ruta);
    ok(await sb.from('archivos').upsert({ ...a, periodo_id: id }, { onConflict: 'ruta' }));
  }
}

async function todo(tabla, orden) {
  const filas = [];
  for (let i = 0; ; i += 1000) {
    let q = sb.from(tabla).select('*');
    for (const o of orden) q = q.order(o);
    const parte = ok(await q.range(i, i + 999));
    filas.push(...parte);
    if (parte.length < 1000) return filas;
  }
}

let enCurso;
export function sincronizar() {
  return enCurso ||= (async () => {
    let cola = (await leer('cola')) || [];
    while (cola.length) {
      await enviar(cola[0]);
      cola = ((await leer('cola')) || []).slice(1);
      await escribir('cola', cola);
    }
    const [periodos, ordenes, comentarios, archivos, historial, kpis, rutas] = await Promise.all([
      todo('periodos', ['id']), todo('ordenes', ['id']), todo('comentarios', ['id']), todo('archivos', ['id']),
      todo('reincidencias', ['id']), todo('kpi_mensual', ['anio', 'mes']), todo('rutas', ['id'])]);
    const nuevo = vacio(), porId = {};
    for (const p of periodos) porId[p.id] = nuevo.periodos[periodoKey(p)] = { ...clavePer(p), ordenes: [], comentarios: [], archivos: [],
      precios: +p.precio_km ? { soporte: +p.precio_soporte, cambio: +p.precio_cambio, km: +p.precio_km, iva: +p.iva } : null };
    for (const { id, periodo_id, ...o } of ordenes) porId[periodo_id]?.ordenes.push({ ...o, km: +o.km });
    for (const c of comentarios) porId[c.periodo_id]?.comentarios.push({ texto: c.texto, creado_en: new Date(c.creado_en).toISOString() });
    for (const a of archivos) porId[a.periodo_id]?.archivos.push({ tipo: a.tipo, nombre: a.nombre, ruta: a.ruta, kpi_provisional: a.kpi_provisional });
    nuevo.historial = historial.map(({ anio, mes, periodo, telefono, cliente }) => ({ anio, mes, periodo, telefono, cliente }));
    nuevo.kpis = kpis.map(k => ({ anio: k.anio, mes: k.mes, base: +k.base, respuesta: +k.respuesta, calidad_tecnica: +k.calidad_tecnica, calidad_servicio: +k.calidad_servicio }));
    for (const r of rutas) nuevo.rutas[r.departamento + '|' + r.municipios.join('+')] = r.misma_ruta;
    D = nuevo;
    for (const c of (await leer('cola')) || []) if (c.tipo !== 'plantilla') aplicar(c);
    await guardarLocal();
    for (const t of ['soporte', 'cambio']) {
      const r = await sb.storage.from('actas').download(`plantillas/${t}.xlsx`);
      if (r.data) await escribir(`archivo:plantillas/${t}.xlsx`, new Uint8Array(await r.data.arrayBuffer()));
    }
  })().finally(() => { enCurso = null; });
}

export async function archivo(ruta) {
  if (navigator.onLine) {
    const r = await sb.storage.from('actas').download(ruta);
    if (r.data && !((await leer('cola')) || []).length) { const b = new Uint8Array(await r.data.arrayBuffer()); await escribir('archivo:' + ruta, b); return b; }
  }
  return leer('archivo:' + ruta);
}
