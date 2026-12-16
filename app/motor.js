/* Distancia en km desde la cabecera departamental (tabla de zonaje zona norte, MTI 2012). */
const TABLA_ZONAJE={"NUEVA SEGOVIA": {"ADUANA EL PORVENIR": 90, "CIUDAD ANTIGUA": 28, "DIPILTO": 13, "DIPILTO VIEJO": 15, "EL ESCANBRAY": 74, "EL JICARO": 56, "EMP. SAN JUDAS": 57, "GUANACASTILLO": 63, "JALAPA": 68, "LA FLORIDA": 80, "LA MIA": 58, "LAS CAMELIAS": 39, "LAS CRUCES": 70, "LAS MANOS": 24, "LAS VUELTAS": 58, "LOS PUNTALITOS": 53, "MACUELIZO": 19, "MANAGUA": 226, "MONTE FRIO": 78, "MOSONTE": 9, "MURRA": 75, "OCOCONA": 31, "OCOTAL": 0, "PANALI": 85, "PATIO GRANDE": 88, "QUILALI": 78, "SAN FERNANDO": 25, "SANTA CLARA": 36, "SANTA MARIA": 50, "SIAPALI": 68, "SUSUCAYAN": 49, "TASTALI": 64, "TEOTECACINTE": 84, "TOTOGALPA": 10, "VALLE EL LIMON": 55, "VALLE MUYUCA": 64, "VALLE SABANA LARGA": 61, "VILLA FONTANA": 24, "WIWILI": 116}, "MADRIZ": {"CIUDAD ANTIGUA": 59, "DUCUALI": 26, "EL CUJE": 36, "EL ESPINO": 21, "EL OJOCHE": 90, "GUALIQUEME": 24, "GUASUYUCA": 13, "ICALUPE": 30, "JAMAILI": 21, "LA CONCEPCION": 29, "LA ESPERANZA": 8, "LA PLAYA": 15, "LAS SABANAS": 21, "LOS LIRIOS": 55, "LOS RINCONES": 31, "MANAGUA": 217, "MIRAMAR": 25, "QUIBUTO": 64, "PALACAGUINA": 23, "RIO NEGRO": 57, "SAN JOSE DE CUSMAPA": 33, "SAN JUAN DE RIO COCO": 68, "SAN JUAN DE SOMOTO": 7, "SAN LUCAS": 9, "SANTA ROSA": 19, "SHELL PALACAGUINA": 23, "SANTO DOMINGO": 54, "SOMOTO": 0, "TABURETE": 53, "TELPANECA": 43, "TOTOGALPA": 20, "VALLE CACAULI": 4, "VALLE EL GUANACASTILLO": 81, "VALLE EL GUALLABO": 14, "VALLE EL NARANJO": 8, "VALLE EL TAMARINDO": 25, "VALLE LOS ENCUENTROS": 15, "VALLE LA PLAZUELA": 34, "VALLE PATIO GRANDE": 84, "YALAGUINA": 12, "UNILE": 5}, "ESTELI": {"CONDEGA": 37, "DUCUALE GRANDE": 40, "DUCUALI": 43, "EL CONSUELO": 36, "EL PENASCO": 52, "EL REGADIO": 19, "ESCUELA DE AGRICULTURA": 18, "ESTANZUELA": 9, "ESTELI": 0, "EMP. SANTA RITA": 41, "EL TULE": 68, "EL SIJUL": 32, "EMP. CHILAMATILLO": 6, "EL NARANJO": 9, "GUASUYUCA": 70, "ISIDRILLO": 5, "INTERFOR": 14, "LAS CANAS": 30, "LAS GAVETAS": 32, "LA TRINIDAD": 24, "LICOROY": 38, "LLANOS DE COLON": 22, "LOS HORCONES (EL BOSQUE)": 61, "LOS RINCONES": 53, "LA SIRENA": 10, "LA ACEITUNA": 23, "MANAGUA": 149, "PIEDRA LARGA DE ABAJO": 27, "PUEBLO NUEVO": 59, "PUERTAS AZULES": 29, "RODEO GRANDE": 18, "RIO ABAJO": 45, "RIO NEGRO": 65, "SAN FRANCISCO DEL NORTE": 71, "SAN JUAN DE LIMAY": 47, "SAN NICOLAS": 26, "SAN ROQUE": 10, "SASLALE": 38, "SANTA CRUZ": 11, "SACACLI": 54}};
/* Motor: lee y modifica los .xlsx sin perder formato, logos ni firmas. */
const MESES=['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
const els=(n,t)=>Array.from(n.getElementsByTagNameNS('*',t));
const el=(n,t)=>els(n,t)[0];
const kids=(n,t)=>Array.from(n.children).filter(c=>c.localName===t);
const mk=(parent,t)=>parent.ownerDocument.createElementNS(parent.namespaceURI,t);
const colN=s=>[...s].reduce((a,c)=>a*26+c.charCodeAt(0)-64,0);
const colS=n=>{let s='';while(n){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26)}return s};
const refRC=r=>{const m=/^\$?([A-Z]+)\$?(\d+)$/.exec(r);return{c:colN(m[1]),r:+m[2]}};
const norm=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
const tel=v=>String(v??'').replace(/\.0$/,'').replace(/\D/g,'');
const serial=d=>d?(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),d.getHours(),d.getMinutes(),d.getSeconds())-Date.UTC(1899,11,30))/864e5:null;
function aFecha(v){
  if(typeof v==='number'){const u=new Date(Math.round((v-25569)*864e5/1000)*1000);return new Date(u.getUTCFullYear(),u.getUTCMonth(),u.getUTCDate(),u.getUTCHours(),u.getUTCMinutes(),u.getUTCSeconds())}
  const m=/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(v||'');
  return m?new Date(+m[3],m[2]-1,+m[1],+(m[4]||0),+(m[5]||0)):null;
}

/* ---------- Períodos ---------- */
function periodo(anio,mes,n){const ult=new Date(anio,mes+1,0).getDate();return{anio,mes,n,d1:[1,11,21][n-1],d2:[10,20,ult][n-1],clave:anio*36+mes*3+n-1}}
const periodoDeFecha=d=>periodo(d.getFullYear(),d.getMonth(),d.getDate()<=10?1:d.getDate()<=20?2:3);
const periodoDeClave=k=>periodo(Math.floor(k/36),Math.floor(k%36/3),k%3+1);
const etiqueta=p=>`${String(p.d1).padStart(2,'0')}-${p.d2} ${MESES[p.mes]} ${p.anio}`;
function leerEtiqueta(s){ // tolera "ASEPTIEMBRE", "1-10", "11-20-10"
  const t=norm(s),m=/^(\d{1,2})\s*-\s*\d{1,2}.*?(\d{4})$/.exec(t),mes=MESES.findIndex(x=>t.includes(x));
  return m&&mes>=0?periodo(+m[2],mes,+m[1]<=10?1:+m[1]<=20?2:3):null;
}
const RX_PERIODO=/(\d{1,2})(\s+al\s+)(\d{1,2})(\s+de\s+)([a-záéíóú]+)(\s+(?:del?\s+)?)(\d{4})/gi;
function cambiarPeriodoTexto(s,p){
  return s.replace(/periodo del\s+PERIODO DEL/g,'periodo del').replace(RX_PERIODO,(t,a,al,b,de,mes,sep,y)=>{
    if(!MESES.includes(norm(mes)))return t;
    const M=MESES[p.mes],nm=mes===mes.toUpperCase()?M:M[0]+M.slice(1).toLowerCase();
    return `${p.d1}${al}${p.d2}${de}${nm}${sep}${p.anio}`;
  });
}
function nombreArchivo(orig,p){
  const n=cambiarPeriodoTexto(orig,p).replace(/ {2,}/g,' ');
  return n!==orig.replace(/ {2,}/g,' ')||RX_PERIODO.test(orig)&&(RX_PERIODO.lastIndex=0,true)?n:n.replace(/\.xlsx$/i,` ${p.d1} al ${p.d2} de ${MESES[p.mes]} ${p.anio}.xlsx`);
}

/* ---------- Libro ---------- */
class Libro{
  static async abrir(buf){
    const L=new Libro();
    try{L.zip=await JSZip.loadAsync(buf)}catch(e){throw new Error('El archivo no es un Excel moderno (.xlsx). Si es un .xls antiguo, ábrelo en Excel y usa "Guardar como .xlsx".')}
    L.docs={};
    L.wb=await L.xml('xl/workbook.xml');
    const rels=await L.xml('xl/_rels/workbook.xml.rels'),map={};
    els(rels,'Relationship').forEach(r=>map[r.getAttribute('Id')]=ruta('xl',r.getAttribute('Target')));
    L.hojas=els(L.wb,'sheet').map(s=>({nombre:s.getAttribute('name'),oculta:!!s.getAttribute('state'),path:map[s.getAttribute('r:id')]}));
    const ss=L.zip.file('xl/sharedStrings.xml')?await L.xml('xl/sharedStrings.xml'):null;
    L.ss=ss?els(ss,'si').map(si=>els(si,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('')):[];
    for(const h of L.hojas){h.doc=await L.xml(h.path);h.L=L}
    return L;
  }
  async xml(p){if(!this.docs[p]){const f=this.zip.file(p);if(!f)return null;this.docs[p]=new DOMParser().parseFromString(await f.async('string'),'application/xml')}return this.docs[p]}
  hoja(nombre){return this.hojas.find(h=>norm(h.nombre).replace(/_/g,' ')===norm(nombre).replace(/_/g,' '))}
  async guardar(){
    for(const[p,d]of Object.entries(this.docs))if(d&&this.zip.file(p))this.zip.file(p,new XMLSerializer().serializeToString(d));
    return this.zip.generateAsync({type:'uint8array',compression:'DEFLATE'});
  }
}
function ruta(base,t){if(t.startsWith('/'))return t.slice(1);const p=base.split('/');for(const s of t.split('/')){if(s==='..')p.pop();else p.push(s)}return p.join('/')}
const relsDe=p=>p.replace(/([^/]+)$/,'_rels/$1.rels');

/* ---------- Celdas ---------- */
const sheetData=h=>el(h.doc,'sheetData');
const filas=h=>kids(sheetData(h),'row');
const fila=(h,r)=>filas(h).find(x=>+x.getAttribute('r')===r);
function celda(h,ref,crear){
  const{c,r}=refRC(ref);let row=fila(h,r);
  if(!row){if(!crear)return null;row=mk(sheetData(h),'row');row.setAttribute('r',r);sheetData(h).insertBefore(row,filas(h).find(x=>+x.getAttribute('r')>r)||null)}
  let x=kids(row,'c').find(k=>k.getAttribute('r')===ref);
  if(!x&&crear){x=mk(row,'c');x.setAttribute('r',ref);row.insertBefore(x,kids(row,'c').find(k=>refRC(k.getAttribute('r')).c>c)||null);row.removeAttribute('spans')}
  return x||null;
}
function valorC(L,c){
  if(!c)return null;const t=c.getAttribute('t'),v=el(c,'v');
  if(t==='inlineStr')return els(c,'t').map(x=>x.textContent).join('');
  if(!v)return null;
  if(t==='s')return L.ss[+v.textContent];
  if(t==='str'||t==='e'||t==='b')return v.textContent;
  return +v.textContent;
}
const leer=(h,ref)=>valorC(h.L,celda(h,ref));
function poner(h,ref,val,estilo){
  const c=celda(h,ref,true);
  while(c.firstChild)c.removeChild(c.firstChild);
  ['t','vm','cm'].forEach(a=>c.removeAttribute(a));
  if(estilo!=null)c.setAttribute('s',estilo);
  if(val==null||val==='')return c;
  if(typeof val==='number'){const v=mk(c,'v');v.textContent=val;c.appendChild(v)}
  else if(typeof val==='object'){const f=mk(c,'f');f.textContent=val.f;c.appendChild(f)}
  else{c.setAttribute('t','inlineStr');const is=mk(c,'is'),t=mk(c,'t');t.textContent=val;t.setAttribute('xml:space','preserve');is.appendChild(t);c.appendChild(is)}
  return c;
}
function buscar(h,col,texto,desde=1){
  for(const row of filas(h)){const r=+row.getAttribute('r');if(r>=desde&&norm(leer(h,col+r)).startsWith(norm(texto)))return r}
  return 0;
}

/* ---------- Insertar / quitar filas ---------- */
const RX_REF=/('(?:[^']|'')+'!|[A-Za-z0-9_.]+!)?(\$?)([A-Z]{1,3})(\$?)(\d+)(?::(\$?)([A-Z]{1,3})(\$?)(\d+))?(?![\w(!])/g;
function moverFormula(f,hojaPropia,destino,map){
  return f.split(/("[^"]*")/).map((tr,i)=>i%2?tr:tr.replace(RX_REF,(t,sh,a,c1,b,r1,c,c2,d,r2,pos,str)=>{
    if(pos&&/[A-Za-z0-9_\[\]]/.test(str[pos-1]))return t;
    const nombre=sh?sh.slice(0,-1).replace(/^'|'$/g,'').replace(/''/g,"'"):hojaPropia;
    if(nombre!==destino)return t;
    return (sh||'')+a+c1+b+map(+r1)+(c2?':'+c+c2+d+map(+r2):'');
  })).join('');
}
const moverRango=(s,map)=>s.split(' ').map(p=>p.replace(/(\$?[A-Z]+\$?)(\d+)/g,(t,c,r)=>c+map(+r))).join(' ');
async function moverFilas(h,at,delta){
  if(!delta)return;const L=h.L;
  const map=r=>r<at?r:(delta<0&&r<at-delta)?at:r+delta;
  for(const x of L.hojas)for(const f of els(sheetData(x),'f')){
    if(f.textContent)f.textContent=moverFormula(f.textContent,x.nombre,h.nombre,map);
    if(x===h&&f.getAttribute('ref'))f.setAttribute('ref',moverRango(f.getAttribute('ref'),map));
  }
  for(const row of filas(h)){
    const r=+row.getAttribute('r');
    if(delta<0&&r>=at&&r<at-delta){row.remove();continue}
    if(r>=at){row.setAttribute('r',r+delta);kids(row,'c').forEach(c=>c.setAttribute('r',c.getAttribute('r').replace(/\d+/,r+delta)))}
  }
  for(const m of els(h.doc,'mergeCell')){
    const[a,b]=m.getAttribute('ref').split(':').map(refRC);
    if(delta<0&&a.r>=at&&b.r<at-delta){m.remove();continue}
    m.setAttribute('ref',moverRango(m.getAttribute('ref'),map));
  }
  for(const t of['conditionalFormatting','dataValidation'])els(h.doc,t).forEach(x=>x.setAttribute('sqref',moverRango(x.getAttribute('sqref'),map)));
  const idx=L.hojas.indexOf(h);
  for(const d of els(L.wb,'definedName'))d.textContent=moverFormula(d.textContent,'',h.nombre,map);
  const rels=await L.xml(relsDe(h.path));
  if(rels)for(const r of els(rels,'Relationship'))if(r.getAttribute('Type').endsWith('/drawing')){
    const dr=await L.xml(ruta(h.path.replace(/\/[^/]+$/,''),r.getAttribute('Target')));
    els(dr,'row').forEach(x=>x.textContent=map(+x.textContent+1)-1);
  }
}
/* Deja exactamente n filas de detalle entre "primera" y "fin" (fila siguiente al detalle). */
async function ajustarDetalle(h,primera,fin,n){
  const hay=fin-primera,modelo=fila(h,primera).cloneNode(true);
  const merges=els(h.doc,'mergeCell').map(m=>m.getAttribute('ref')).filter(r=>{const[a,b]=r.split(':').map(refRC);return a.r===primera&&b.r===primera});
  if(n<hay)await moverFilas(h,primera+n,n-hay);
  else if(n>hay){
    await moverFilas(h,fin,n-hay);
    for(let r=fin;r<primera+n;r++){
      const row=modelo.cloneNode(true);row.setAttribute('r',r);
      kids(row,'c').forEach(c=>{c.setAttribute('r',c.getAttribute('r').replace(/\d+/,r));while(c.firstChild)c.removeChild(c.firstChild);c.removeAttribute('t');c.removeAttribute('vm')});
      fila(h,r)?.remove();
      sheetData(h).insertBefore(row,filas(h).find(x=>+x.getAttribute('r')>r)||null);
      for(const m of merges){let mc=el(h.doc,'mergeCells');const x=mk(mc,'mergeCell');x.setAttribute('ref',m.replace(/\d+/g,r));mc.appendChild(x);mc.setAttribute('count',mc.children.length)}
    }
  }
  const mc=el(h.doc,'mergeCells');if(mc)mc.setAttribute('count',mc.children.length);
  // limpia valores previos conservando el estilo
  for(let r=primera;r<primera+n;r++){const row=fila(h,r);if(row)kids(row,'c').forEach(c=>{while(c.firstChild)c.removeChild(c.firstChild);c.removeAttribute('t');c.removeAttribute('vm')})}
}

/* ---------- Limpieza antes de guardar ---------- */
async function quitarTablasDinamicas(L){
  const rutas=Object.keys(L.zip.files).filter(p=>/^xl\/(pivotTables|pivotCache)\//.test(p));
  if(!rutas.length)return;
  for(const h of L.hojas){
    const rels=await L.xml(relsDe(h.path));if(!rels)continue;
    for(const r of els(rels,'Relationship'))if(r.getAttribute('Type').endsWith('/pivotTable')){
      const pt=await L.xml(ruta(h.path.replace(/\/[^/]+$/,''),r.getAttribute('Target')));
      const[a,b]=el(pt,'location').getAttribute('ref').split(':').map(refRC);
      for(const row of filas(h))kids(row,'c').forEach(c=>{const x=refRC(c.getAttribute('r'));if(x.r>=a.r&&x.r<=b.r+3&&x.c>=a.c&&x.c<=b.c){while(c.firstChild)c.removeChild(c.firstChild);c.removeAttribute('t');c.removeAttribute('s')}});
      r.remove();
    }
  }
  rutas.forEach(p=>{L.zip.remove(p);delete L.docs[p]});
  el(L.wb,'pivotCaches')?.remove();
  const wr=await L.xml('xl/_rels/workbook.xml.rels');
  els(wr,'Relationship').filter(r=>r.getAttribute('Target').includes('pivotCache')).forEach(r=>r.remove());
  const ct=await L.xml('[Content_Types].xml');
  els(ct,'Override').filter(o=>/\/pivot/.test(o.getAttribute('PartName'))).forEach(o=>o.remove());
}
async function forzarRecalculo(L){
  for(const h of L.hojas)for(const f of els(sheetData(h),'f')){const c=f.parentNode;if(!f.textContent.includes('[')){el(c,'v')?.remove();c.removeAttribute('t')}}
  L.zip.remove('xl/calcChain.xml');delete L.docs['xl/calcChain.xml'];
  (await L.xml('xl/_rels/workbook.xml.rels')).querySelectorAll('Relationship[Target$="calcChain.xml"]').forEach(r=>r.remove());
  (await L.xml('[Content_Types].xml')).querySelectorAll('Override[PartName$="calcChain.xml"]').forEach(r=>r.remove());
  let cp=el(L.wb,'calcPr');if(cp)cp.setAttribute('fullCalcOnLoad','1');
}

/* ---------- Lectura del Excel del período ---------- */
async function leerDatos(buf){
  const L=await Libro.abrir(buf),h=L.hojas[0],rows=filas(h);
  const tabla=rows.map(row=>{const o=[];kids(row,'c').forEach(c=>o[refRC(c.getAttribute('r')).c-1]=valorC(L,c));return o});
  const ih=tabla.findIndex(f=>f.some(v=>norm(v)==='NUMERO_SERVICIO'));
  if(ih<0)throw new Error('No encontré la columna NUMERO_SERVICIO en la primera hoja.');
  const cab=Array.from(tabla[ih],v=>norm(v).replace(/ /g,'_'));
  const faltan=['FECHA_REGISTRO','FECHA_ATENCION','COD_DANO','SUSCRIPTOR','NUMERO_SERVICIO','DESC_TIPO_DANO_FINAL','DESC_UBICACION_GEOGRAFICA'].filter(c=>!cab.includes(c));
  if(faltan.length)throw new Error('Faltan columnas: '+faltan.join(', '));
  return tabla.slice(ih+1).map(f=>{
    const g=n=>{const i=cab.indexOf(n);return i<0?null:f[i]??null},txt=n=>String(g(n)??'').replace(/\s+/g,' ').trim();
    const tipoTxt=txt('DESC_TIPO_DANO_FINAL'),cod=(/^\s*(\d+)/.exec(tipoTxt)||[])[1];
    return{orden:g('COD_DANO'),telefono:tel(g('NUMERO_SERVICIO')),cliente:txt('SUSCRIPTOR'),asignacion:aFecha(g('FECHA_REGISTRO')),atencion:aFecha(g('FECHA_ATENCION')),
      tipoTxt,tipo:cod==='134'?'cambio':(cod==='136'||cod==='137')?'soporte':null,codigo:cod,municipio:txt('DESC_UBICACION_GEOGRAFICA').toUpperCase(),
      problema:txt('PROBLEMA_REPORTADO')||'SIN CONEXIÓN',actividad:txt('ACTIVIDAD_REALIZADA'),tecnico:txt('TECNICO')||txt('TECNICO_ASIGNADO'),
      km:null};
  }).filter(o=>o.telefono||o.orden);
}
const DEPTOS={'ESTELI':['ESTELI','CONDEGA','LA TRINIDAD','PUEBLO NUEVO','SAN JUAN DE LIMAY','SAN NICOLAS'],
 'MADRIZ':['SOMOTO','PALACAGUINA','TELPANECA','TOTOGALPA','YALAGUINA','SAN LUCAS','LAS SABANAS','SAN JOSE DE CUSMAPA','SAN JUAN DE RIO COCO'],
 'NUEVA SEGOVIA':['OCOTAL','JALAPA','EL JICARO','JICARO','QUILALI','WIWILI','SAN FERNANDO','MOZONTE','DIPILTO','MACUELIZO','SANTA MARIA','CIUDAD ANTIGUA','MURRA']};
const depto=m=>Object.keys(DEPTOS).find(d=>DEPTOS[d].includes(norm(m)))||'';

/* ---------- Control de reincidencias ---------- */
function bloquesHistorial(L){
  const out=[];
  for(const h of L.hojas){
    const r1=fila(h,1);if(!r1)continue;
    const heads=kids(r1,'c').map(c=>({col:refRC(c.getAttribute('r')).c,p:leerEtiqueta(valorC(L,c)),txt:valorC(L,c)})).filter(x=>x.p);
    if(!heads.length)continue;
    const porCol={};
    for(const row of filas(h))for(const c of kids(row,'c')){const t=tel(valorC(L,c));if(t.length===8){const k=refRC(c.getAttribute('r')).c;(porCol[k]=porCol[k]||[]).push(t)}}
    heads.forEach(x=>out.push({...x,hoja:h,telefonos:porCol[x.col]||[]}));
  }
  return out;
}
function marcarReincidencias(ordenes,bloques,p,ventana){
  const vistos=new Set();
  for(const o of [...ordenes].sort((a,b)=>(a.atencion||0)-(b.atencion||0))){
    const prev=bloques.filter(b=>b.p.clave<p.clave&&b.p.clave>=p.clave-ventana&&b.telefonos.includes(o.telefono)).sort((a,b)=>b.p.clave-a.p.clave);
    let motivo='';
    if(prev.length)motivo='REINCIDENCIA MENOR A 30 DÍAS (atendido en '+[...new Set(prev.map(b=>etiqueta(b.p)))].join(', ')+')';
    else if(vistos.has(o.telefono))motivo='REINCIDENCIA EN EL MISMO PERÍODO';
    vistos.add(o.telefono);
    o.motivo=motivo;o.pagar=!motivo;
  }
}
async function actualizarHistorial(buf,p,ordenes){
  const L=await Libro.abrir(buf),bl=bloquesHistorial(L);
  if(!bl.length)throw new Error('El control de reincidencias no tiene encabezados de período en la fila 1.');
  const reciente=bl.reduce((a,b)=>b.p.clave>a.p.clave?b:a),h=reciente.hoja;
  const propios=bl.filter(b=>b.hoja===h);
  let col,ya=bl.find(b=>b.p.clave===p.clave);
  const soporte=ordenes.filter(o=>o.tipo==='soporte'),cambio=ordenes.filter(o=>o.tipo==='cambio');
  let destino=h;
  const est=(hh,c,r)=>celda(hh,colS(c)+r)?.getAttribute('s')??null;
  const modelo=ya||reciente,mc=modelo.col;
  const estilos={titulo:est(modelo.hoja,mc,1),cab1:est(modelo.hoja,mc,2),cab2:est(modelo.hoja,mc+1,2),d1:est(modelo.hoja,mc,3),d2:est(modelo.hoja,mc+1,3)};
  if(ya){
    destino=ya.hoja;col=ya.col;
    for(const row of filas(destino))kids(row,'c').forEach(c=>{const x=refRC(c.getAttribute('r'));if(x.c===col||x.c===col+1){while(c.firstChild)c.removeChild(c.firstChild);c.removeAttribute('t');c.removeAttribute('s')}});
  }else{
    // el período nuevo se inserta antes del primer período más antiguo
    const sig=propios.filter(b=>b.p.clave<p.clave).sort((a,b)=>b.p.clave-a.p.clave)[0];
    col=sig?sig.col:Math.max(...propios.map(b=>b.col))+3;
    correrColumnas(h,col,3);
  }
  let r=1;
  const par=(a,b,s1,s2)=>{poner(destino,colS(col)+r,a,s1);poner(destino,colS(col+1)+r,b,s2);r++};
  poner(destino,colS(col)+r,etiqueta(p),estilos.titulo);r++;
  par('TELEFONO ASIGNADO','CLIENTE',estilos.cab1,estilos.cab2);
  soporte.forEach(o=>par(+o.telefono,o.cliente,estilos.d1,estilos.d2));
  if(cambio.length){r++;par('TELEFONO ASIGNADO','CLIENTE',estilos.cab1,estilos.cab2);cambio.forEach(o=>par(+o.telefono,o.cliente,estilos.d1,estilos.d2))}
  if(!ya&&col===2){ // resaltado de duplicados: período nuevo + 3 anteriores
    const regla=els(h.doc,'cfRule').find(x=>x.getAttribute('type')==='duplicateValues');
    if(regla){const cf=mk(el(h.doc,'worksheet')||h.doc.documentElement,'conditionalFormatting');cf.setAttribute('sqref','B1:L1048576');const n=regla.cloneNode(true);n.setAttribute('priority','1');els(h.doc,'cfRule').forEach(x=>x.setAttribute('priority',+x.getAttribute('priority')+1));cf.appendChild(n);const first=el(h.doc,'conditionalFormatting');first.parentNode.insertBefore(cf,first)}
  }
  return L.guardar();
}
function correrColumnas(h,desde,n){
  const mapC=c=>c<desde?c:Math.min(16384,c+n);
  const mr=s=>s.split(' ').map(p=>p.replace(/([A-Z]+)(\d+)/g,(t,c,r)=>colS(mapC(colN(c)))+r)).join(' ');
  for(const row of filas(h)){row.removeAttribute('spans');kids(row,'c').forEach(c=>c.setAttribute('r',mr(c.getAttribute('r'))))}
  els(h.doc,'mergeCell').forEach(m=>m.setAttribute('ref',mr(m.getAttribute('ref'))));
  els(h.doc,'conditionalFormatting').forEach(m=>m.setAttribute('sqref',mr(m.getAttribute('sqref'))));
  const cols=el(h.doc,'cols');
  if(cols){
    const lista=kids(cols,'col'),ref=lista.map(c=>({min:+c.getAttribute('min'),max:+c.getAttribute('max'),c}));
    const modelos=[0,1,2].map(i=>ref.find(x=>x.min<=desde+i&&x.max>=desde+i)?.c.cloneNode());
    for(const x of ref){
      if(x.min>=desde){x.c.setAttribute('min',mapC(x.min));x.c.setAttribute('max',mapC(x.max))}
      else if(x.max>=desde){x.c.setAttribute('max',desde-1)}
    }
    modelos.forEach((m,i)=>{if(!m)return;m.setAttribute('min',desde+i);m.setAttribute('max',desde+i);cols.insertBefore(m,kids(cols,'col').find(c=>+c.getAttribute('min')>desde+i)||null)});
  }
  el(h.doc,'dimension')?.remove();
}

/* ---------- Zonaje ---------- */
// KM = distancia desde la cabecera del departamento - 30. Si da 0 o menos, queda en blanco.
const CABECERA={'ESTELI':'ESTELI','MADRIZ':'SOMOTO','NUEVA SEGOVIA':'OCOTAL'};
const ALIAS={'MOZONTE':'MOSONTE','JICARO':'EL JICARO'};
function zonaDe(municipio){
  const n=norm(municipio),k=ALIAS[n]||n;
  let d=depto(municipio);
  if(!d){const en=Object.keys(TABLA_ZONAJE).filter(x=>k in TABLA_ZONAJE[x]);if(en.length===1)d=en[0]}
  if(!d||!(k in TABLA_ZONAJE[d]))return null;
  const distancia=TABLA_ZONAJE[d][k];
  return{depto:d,cabecera:CABECERA[d],distancia,km:Math.max(0,distancia-30)};
}
function calcularZonaje(ordenes,unaVez){
  const vistos=new Set(),sin=new Set();
  for(const o of ordenes){
    o.kmFinal=null;if(!o.pagar||!o.tipo)continue;
    if(o.km!=null){o.kmFinal=o.km>0?o.km:null;continue}
    const z=zonaDe(o.municipio);
    if(!z){sin.add(o.municipio);continue}
    const clave=o.tipo+'|'+norm(o.municipio)+'|'+(o.atencion?o.atencion.toDateString():o.orden);
    if(z.km>0&&!(unaVez&&vistos.has(clave))){o.kmFinal=z.km;vistos.add(clave)}
  }
  return[...sin];
}

/* ---------- Generación de actas ---------- */
async function generarActa(buf,ordenes,p,fechaActa){
  const L=await Libro.abrir(buf);
  const need=n=>{const h=L.hoja(n);if(!h)throw new Error('La plantilla no tiene la hoja '+n);return h};
  const con=need('CONSOLID. TRABAJOS'),nop=need('SERVICIOS_NO_PAGADOS'),act=need('ACTA DE RECEPCION'),sol=need('SoL-Pago'),res=need('RESUMEN');
  const pagadas=ordenes.filter(o=>o.pagar),no=ordenes.filter(o=>!o.pagar);
  const num=v=>v!=null&&!isNaN(+v)?+v:v;

  async function llenar(h,lista,esNo){
    const cab=buscar(h,'A','ITEM'),cu=buscar(h,'I','Costo Unitario',cab);
    if(!cab||!cu)throw new Error('No reconozco la estructura de la hoja '+h.nombre);
    const primera=cab+1,n=Math.max(1,lista.length);
    await ajustarDetalle(h,primera,cu-1,n);
    lista.forEach((o,i)=>{
      const r=primera+i,v=[i+1,num(o.orden),num(o.telefono),o.cliente,serial(o.asignacion),o.problema,o.tipoTxt,o.actividad,serial(o.atencion),o.kmFinal,1,depto(o.municipio)||zonaDe(o.municipio)?.depto||'',o.municipio,o.tecnico];
      if(esNo)v.push(o.motivo||'NO APLICA FACTURACIÓN');
      v.forEach((x,j)=>poner(h,colS(j+1)+r,x));
    });
    const tot=primera+n;
    for(const c of['J','K'])poner(h,c+tot,{f:`SUM(${c}${primera}:${c}${tot-1})`});
    if(celda(h,'O'+tot)?.getElementsByTagNameNS('*','f').length)poner(h,'O'+tot,null);
    return tot;
  }
  await llenar(con,pagadas,false);
  await llenar(nop,no,true);
  // con pocas órdenes, la hoja debe caber en una sola página
  for(const[h,l]of[[con,pagadas],[nop,no]]){const ps=el(h.doc,'pageSetup');if(ps&&el(h.doc,'pageSetUpPr')?.getAttribute('fitToPage')==='1')ps.setAttribute('fitToHeight',l.length<=25?1:0)}
  for(const h of[con,nop])for(const f of els(sheetData(h),'f'))if(f.textContent.includes('#REF!'))poner(h,f.parentNode.getAttribute('r'),null);

  // Detalle de zonaje en el acta de recepción
  const cab=buscar(act,'A','FECHA'),sub=buscar(act,'A','SUB',cab);
  const zon=pagadas.filter(o=>o.kmFinal>0),n=Math.max(3,zon.length);
  await ajustarDetalle(act,cab+1,sub,n);
  for(let i=0;i<n;i++){
    const r=cab+1+i,o=zon[i];
    poner(act,'A'+r,o?serial(o.atencion):null);poner(act,'B'+r,o?num(o.orden):null);poner(act,'C'+r,o?o.cliente:null);poner(act,'D'+r,o?o.municipio:null);
    poner(act,'E'+r,'KM');poner(act,'F'+r,o?o.kmFinal:null);
  }
  poner(act,'F10',{f:`SUM(F${cab+1}:F${cab+n})`});

  // Resumen: cantidades por causal
  const tit=buscar(res,'A','CAUSAL'),tot=buscar(res,'A','TOTAL',tit);
  const bloque=(desde,hasta,lista,esSoporte,formulaUnica)=>{
    const causales=[...new Set(lista.map(o=>o.tipoTxt))].sort();
    if(!esSoporte){if(!formulaUnica)return;return}
    for(let r=desde;r<hasta;r++){const c=causales[r-desde];poner(res,'A'+r,c||null);poner(res,'B'+r,c?lista.filter(o=>o.tipoTxt===c).length:null);poner(res,'C'+r,c?{f:`B${r}/B${hasta}`}:null)}
  };
  const esSoporte=ordenes.some(o=>o.tipo==='soporte');
  bloque(tit+1,tot,pagadas,esSoporte);
  const tit2=buscar(res,'A','CAUSAL',tot),tot2=tit2?buscar(res,'A','TOTAL',tit2):0;
  if(tit2&&tot2){
    bloque(tit2+1,tot2,no,esSoporte);
    if(esSoporte){poner(res,'B'+tot2,{f:`SUM(B${tit2+1}:B${tot2-1})`});poner(res,'C'+tot2,{f:`IF(B${tot2}=0,0,1)`})}
  }
  if(esSoporte)poner(res,'C'+tot,{f:`IF(B${tot}=0,0,1)`});
  else for(const[a,b]of[[tit,tot],[tit2,tot2]])if(a&&b)for(let r=a+1;r<=b;r++){const c=celda(res,'C'+r),f=c&&el(c,'f');if(f){const base=f.textContent||`B${r}/B${b}`;poner(res,'C'+r,{f:`IFERROR(${base.replace(/^=?\+?/,'')},0)`})}}

  // Textos del período y fecha en las hojas visibles
  for(const h of[sol,act,con,nop,res]){
    for(const c of els(sheetData(h),'c')){
      if(el(c,'f'))continue;
      const v=valorC(L,c);
      if(typeof v==='string'){const nv=cambiarPeriodoTexto(v,p);if(nv!==v)poner(h,c.getAttribute('r'),nv)}
    }
  }
  poner(sol,'H5',serial(fechaActa));poner(act,'E6',serial(fechaActa));
  await quitarTablasDinamicas(L);
  await forzarRecalculo(L);
  return L.guardar();
}

/* ---------- Vista previa: dibuja las hojas del acta en pantalla ---------- */
function crearEvaluador(L){
  const memo=new Map(),mapas=new Map(),compartidas=new Map();
  const celdas=h=>{if(!mapas.has(h)){const m=new Map();for(const row of filas(h))for(const c of kids(row,'c')){m.set(c.getAttribute('r'),c);const f=el(c,'f');if(f&&f.getAttribute('t')==='shared'&&f.textContent)compartidas.set(h.nombre+'|'+f.getAttribute('si'),{f:f.textContent,en:refRC(c.getAttribute('r'))})}mapas.set(h,m)}return mapas.get(h)};
  const desplazar=(f,dr,dc)=>f.split(/("[^"]*")/).map((t,i)=>i%2?t:t.replace(RX_REF,(m,sh,a,c1,b,r1,c,c2,d,r2)=>(sh||'')+a+(a?c1:colS(colN(c1)+dc))+b+(b?r1:+r1+dr)+(c2?':'+c+(c?c2:colS(colN(c2)+dc))+d+(d?r2:+r2+dr):''))).join('');
  function valor(h,ref){
    const k=h.nombre+'!'+ref;if(memo.has(k))return memo.get(k);
    const c=celdas(h).get(ref);let v=null;
    if(c){
      const f=el(c,'f');
      if(c.hasAttribute('vm'))v=null;
      else if(!f)v=valorC(L,c);
      else{
        memo.set(k,0);
        let txt=f.textContent;
        if(!txt&&f.getAttribute('t')==='shared'){const m=compartidas.get(h.nombre+'|'+f.getAttribute('si'));if(m){const x=refRC(ref);txt=desplazar(m.f,x.r-m.en.r,x.c-m.en.c)}}
        try{v=txt.includes('[')?valorC(L,c):calcular(h,txt)}catch(e){v=valorC(L,c)??(e.message[0]==='#'?e.message:null)}
      }
    }
    memo.set(k,v);return v;
  }
  function calcular(h,formula){
    const tk=formula.match(/"(?:[^"]|"")*"|(?:'(?:[^']|'')+'!|[A-Za-z0-9_.]+!)?\$?[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?|\d+(?:\.\d+)?|[A-Za-z][A-Za-z0-9.]*(?=\()|<>|<=|>=|[-+*\/^&=<>(),]|\S/g)||[];
    let i=0;
    const num=v=>{if(Array.isArray(v))v=v[0];if(v==null||v==='')return 0;const n=+v;if(isNaN(n))throw new Error('#VALUE!');return n};
    const ver=t=>tk[i]===t&&(i++,true);
    const comparar=()=>{let a=unir();while(['=','<>','<','>','<=','>='].includes(tk[i])){const o=tk[i++],b=unir(),x=a??0,y=b??0;a=o==='='?x==y:o==='<>'?x!=y:o==='<'?x<y:o==='>'?x>y:o==='<='?x<=y:x>=y}return a};
    const unir=()=>{let a=sumar();while(ver('&'))a=String(a??'')+String(sumar()??'');return a};
    const sumar=()=>{let a=multiplicar();while(tk[i]==='+'||tk[i]==='-'){const o=tk[i++],b=multiplicar();a=o==='+'?num(a)+num(b):num(a)-num(b)}return a};
    const multiplicar=()=>{let a=potencia();while(tk[i]==='*'||tk[i]==='/'){const o=tk[i++],b=num(potencia());if(o==='/'&&!b)throw new Error('#DIV/0!');a=o==='*'?num(a)*b:num(a)/b}return a};
    const potencia=()=>{let a=unario();while(ver('^'))a=Math.pow(num(a),num(unario()));return a};
    const unario=()=>ver('-')?-num(unario()):ver('+')?unario():primario();
    const saltar=()=>{let n=0;while(i<tk.length){const t=tk[i];if(!n&&(t===','||t===')'))return;if(t==='(')n++;if(t===')')n--;i++}};
    function primario(){
      const t=tk[i++];
      if(t===undefined)throw new Error('#NAME?');
      if(t==='('){const v=comparar();ver(')');return v}
      if(t[0]==='"')return t.slice(1,-1).replace(/""/g,'"');
      if(/^\d+(\.\d+)?$/.test(t))return+t;
      if(tk[i]==='('){
        i++;const fn=t.toUpperCase();
        if(fn==='IF'){const c=comparar();ver(',');let v;if(num(c)){v=comparar();if(ver(','))saltar()}else{saltar();v=ver(',')?comparar():false}ver(')');return v}
        if(fn==='IFERROR'){const ini=i;let v;try{v=comparar();if(ver(','))saltar()}catch(e){i=ini;saltar();v=ver(',')?comparar():''}ver(')');return v}
        const args=[];while(tk[i]!==')'&&i<tk.length){args.push(comparar());if(!ver(','))break}ver(')');
        if(fn==='SUM')return args.flat().reduce((a,v)=>a+(typeof v==='number'?v:0),0);
        if(fn==='NOW'||fn==='TODAY')return serial(new Date());
        throw new Error('#NAME?');
      }
      const m=/^(?:(.+)!)?([^!]+)$/.exec(t),hh=m[1]?L.hoja(m[1].replace(/^'|'$/g,'').replace(/''/g,"'")):h;
      if(!hh||!/\d/.test(m[2]))throw new Error('#REF!');
      const[a,b]=m[2].replace(/\$/g,'').split(':');
      if(!b)return valor(hh,a);
      const p=refRC(a),q=refRC(b),out=[];
      for(let r=p.r;r<=q.r;r++)for(let c=p.c;c<=q.c;c++)out.push(valor(hh,colS(c)+r));
      return out;
    }
    const v=comparar();return Array.isArray(v)?v[0]:v;
  }
  return{valor,celdas};
}

const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function formato(v,id,codigo){
  if(v==null||v==='')return'';
  if(typeof v==='boolean')return v?'VERDADERO':'FALSO';
  if(typeof v!=='number')return String(v);
  const c=(codigo||'').replace(/\[[^\]]*\]/g,''),sinTexto=c.replace(/"[^"]*"|\\./g,''),dd=n=>String(n).padStart(2,'0');
  if((id>=14&&id<=22)||/[dy]/i.test(sinTexto)){
    const f=aFecha(v),corta=`${dd(f.getDate())}/${dd(f.getMonth()+1)}/${f.getFullYear()}`;
    if(/dddd/.test(c))return`${DIAS[f.getDay()]}, ${dd(f.getDate())} de ${MESES[f.getMonth()].toLowerCase()} de ${f.getFullYear()}`;
    return id===22||/h/i.test(sinTexto)?`${corta} ${dd(f.getHours())}:${dd(f.getMinutes())}`:corta;
  }
  const dec=id===2||id===4||id===10?2:((/0\.(0+)/.exec(c)||[])[1]||'').length;
  const n=(x,d)=>x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
  if(id===9||id===10||c.includes('%'))return n(v*100,id===9?0:dec)+'%';
  if(c.includes('$'))return v===0&&c.includes('_(')?'C$ -':(codigo.includes('$$')?'$':'C$')+n(v,dec);
  if(id===0&&!codigo)return String(Math.round(v*1e9)/1e9);
  return n(v,dec).replace(/,/g,id===3||id===4||c.includes('#,##')?',':'');
}

const INDEXADOS={8:'000000',9:'FFFFFF',10:'FF0000',11:'00FF00',12:'0000FF',13:'FFFF00',22:'C0C0C0',23:'808080',26:'FFFFCC',41:'CCFFFF',42:'CCFFCC',43:'FFFF99',44:'99CCFF',47:'FFCC99',55:'969696',64:'000000'};
async function leerEstilos(L){
  const st=await L.xml('xl/styles.xml'),th=await L.xml('xl/theme/theme1.xml');
  const tema=th?Array.from(el(th,'clrScheme').children).map(x=>{const k=x.firstElementChild;return k.getAttribute('lastClr')||k.getAttribute('val')}):[];
  [tema[0],tema[1],tema[2],tema[3]]=[tema[1],tema[0],tema[3],tema[2]];
  const color=n=>{
    if(!n)return null;let h=n.getAttribute('rgb')?.slice(-6);
    if(!h&&n.hasAttribute('theme'))h=tema[+n.getAttribute('theme')];
    if(!h&&n.hasAttribute('indexed'))h=INDEXADOS[+n.getAttribute('indexed')];
    if(!h)return null;const t=+(n.getAttribute('tint')||0);
    return'#'+[0,2,4].map(i=>{let x=parseInt(h.substr(i,2),16);x=t<0?x*(1+t):x+(255-x)*t;return Math.round(x).toString(16).padStart(2,'0')}).join('');
  };
  const lista=(a,b)=>{const p=el(st,a);return p?kids(p,b):[]};
  const nf={};lista('numFmts','numFmt').forEach(x=>nf[x.getAttribute('numFmtId')]=x.getAttribute('formatCode'));
  const fonts=lista('fonts','font'),fills=lista('fills','fill'),borders=lista('borders','border'),xfs=lista('cellXfs','xf'),memo={};
  const activo=(f,t)=>{const x=el(f,t);return!!x&&x.getAttribute('val')!=='0'&&x.getAttribute('val')!=='none'};
  return s=>{
    if(memo[s])return memo[s];
    const x=xfs[s]||xfs[0],f=fonts[+x.getAttribute('fontId')||0],p=el(fills[+x.getAttribute('fillId')||0],'patternFill'),b=borders[+x.getAttribute('borderId')||0],al=el(x,'alignment'),id=+x.getAttribute('numFmtId')||0;
    const borde=lado=>{const n=kids(b,lado)[0],e=n?.getAttribute('style');return e?`${e==='thick'?3:e==='medium'?2:1}px ${e==='double'?'double':/dash|dot|hair/.test(e)?'dashed':'solid'} ${color(el(n,'color'))||'#000'}`:null};
    return memo[s]={id,codigo:nf[id],negrita:activo(f,'b'),cursiva:activo(f,'i'),subrayado:activo(f,'u'),tam:+(el(f,'sz')?.getAttribute('val')||11),letra:el(f,'name')?.getAttribute('val')||'Calibri',color:color(el(f,'color')),
      fondo:p&&p.getAttribute('patternType')==='solid'?color(el(p,'fgColor')):null,
      bordes:{left:borde('left'),right:borde('right'),top:borde('top'),bottom:borde('bottom')},
      h:al?.getAttribute('horizontal'),v:al?.getAttribute('vertical'),ajustar:al?.getAttribute('wrapText')==='1'};
  };
}

async function dibujarHoja(L,h,estilo,ev){
  const celdas=ev.celdas(h),idx=L.hojas.indexOf(h);
  const area=els(L.wb,'definedName').find(d=>d.getAttribute('name')==='_xlnm.Print_Area'&&+d.getAttribute('localSheetId')===idx);
  let r1=1,c1=1,r2=1,c2=1;
  const m=area&&/!\$?([A-Z]+)\$?(\d+):\$?([A-Z]+)\$?(\d+)/.exec(area.textContent);
  if(m){c1=colN(m[1]);r1=+m[2];c2=colN(m[3]);r2=+m[4]}
  else for(const[ref,c]of celdas)if(el(c,'v')||el(c,'f')||el(c,'is')){const x=refRC(ref);r2=Math.max(r2,x.r+4);c2=Math.max(c2,x.c)}
  const fmt=el(h.doc,'sheetFormatPr'),anchoDef=+(fmt?.getAttribute('defaultColWidth')||8.43),altoDef=+(fmt?.getAttribute('defaultRowHeight')||15);
  const cols=els(h.doc,'col'),rows=new Map(filas(h).map(x=>[+x.getAttribute('r'),x]));
  const ancho=c=>{const d=cols.find(x=>+x.getAttribute('min')<=c&&+x.getAttribute('max')>=c);if(d?.getAttribute('hidden')==='1')return 0;return Math.floor((d?+d.getAttribute('width'):anchoDef)*7+5)};
  const alto=r=>{const d=rows.get(r);if(d?.getAttribute('hidden')==='1')return 0;return Math.round(+(d?.getAttribute('ht')||altoDef)*4/3)};
  const X=[0,0],Y=[0,0];
  for(let c=1;c<=c2+30;c++)X[c+1]=X[c]+ancho(c);
  for(let r=1;r<=r2+60;r++)Y[r+1]=Y[r]+alto(r);
  const ox=X[c1],oy=Y[r1],W=X[c2+1]-ox,H=Y[r2+1]-oy;
  const unidas=new Map(),tapadas=new Set(),zona=new Map();
  for(const mc of els(h.doc,'mergeCell')){
    const[a,b]=mc.getAttribute('ref').split(':').map(refRC);unidas.set(colS(a.c)+a.r,b);
    for(let r=a.r;r<=b.r;r++)for(let c=a.c;c<=b.c;c++){zona.set(colS(c)+r,[a,b]);if(r!==a.r||c!==a.c)tapadas.add(colS(c)+r)}
  }
  const hoja=document.createElement('div');hoja.className='hoja';hoja.style.cssText=`width:${W}px;height:${H}px`;
  const caja=(x,y,w,a,css,cls)=>{const d=document.createElement('div');if(cls)d.className=cls;d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${a}px;${css}`;hoja.appendChild(d);return d};
  const textos=[];
  for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){
    const ref=colS(c)+r,x=celdas.get(ref);if(!x)continue;
    const s=estilo(+x.getAttribute('s')||0),fin=unidas.get(ref),px=X[c]-ox,py=Y[r]-oy;
    const w=tapadas.has(ref)||!fin?ancho(c):X[Math.min(fin.c,c2)+1]-X[c],a=tapadas.has(ref)||!fin?alto(r):Y[Math.min(fin.r,r2)+1]-Y[r];
    if(!w||!a)continue;
    if(s.fondo&&!tapadas.has(ref))caja(px,py,w,a,`background:${s.fondo}`);
    // dentro de una celda combinada solo se dibuja el borde exterior
    const z=zona.get(ref),fuera=l=>!z||(l==='left'?c===z[0].c:l==='right'?c===z[1].c:l==='top'?r===z[0].r:r===z[1].r);
    const bd=Object.entries(s.bordes).filter(([l,v])=>v&&fuera(l)).map(([l,v])=>`border-${l}:${v}`).join(';');
    if(bd)caja(px,py,ancho(c),alto(r),bd);
    if(tapadas.has(ref))continue;
    const v=ev.valor(h,ref),t=formato(v,s.id,s.codigo);
    if(t!=='')textos.push({px,py,w,a,s,t,num:typeof v==='number'});
  }
  for(const{px,py,w,a,s,t,num}of textos){
    const hz=s.h==='center'||s.h==='centerContinuous'?'center':s.h==='right'||(!s.h&&num)?'flex-end':'flex-start';
    const d=caja(px,py,w,a,`display:flex;justify-content:${hz};align-items:${s.v==='top'?'flex-start':s.v==='center'?'center':'flex-end'};padding:0 2px;line-height:1.15;font:${s.cursiva?'italic ':''}${s.negrita?'700':'400'} ${s.tam*4/3}px '${s.letra.replace(/['";]/g,'')}',Arial,sans-serif;color:${s.color||'#000'};${s.subrayado?'text-decoration:underline;':''}${s.ajustar||num?'overflow:hidden':''}`);
    const span=document.createElement('span');span.textContent=t;
    span.style.cssText=s.ajustar?`white-space:pre-wrap;text-align:${hz==='center'?'center':'left'};width:100%`:'white-space:pre';
    d.appendChild(span);
  }
  // logos, firmas y cuadros de texto
  const rels=await L.xml(relsDe(h.path));
  const dib=rels&&els(rels,'Relationship').find(r=>r.getAttribute('Type').endsWith('/drawing'));
  if(dib){
    const ruta1=ruta(h.path.replace(/\/[^/]+$/,''),dib.getAttribute('Target')),dr=await L.xml(ruta1),dRels=await L.xml(relsDe(ruta1));
    const punto=n=>({x:X[+el(n,'col').textContent+1]+el(n,'colOff').textContent/9525-ox,y:Y[+el(n,'row').textContent+1]+el(n,'rowOff').textContent/9525-oy});
    for(const an of Array.from(dr.getElementsByTagNameNS('*','*')).filter(n=>/^(twoCell|oneCell)Anchor$/.test(n.localName))){
      const de=el(an,'from');if(!de)continue;
      const p=punto(de),hasta=kids(an,'to')[0],ext=kids(an,'ext')[0];
      const q=hasta?punto(hasta):{x:p.x+(ext?ext.getAttribute('cx')/9525:0),y:p.y+(ext?ext.getAttribute('cy')/9525:0)};
      if(!(p.x<W&&p.y<H))continue;
      const w=q.x-p.x,a=q.y-p.y;
      for(const pic of els(an,'pic')){
        const blip=el(pic,'blip'),rid=blip&&(blip.getAttribute('r:embed')),rel=rid&&els(dRels,'Relationship').find(r=>r.getAttribute('Id')===rid);
        if(!rel||el(pic,'cNvPr')?.getAttribute('hidden')==='1')continue;
        const f=L.zip.file(ruta(ruta1.replace(/\/[^/]+$/,''),rel.getAttribute('Target')));if(!f)continue;
        const ext2=f.name.split('.').pop().toLowerCase();if(!['png','jpeg','jpg','gif'].includes(ext2))continue;
        const img=document.createElement('img');img.alt='';img.src=`data:image/${ext2==='jpg'?'jpeg':ext2};base64,${await f.async('base64')}`;
        img.style.cssText=`position:absolute;left:${p.x}px;top:${p.y}px;width:${w}px;height:${a}px`;hoja.appendChild(img);
      }
      for(const sp of els(an,'sp')){
        const cuerpo=el(sp,'txBody');if(!cuerpo||el(sp,'cNvPr')?.getAttribute('hidden')==='1')continue;
        const d=caja(p.x,p.y,w,a,'overflow:visible;padding:2px 4px;line-height:1.15;color:#000');
        for(const par of els(cuerpo,'p')){
          const linea=document.createElement('div'),al=el(par,'pPr')?.getAttribute('algn');
          linea.style.cssText=`white-space:pre-wrap;min-height:1em;text-align:${al==='ctr'?'center':al==='r'?'right':'left'}`;
          for(const run of els(par,'r')){
            const pr=el(run,'rPr'),sp2=document.createElement('span');sp2.textContent=el(run,'t')?.textContent||'';
            sp2.style.cssText=`font:${pr?.getAttribute('i')==='1'?'italic ':''}${pr?.getAttribute('b')==='1'?700:400} ${(+(pr?.getAttribute('sz')||1100))/75}px Arial,sans-serif;${pr?.getAttribute('u')==='sng'?'text-decoration:underline':''}`;
            linea.appendChild(sp2);
          }
          d.appendChild(linea);
        }
      }
    }
  }
  return{nodo:hoja,ancho:W,alto:H};
}

async function vistaPrevia(buf){
  const L=await Libro.abrir(buf),estilo=await leerEstilos(L),ev=crearEvaluador(L);
  for(const h of L.hojas)ev.celdas(h);
  const out=[];
  for(const h of L.hojas.filter(h=>!h.oculta))out.push({nombre:h.nombre,...await dibujarHoja(L,h,estilo,ev)});
  return out;
}
