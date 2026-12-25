import * as R from './logic.js';
import * as A from './actas.js';
import * as db from './datos.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C$ = n => 'C$ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = s => s ? `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)} ${s.slice(11, 16)}` : '';
const hoy = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const nombres = { soporte: 'Soporte técnico', cambio: 'Cambio de equipo' };
let toastT;
const toast = (m, t = 4000) => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, t); };
const seguro = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(e); toast('Error: ' + e.message, 9000); } };

function bajar(bytes, nombre) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bytes])); a.download = nombre; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

// ---------- sesion y sincronizacion ----------
async function estado(msg) {
  const n = await db.pendientes();
  $('#estado').textContent = msg || (navigator.onLine ? '' : 'Sin internet') + (n ? ` · ${n} cambio(s) por subir` : '');
}
async function sync(avisar) {
  if (!navigator.onLine) { await estado(); if (avisar) toast('Sin internet: se subirá al reconectar'); return; }
  const { data } = await db.sb.auth.getSession();
  if (!data.session) { await estado(); if (avisar) toast('Vuelve a entrar para sincronizar'); return; }
  try {
    await estado('Sincronizando…'); await db.sincronizar(); await estado(); refrescar();
    if (avisar) toast('Datos sincronizados');
  } catch (e) { await estado('No se pudo sincronizar'); toast('Sincronización: ' + e.message, 9000); }
}
async function guardar(...cambios) { for (const c of cambios) await db.registrar(c); refrescar(); await estado(); sync(); }

async function entrar() {
  $('#login').hidden = true; $('#app').hidden = false; $('#salir').hidden = false;
  await db.cargarLocal(); refrescar(); await sync();
}
async function inicio() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  const { data } = await db.sb.auth.getSession();
  if (data.session || (!navigator.onLine && localStorage.getItem('usuario'))) return entrar();
  $('#login').hidden = false;
}
$('#verClave').onchange = e => $('#clave').type = e.target.checked ? 'text' : 'password';
$('#formLogin').onsubmit = seguro(async e => {
  e.preventDefault();
  $('#errorLogin').textContent = '';
  const u = $('#correo').value.trim().toLowerCase(), email = u.includes('@') ? u : u + '@actas.local';
  const { error } = await db.sb.auth.signInWithPassword({ email, password: $('#clave').value });
  if (error) return void ($('#errorLogin').textContent = 'No se pudo entrar: ' + error.message);
  const p = await db.sb.from('usuarios_permitidos').select('email');
  if (p.error || !p.data.length) { await db.sb.auth.signOut(); return void ($('#errorLogin').textContent = p.error ? p.error.message : 'Este usuario no está autorizado.'); }
  if (localStorage.getItem('usuario') && localStorage.getItem('usuario') !== email) await db.vaciar();
  localStorage.setItem('usuario', email);
  $('#clave').value = '';
  await entrar();
});
$('#salir').onclick = seguro(async () => {
  const n = await db.pendientes();
  if (!confirm(n ? `Tienes ${n} cambio(s) sin subir que se perderán. ¿Salir?` : 'Se borrarán los datos guardados en este equipo. ¿Salir?')) return;
  await db.sb.auth.signOut({ scope: 'local' }); await db.vaciar(); db.reiniciar(); localStorage.removeItem('usuario'); location.reload();
});
addEventListener('online', () => sync());
addEventListener('offline', () => estado());

$$('nav button').forEach(b => b.onclick = () => {
  $$('nav button').forEach(x => x.classList.toggle('activo', x === b));
  $$('[data-s]').forEach(s => s.hidden = s.dataset.s !== b.dataset.v);
});

// ---------- KPI ----------
const mesesSinKpi = () => [...new Set(Object.values(db.D.periodos).map(p => p.anio * 12 + p.mes - 1))]
  .filter(n => !db.D.kpis.some(k => k.anio * 12 + k.mes - 1 === n)).sort((a, b) => a - b)
  .map(n => `${R.MESES[n % 12]} ${Math.floor(n / 12)}`);
function pintarKpi() {
  const f = mesesSinKpi(), a = $('#avisoKpi');
  a.hidden = !f.length;
  a.textContent = f.length ? `Falta el KPI de: ${f.join(', ')}. Las actas de esos meses son provisionales.` : '';
  $('#listaKpi').innerHTML = db.D.kpis.length ? `<div class="caja tabla"><table><tr><th>Mes</th><th class="n">Base</th><th class="n">Respuesta</th><th class="n">Técnica</th><th class="n">Servicio</th><th class="n">A pagar</th></tr>${
    [...db.D.kpis].sort((a, b) => b.anio - a.anio || b.mes - a.mes).map(k => `<tr><td>${R.MESES[k.mes - 1]} ${k.anio}</td>${['base', 'respuesta', 'calidad_tecnica', 'calidad_servicio'].map(c => `<td class="n">${+(k[c] * 100).toFixed(2)}%</td>`).join('')}<td class="n">${+(R.pctKpi(k) * 100).toFixed(2)}%</td></tr>`).join('')}</table></div>` : '';
}
$('#formKpi').onsubmit = seguro(async e => {
  e.preventDefault();
  const [anio, mes] = $('#kMes').value.split('-').map(Number);
  const [base, respuesta, calidad_tecnica, calidad_servicio] = [0, 1, 2, 3].map(i => +(Number($('#k' + i).value) / 100).toFixed(6));
  await guardar({ tipo: 'kpi', kpi: { anio, mes, base, respuesta, calidad_tecnica, calidad_servicio } });
  e.target.reset(); toast('KPI guardado. Abre el período en Historial y pulsa «Regenerar actas».', 8000);
});

// ---------- generar ----------
let G = null;
$('#entrada').onchange = seguro(async e => {
  const f = e.target.files[0];
  if (!f) return;
  G = null; $('#resultado').innerHTML = '';
  const x = await A.leerEntrada(await f.arrayBuffer());
  // lo que no venga en AJUSTES se propone y se puede cambiar antes de generar
  const primera = x.ordenes.map(o => o.fechaAtencion).sort()[0] || hoy();
  const periodo = { anio: x.periodo.anio || +primera.slice(0, 4), mes: x.periodo.mes || +primera.slice(5, 7), periodo: x.periodo.periodo || Math.min(3, Math.ceil(+primera.slice(8, 10) / 10)) };
  const ult = Object.entries(db.D.periodos).filter(([, p]) => p.precios).sort((a, b) => b[0] - a[0])[0]?.[1].precios || { soporte: 437.09, cambio: 437.09, km: 12.49, iva: 0.15 };
  const precios = Object.fromEntries(Object.entries(x.precios).map(([k, v]) => [k, v ?? ult[k]]));
  G = { ...x, periodo, precios, kpiExcel: x.kpi, decisiones: { dup: {}, acta: {}, ruta: {} }, comentario: '' };
  calcular();
});

function calcular() {
  const hist = db.D.historial;
  const re = R.marcarReincidencias(G.ordenes, hist, G.periodo, G.decisiones.dup);
  let z = R.calcularZonaje(G.ordenes, G.decisiones);
  // respuestas de ruta usadas antes: se marcan solas y se pueden cambiar
  let cambio = false;
  for (const p of z.preguntas) if (p.tipo === 'ruta' && !p.respuesta) {
    const m = db.D.rutas[p.grupos[0].departamento + '|' + p.grupos.map(g => g.municipio).sort().join('+')];
    if (m !== undefined) { G.decisiones.ruta[p.clave] = m ? 'misma' : 'distinta'; cambio = true; }
  }
  if (cambio) z = R.calcularZonaje(G.ordenes, G.decisiones);
  G.preguntas = [...re.preguntas, ...z.preguntas];
  G.avisosCalculo = [...z.avisos];
  if (re.sinHistorial.length) G.avisosCalculo.push('No hay historial de: ' + re.sinHistorial.map(R.textoPeriodo).join('; ') + '. La validación de reincidencias está incompleta (impórtalo en «Importar»).');
  G.kpi = G.kpiExcel && { ...G.kpiExcel, anio: G.periodo.anio, mes: G.periodo.mes };
  G.kpiUsado = G.kpi ? { ...G.kpi, provisional: false, origen: 'Excel del período' } : R.kpiPara(db.D.kpis, G.periodo);
  if (G.kpiUsado.provisional) G.avisosCalculo.push(`KPI del mes sin publicar: se usa como referencia ${G.kpiUsado.origen}. Actas provisionales.`);
  pintarResultado();
}

const filaOrden = o => `<tr class="${o.pagada ? '' : 'nopago'}"><td>${h(o.codigo)}</td><td>${h(o.telefono)}</td><td>${h(o.cliente)}</td><td>${h(o.municipio)}</td><td>${fecha(o.fechaAtencion)}</td><td>${h(o.tecnico)}</td><td class="n">${o.km || ''}</td><td>${h(o.motivo)}</td></tr>`;
const cabOrden = '<tr><th>Orden</th><th>Teléfono</th><th>Cliente</th><th>Municipio</th><th>Atención</th><th>Técnico</th><th class="n">Km</th><th>Observación</th></tr>';

function pintarPregunta(p, i) {
  const radio = (v, txt) => `<label><input type="radio" name="p${i}" data-i="${i}" value="${v}" ${p.respuesta === v ? 'checked' : ''}>${txt}</label>`;
  if (p.tipo === 'dup') {
    const campos = [['Orden', 'codigo'], ['Teléfono', 'telefono'], ['Cliente', 'cliente'], ['Daño', 'tipo'], ['Problema', 'problema'], ['Actividad', 'actividad'], ['Asignación', 'fechaAsignacion'], ['Atención', 'fechaAtencion'], ['Departamento', 'departamento'], ['Municipio', 'municipio'], ['Técnico', 'tecnico']];
    return `<div class="caja"><h3>Teléfono ${h(p.telefono)} repetido en este período</h3><div class="tabla"><table>${campos.map(([n, k]) => `<tr><th>${n}</th>${p.ordenes.map(o => `<td style="white-space:normal">${k.startsWith('fecha') ? fecha(o[k]) : h(o[k])}</td>`).join('')}</tr>`).join('')}
      <tr><th>No pagar</th>${p.ordenes.map(o => `<td><input type="checkbox" data-dup="${i}" value="${h(o.codigo)}" ${p.respuesta?.includes(o.codigo) ? 'checked' : ''}></td>`).join('')}</tr></table></div>
      <button data-confirmar="${i}">Confirmar (las marcadas no se pagan)</button> ${p.respuesta ? '✔ confirmado' : ''}</div>`;
  }
  const detalle = `<div class="tabla"><table>${cabOrden}${p.grupos.flatMap(g => g.ordenes).map(filaOrden).join('')}</table></div>`;
  if (p.tipo === 'ruta') return `<div class="caja"><h3>${fecha(p.fecha).slice(0, 10)}: ${p.grupos.map(g => `${h(g.municipio)} (${g.km} km)`).join(' y ')}</h3>${detalle}
    ${radio('misma', `Misma ruta: pagar solo ${p.grupos[0].km} km`)}${radio('distinta', 'Rutas distintas: pagar cada una')}</div>`;
  return `<div class="caja"><h3>${fecha(p.fecha).slice(0, 10)} · ${h(p.grupos[0].municipio)}: ¿en qué acta se cobra el zonaje de ${p.grupos[0].km} km?</h3>${detalle}
    ${radio('soporte', 'Soporte técnico')}${radio('cambio', 'Cambio de equipo')}</div>`;
}

function vistaActa(acta) {
  const t = R.totales(G.ordenes, acta, G.precios, G.kpiUsado);
  const linea = (n, l) => `<tr><td>${n}</td><td class="n">${l.cantidad}</td><td class="n">${C$(l.precio)}</td><td class="n">${C$(l.penalizado)}</td><td class="n">${C$(l.total)}</td></tr>`;
  return `<div class="caja"><h2>Acta de ${nombres[acta].toLowerCase()}</h2><small>${h(R.nombreActa(G.periodo, acta))}</small>
  <div class="tabla"><table><tr><th>Descripción</th><th class="n">Cantidad</th><th class="n">Precio</th><th class="n">Penalizado KPI</th><th class="n">Total</th></tr>
  ${linea(nombres[acta], t.servicio)}${linea('Zonaje (km)', t.zonaje)}
  <tr><th colspan="4">Sub-total</th><td class="n">${C$(t.subtotal)}</td></tr><tr><th colspan="4">IVA</th><td class="n">${C$(t.iva)}</td></tr><tr><th colspan="4">TOTAL (KPI ${+(t.pct * 100).toFixed(2)}%)</th><td class="n"><b>${C$(t.total)}</b></td></tr></table></div>
  <h3>Consolidado (${t.pagadas.length})</h3><div class="tabla"><table>${cabOrden}${t.pagadas.map(filaOrden).join('') || '<tr><td colspan="8">Sin órdenes</td></tr>'}</table></div>
  <h3>Servicios no pagados (${t.noPagadas.length})</h3><div class="tabla"><table>${cabOrden}${t.noPagadas.map(filaOrden).join('') || '<tr><td colspan="8">Ninguno</td></tr>'}</table></div></div>`;
}

function pintarResultado() {
  const faltan = G.preguntas.filter(p => !p.respuesta).length;
  const avisos = [...G.avisos, ...G.avisosCalculo];
  $('#resultado').innerHTML = `<div class="caja"><h2>${h(R.textoPeriodo(G.periodo))}</h2>${G.ordenes.length} órdenes leídas
    <label>Mes <input type="month" id="gMes" value="${G.periodo.anio}-${String(G.periodo.mes).padStart(2, '0')}"></label>
    <label>Período <select id="gPer">${['Del 1 al 10', 'Del 11 al 20', 'Del 21 a fin de mes'].map((t, i) => `<option value="${i + 1}" ${G.periodo.periodo === i + 1 ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    ${[['soporte', 'Precio soporte (C$)'], ['cambio', 'Precio cambio de equipo (C$)'], ['km', 'Precio por km (C$)']].map(([k, t]) => `<label>${t} <input type="number" step="0.01" min="0" data-precio="${k}" value="${G.precios[k]}"></label>`).join('')}</div>
    ${avisos.map(a => `<div class="aviso">${h(a)}</div>`).join('')}
    ${G.preguntas.map(pintarPregunta).join('')}
    <h2 style="max-width:1000px;margin:12px auto">Vista previa</h2>${vistaActa('soporte')}${vistaActa('cambio')}
    <div class="caja"><label>Comentario del período<textarea id="comentario" rows="3">${h(G.comentario)}</textarea></label>
    <button class="primario" id="generar" ${faltan ? 'disabled' : ''}>Generar y guardar</button> ${faltan ? `<span class="error">Responde ${faltan} pregunta(s) para continuar.</span>` : ''}
    <div id="descargas"></div></div>`;
  $('#gMes').onchange = e => { if (!e.target.value) return; [G.periodo.anio, G.periodo.mes] = e.target.value.split('-').map(Number); calcular(); };
  $('#gPer').onchange = e => { G.periodo.periodo = +e.target.value; calcular(); };
  $$('[data-precio]').forEach(i => i.onchange = () => { G.precios[i.dataset.precio] = +i.value; calcular(); });
  $('#comentario').oninput = e => G.comentario = e.target.value;
  $$('[data-i]').forEach(r => r.onchange = seguro(async () => {
    const p = G.preguntas[r.dataset.i];
    G.decisiones[p.tipo][p.clave] = r.value;
    if (p.tipo === 'ruta') await guardar({ tipo: 'ruta', departamento: p.grupos[0].departamento, municipios: p.grupos.map(g => g.municipio).sort(), misma: r.value === 'misma' });
    calcular();
  }));
  $$('[data-confirmar]').forEach(b => b.onclick = () => {
    const i = b.dataset.confirmar;
    G.decisiones.dup[G.preguntas[i].clave] = $$(`[data-dup="${i}"]:checked`).map(x => x.value);
    calcular();
  });
  $('#generar').onclick = seguro(generar);
}

const aFila = o => ({ acta: R.actaDe(o.tipo), codigo_dano: o.codigo, telefono: o.telefono, cliente: o.cliente, fecha_asignacion: o.fechaAsignacion || null, problema: o.problema, tipo_dano: o.tipo,
  actividad: o.actividad, fecha_atencion: o.fechaAtencion || null, departamento: o.departamento, municipio: o.municipio, tecnico: o.tecnico, km: o.km || 0, pagada: o.pagada, motivo_no_pago: o.motivo || null });
const deFila = o => ({ codigo: o.codigo_dano, telefono: o.telefono, cliente: o.cliente, fechaAsignacion: (o.fecha_asignacion || '').slice(0, 16), problema: o.problema, tipo: o.tipo_dano, actividad: o.actividad,
  fechaAtencion: (o.fecha_atencion || '').slice(0, 16), departamento: o.departamento, municipio: o.municipio, tecnico: o.tecnico, km: +o.km, pagada: o.pagada, motivo: o.motivo_no_pago || '' });
const rutaDe = (p, tipo) => `${p.anio}-${String(p.mes).padStart(2, '0')}-${p.periodo}/${tipo}.xlsx`;
const historialDe = ordenes => [...new Map(ordenes.filter(o => o.pagada).map(o => [o.telefono, { telefono: o.telefono, cliente: o.cliente }])).values()];

async function crearArchivos(periodo, ordenes, precios, kpi) {
  const res = [];
  for (const acta of ['soporte', 'cambio']) {
    const tpl = await db.leer(`archivo:plantillas/${acta}.xlsx`);
    if (!tpl) throw new Error(`Falta la plantilla de ${nombres[acta].toLowerCase()}: súbela en Ajustes`);
    const { bytes } = await A.generarActa(tpl, { acta, periodo, ordenes, precios, kpi, fecha: hoy() });
    res.push({ tipo: acta, nombre: R.nombreActa(periodo, acta), ruta: rutaDe(periodo, acta), kpi_provisional: !!kpi.provisional, bytes });
  }
  return res;
}
async function zipActas(archivos, periodo) {
  const z = new JSZip();
  for (const a of archivos) z.file(a.nombre, a.bytes);
  bajar(await z.generateAsync({ type: 'uint8array' }), `Actas LGB ${R.textoPeriodo(periodo)}.zip`);
}

async function generar() {
  const p = G.periodo;
  if (db.D.periodos[R.periodoKey(p)]?.ordenes.length && !confirm('Este período ya está guardado. ¿Reemplazarlo?')) return;
  $('#generar').disabled = true;
  try {
    const actas = await crearArchivos(p, G.ordenes, G.precios, G.kpiUsado);
    const historial = historialDe(G.ordenes);
    const completo = db.D.historial.filter(x => R.periodoKey(x) !== R.periodoKey(p)).concat(historial.map(x => ({ ...p, ...x })));
    const reinc = { tipo: 'reincidencias', nombre: `Reincidencias menos 30 dias LGB ${R.textoPeriodo(p)}.xlsx`, ruta: rutaDe(p, 'reincidencias'), kpi_provisional: false, bytes: await A.excelReincidencias(completo, p) };
    const archivos = [...actas, reinc];
    for (const a of archivos) await db.escribir('archivo:' + a.ruta, a.bytes);
    const cambios = [{ tipo: 'periodo', periodo: p, precios: G.precios, actas: ['soporte', 'cambio'], ordenes: G.ordenes.map(aFila), historial, reemplazarHistorial: true, archivos: archivos.map(({ bytes, ...a }) => a) }];
    if (G.kpi) cambios.push({ tipo: 'kpi', kpi: G.kpi });
    if (G.comentario.trim()) cambios.push({ tipo: 'comentario', periodo: p, texto: G.comentario.trim(), creado_en: new Date().toISOString() });
    await guardar(...cambios);
    $('#descargas').innerHTML = '<p>Guardado.</p><button class="primario" id="bActas">Descargar actas (ZIP)</button><button id="bReinc">Descargar reincidencias</button>';
    $('#bActas').onclick = seguro(() => zipActas(actas, p));
    $('#bReinc').onclick = () => bajar(reinc.bytes, reinc.nombre);
  } finally { if ($('#generar')) $('#generar').disabled = false; }
}

// ---------- historial y busqueda ----------
let abierto = null;
function pintarHistorial() {
  // no perder lo que se esta escribiendo si llega una sincronizacion
  const borrador = $('#nuevoComentario')?.value, de = $('#nuevoComentario')?.dataset.k;
  const q = R.norm($('#buscar').value);
  const lista = Object.entries(db.D.periodos).sort((a, b) => b[0] - a[0]).map(([k, p]) => {
    const hits = q ? p.ordenes.filter(o => R.norm(`${o.codigo_dano} ${o.telefono} ${o.cliente}`).includes(q)) : [];
    const ok = !q || R.norm(R.textoPeriodo(p)).includes(q) || p.comentarios.some(c => R.norm(c.texto).includes(q)) || hits.length;
    return ok ? { k, p, hits } : null;
  }).filter(Boolean);
  // antecedentes del historial de reincidencias (periodos anteriores a la app)
  const ant = q.length >= 4 ? db.D.historial.filter(x => R.norm(`${x.telefono} ${x.cliente}`).includes(q)).sort((a, b) => R.periodoKey(b) - R.periodoKey(a)).slice(0, 50) : [];
  $('#lista').innerHTML = (lista.map(({ k, p, hits }) => `<div class="caja"><div class="item" data-k="${k}"><b>${h(R.textoPeriodo(p))}</b><small>${p.ordenes.length} órdenes · ${p.comentarios.length} comentario(s)${hits.length ? ' · coincide: ' + h(hits.slice(0, 3).map(o => o.telefono + ' ' + o.cliente).join(' | ')) : ''}</small></div>${abierto === k ? detalle(p) : ''}</div>`).join('') || '<div class="caja">No hay períodos guardados que coincidan.</div>')
    + (ant.length ? `<div class="caja tabla"><h3>En el historial de reincidencias</h3><table><tr><th>Período</th><th>Teléfono</th><th>Cliente</th></tr>${ant.map(x => `<tr><td>${h(R.textoPeriodo(x))}</td><td>${h(x.telefono)}</td><td>${h(x.cliente)}</td></tr>`).join('')}</table></div>` : '');
  $$('#lista .item').forEach(e => e.onclick = () => { abierto = abierto === e.dataset.k ? null : e.dataset.k; pintarHistorial(); });
  const p = db.D.periodos[abierto];
  if (!p || !$('#nuevoComentario')) return;
  $('#nuevoComentario').dataset.k = abierto;
  if (borrador && de === abierto) $('#nuevoComentario').value = borrador;
  $$('[data-ruta]').forEach(b => b.onclick = seguro(async () => {
    const a = p.archivos.find(x => x.ruta === b.dataset.ruta), bytes = await db.archivo(a.ruta);
    if (!bytes) throw new Error('Ese archivo no está en este equipo; conéctate a internet');
    bajar(bytes, a.nombre);
  }));
  $('#comentar').onclick = seguro(async () => {
    const texto = $('#nuevoComentario').value.trim();
    $('#nuevoComentario').value = '';
    if (texto) await guardar({ tipo: 'comentario', periodo: { anio: p.anio, mes: p.mes, periodo: p.periodo }, texto, creado_en: new Date().toISOString() });
  });
  if ($('#regenerar')) $('#regenerar').onclick = seguro(async () => {
    const periodo = { anio: p.anio, mes: p.mes, periodo: p.periodo }, ordenes = p.ordenes.map(deFila), kpi = R.kpiPara(db.D.kpis, periodo);
    if (!confirm(`Se regeneran las dos actas con KPI de ${kpi.origen}${kpi.provisional ? ' (provisional)' : ''} y fecha de hoy. ¿Continuar?`)) return;
    const actas = await crearArchivos(periodo, ordenes, p.precios, kpi);
    for (const a of actas) await db.escribir('archivo:' + a.ruta, a.bytes);
    await guardar({ tipo: 'periodo', periodo, precios: p.precios, actas: [], ordenes: [], historial: [], archivos: actas.map(({ bytes, ...a }) => a) });
    await zipActas(actas, periodo);
  });
}
function detalle(p) {
  const puede = p.precios && ['soporte', 'cambio'].every(a => p.ordenes.some(o => o.acta === a) || p.archivos.some(x => x.tipo === a));
  return `<h3>Comentarios</h3>${p.comentarios.map(c => `<p><small>${new Date(c.creado_en).toLocaleString('es-NI')}</small><br>${h(c.texto)}</p>`).join('') || '<p>Sin comentarios.</p>'}
  <textarea id="nuevoComentario" rows="2" placeholder="Agregar comentario"></textarea><button id="comentar">Guardar comentario</button>
  <h3>Archivos</h3>${p.archivos.map(a => `<button data-ruta="${h(a.ruta)}">⬇ ${h(a.nombre)}${a.kpi_provisional ? ' (provisional)' : ''}</button>`).join('') || '<p>Sin archivos.</p>'}
  ${puede ? '<div><button class="primario" id="regenerar">Regenerar actas</button></div>' : ''}
  <h3>Órdenes</h3><div class="tabla"><table>${cabOrden}${p.ordenes.map(o => filaOrden(deFila(o))).join('')}</table></div>`;
}
$('#buscar').oninput = () => pintarHistorial();

// ---------- importar actas anteriores ----------
let I = [];
$('#actas').onchange = seguro(async e => {
  I = []; $('#previaImportar').innerHTML = '';
  const errores = [];
  for (const f of e.target.files) {
    try { const bytes = new Uint8Array(await f.arrayBuffer()); I.push({ nombre: f.name, bytes, ...(await A.leerActa(bytes)) }); }
    catch (err) { errores.push(`${f.name}: ${err.message}`); }
  }
  $('#previaImportar').innerHTML = errores.map(x => `<div class="aviso">${h(x)}</div>`).join('') + I.map(x => `<div class="caja"><b>${h(R.textoPeriodo(x.periodo))} · ${nombres[x.acta]}</b><br><small>${h(x.nombre)}</small>
    <div class="tabla"><table><tr><th>Teléfono</th><th>Cliente</th><th>Pago</th></tr>${[...x.ordenes, ...x.noPagadas].map(o => `<tr class="${o.pagada ? '' : 'nopago'}"><td>${h(o.telefono)}</td><td>${h(o.cliente)}</td><td>${o.pagada ? 'Sí' : 'No'}</td></tr>`).join('')}</table></div></div>`).join('')
    + (I.length ? `<div class="caja">${I.some(x => x.noPagadas.length) ? '<label><input type="checkbox" id="conNoPagadas">Las órdenes no pagadas también cuentan como antecedente</label>' : ''}<button class="primario" id="importar">Confirmar importación</button></div>` : '');
  if ($('#importar')) $('#importar').onclick = seguro(importar);
});
async function importar() {
  $('#importar').disabled = true;
  const conNo = $('#conNoPagadas')?.checked, cambios = [], kpis = new Set(db.D.kpis.map(k => k.anio * 12 + k.mes));
  for (const x of I) {
    const ya = db.D.periodos[R.periodoKey(x.periodo)]?.precios;
    const precios = { soporte: ya?.soporte || x.precioServicio, cambio: ya?.cambio || x.precioServicio, km: ya?.km || x.precioKm, iva: ya?.iva ?? 0.15 };
    precios[x.acta] = x.precioServicio || precios[x.acta];
    const nombre = R.nombreActa(x.periodo, x.acta), ruta = rutaDe(x.periodo, x.acta);
    await db.escribir('archivo:' + ruta, x.bytes);
    cambios.push({ tipo: 'periodo', periodo: x.periodo, precios, actas: [x.acta], ordenes: [...x.ordenes, ...x.noPagadas].map(aFila).map(o => ({ ...o, acta: x.acta })),
      historial: historialDe([...x.ordenes, ...(conNo ? x.noPagadas.map(o => ({ ...o, pagada: true })) : [])]), archivos: [{ tipo: x.acta, nombre, ruta, kpi_provisional: false }] });
    for (const c of cambios.slice(-1)) await db.registrar(c);
    if (x.kpi && !kpis.has(x.kpi.anio * 12 + x.kpi.mes)) { kpis.add(x.kpi.anio * 12 + x.kpi.mes); await db.registrar({ tipo: 'kpi', kpi: x.kpi }); }
    if (!(await db.leer(`archivo:plantillas/${x.acta}.xlsx`))) await guardarPlantilla(x.bytes);
  }
  I = []; $('#previaImportar').innerHTML = ''; $('#actas').value = '';
  refrescar(); toast('Actas importadas'); sync();
}

// ---------- ajustes ----------
async function guardarPlantilla(bytes) {
  const { tipo, datos } = await A.limpiarPlantilla(bytes);
  const ruta = `plantillas/${tipo}.xlsx`;
  await db.escribir('archivo:' + ruta, datos);
  await db.registrar({ tipo: 'plantilla', ruta });
  return tipo;
}
$('#plantillas').onchange = seguro(async e => {
  for (const f of e.target.files) { const t = await guardarPlantilla(new Uint8Array(await f.arrayBuffer())); toast(`Plantilla de ${nombres[t].toLowerCase()} guardada`); }
  e.target.value = ''; await pintarPlantillas(); sync();
});
async function pintarPlantillas() {
  const e = await Promise.all(['soporte', 'cambio'].map(async t => `${nombres[t]}: ${(await db.leer(`archivo:plantillas/${t}.xlsx`)) ? '✔ cargada' : '✘ falta'}`));
  $('#estadoPlantillas').textContent = e.join(' · ');
}
$('#sincronizar').onclick = () => sync(true);
$('#descargarReinc').onclick = seguro(async () => bajar(await A.excelReincidencias(db.D.historial), 'Reincidencias menos 30 dias LGB.xlsx'));

// ---------- usuarios ----------
const rpc = async (fn, args) => { const { data, error } = await db.sb.rpc(fn, args); if (error) throw new Error(error.message); return data; };
const corto = e => e.replace('@actas.local', '');
async function pintarUsuarios() {
  const yo = localStorage.getItem('usuario');
  const r = navigator.onLine ? await db.sb.from('usuarios_permitidos').select('email,rol') : null;
  const admin = !!r?.data?.some(x => x.email === yo && x.rol === 'admin');
  $('#admin').hidden = !admin;
  if (!admin) return;
  const lista = await rpc('admin_listar_usuarios');
  $('#usuarios').innerHTML = `<h2>Usuarios</h2><div class="tabla"><table><tr><th>Usuario</th><th>Rol</th><th></th></tr>${lista.map(x => `<tr><td>${h(corto(x.email))}</td><td>${h(x.rol)}</td><td><button data-clave="${h(x.email)}">Cambiar clave</button>${x.email === yo ? '' : `<button data-borrar="${h(x.email)}">Eliminar</button>`}</td></tr>`).join('')}</table></div>`;
  $$('[data-clave]').forEach(b => b.onclick = seguro(async () => {
    const clave = prompt(`Nueva contraseña para ${corto(b.dataset.clave)} (mínimo 8 caracteres)`);
    if (!clave) return;
    await rpc('admin_cambiar_clave', { p_email: b.dataset.clave, p_clave: clave }); toast('Contraseña cambiada');
  }));
  $$('[data-borrar]').forEach(b => b.onclick = seguro(async () => {
    if (!confirm(`¿Eliminar a ${corto(b.dataset.borrar)}?`)) return;
    await rpc('admin_eliminar_usuario', { p_email: b.dataset.borrar }); await pintarUsuarios();
  }));
}
$('#formUsuario').onsubmit = seguro(async e => {
  e.preventDefault();
  await rpc('admin_crear_usuario', { p_usuario: $('#uNombre').value.trim(), p_clave: $('#uClave').value, p_rol: $('#uRol').value });
  e.target.reset(); toast('Usuario creado'); await pintarUsuarios();
});
$('#formMiClave').onsubmit = seguro(async e => {
  e.preventDefault();
  const { error } = await db.sb.auth.updateUser({ password: $('#miClave').value });
  if (error) throw new Error(error.message);
  e.target.reset(); toast('Tu contraseña se cambió');
});
$('[data-v=ajustes]').addEventListener('click', seguro(pintarUsuarios));

function refrescar() { pintarKpi(); pintarHistorial(); pintarPlantillas(); }
inicio().catch(e => toast(e.message, 9000));
