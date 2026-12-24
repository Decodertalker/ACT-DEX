const PLANTILLA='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zgMttTQtVW+Egld6TEvVG6HgrR7TUvVGKHixx7RUvREK3u0xLVVvhILXe0xL1Ruh4A0f01L1Rih4yce0VL0RCt7zMS1VbxEFLbU0LVVvhMK319zra822Q0stTUvVG6HAdtNS9UYosN20VL0RCmw3LVVvhALbTUvVG6HAdtNS9UYosN20VL0RCmw3LVVvEYUvaro3NVu8qonvarqXNdu8rYmva7r3NZttxzc23SubLd7ZxJc23VubLV7bxPc23YubLd7cxFc33bubLV7exLc33eubLd7fxBc43RucLV7hxHc43UuczS21hJZampaqN0KB7aal6o1QYLtpqXojFL6f7F5QbrYdWmppWqreCAW2m5aqN0KB7aal6o1QYLtpqXojFNhuWqreCAW2m5aqt4iCllqalqo3QoHtpqXqjVBgu2mpeiMU2G5aqt4IhS/kuzfym22Hllqalqo3QoHtpqXqjVBgu2mpeiMU2G5aqt4IBbablqq3iIKWWpqWqjdCge2mpeqNUGC7aal6IxTYblqq3ggFtpuWqjdC4QkU7giKZtuhpZampeqNUGC7aal6IxTYblqq3ggFtpuWqreIgpZampaqN0KB7aal6o1QYLtpqXojFNhuWqreCAW2m5aqN0KB7aal6o1QeOSKO3Ol2XZoqaVpqXojFNhuWqreCAW2m5aqt4iCllqalqo3QoHtpqXqjVBgu2mpeiMU2G5aqt4IBbablqo3QoHtpqXqjVBgu2mpeiMUnjHkDhlqth1aamlaqt4IBbablqq3iIKWWpqWqjdCge2mpeqNUGC7aal6IxTYblqq3ggFtpuWqjdCge2mpeqNUGC7aal6IxTYblqq3giFh2q5U7WabYeWWpqWqreIgpZampaqN0KB7aal6o1QYLtpqXojFNhuWqreCAW2m5aqN0KB7aal6o1QYLtpqXojFNhuWqreCAW2m5aqN0LhKXLuGLkW58jhQXLuJLnmo+SgpVampeqNUHCcnGmpeiMUnChnWqreCAWHypmWqjdCwblypqXqjVBwtJxpqXojFJwuZ1qq3ggFB8yZlqo3QsEZc6al6i2ioKVWpqXqjVB4cqI7OrHZdmiplWmpeiMU2G5aqt4IBbablqo3QoHtpqXqjVBgu2mpeiMU2G5aqt4IBbablqo3QoHtpqXqLaKgpVampeqNUGC7aal6IxQeFerOCm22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';
/* ---------- Google Drive como almacenamiento compartido ----------
   Cada clave (soporte, cambio, reinc, opex) es un archivo "lgb-<clave>.json" en el Drive de quien creó los datos.
   Con el permiso drive.file la app solo ve los archivos que creó o que la persona eligió con el selector. */
const G_ON=!!(window.NUBE&&NUBE.googleClientId);
const G_SCOPE='https://www.googleapis.com/auth/drive.file openid email';
const gIds={};                 // clave -> id de archivo
let gTok=null,gCli=null;
const gCargarScript=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('No se pudo cargar '+src));document.head.appendChild(s)});
function gPedirToken(silencioso){return new Promise(async(ok,no)=>{
  try{await gCargarScript('https://accounts.google.com/gsi/client')}catch(e){return no(e)}
  const t=setTimeout(()=>no(new Error('tiempo')),silencioso?5000:120000);
  gCli=google.accounts.oauth2.initTokenClient({client_id:NUBE.googleClientId,scope:G_SCOPE,
    callback:r=>{clearTimeout(t);if(r.error)return no(new Error(r.error));gTok={access:r.access_token,exp:Date.now()+(r.expires_in-120)*1000,email:(lsGet('g-tok')||{}).email||''};lsSet('g-tok',gTok);ok()},
    error_callback:e=>{clearTimeout(t);no(new Error(e.type||'cancelado'))}});
  gCli.requestAccessToken({prompt:silencioso?'':'select_account'});
})}
async function gCorreo(){try{const r=await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+gTok.access}});const j=await r.json();gTok.email=j.email||'';lsSet('g-tok',gTok);yoEmail=gTok.email}catch(e){}}
async function gAsegurar(){
  if(gTok&&Date.now()<gTok.exp)return;
  await gPedirToken(true);await gCorreo();
}
async function gApi(url,op={}){
  await gAsegurar();
  const h={Authorization:'Bearer '+gTok.access,...(op.headers||{})};
  let r=await fetch(url,{...op,headers:h});
  if(r.status===401){gTok=null;await gAsegurar();h.Authorization='Bearer '+gTok.access;r=await fetch(url,{...op,headers:h})}
  return r;
}
async function gListar(){
  const q=encodeURIComponent("name contains 'lgb-' and trashed=false");
  const r=await gApi(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,version)&pageSize=100`);
  if(!r.ok)throw new Error('http '+r.status);
  const out={};
  for(const f of (await r.json()).files){const m=/^lgb-(.+)\.json$/.exec(f.name);if(m)out[m[1]]={id:f.id,version:f.version}}
  return out;
}
async function gPuerta(){
  gTok=lsGet('g-tok');yoEmail=gTok?.email||'';
  if(gTok&&Date.now()<gTok.exp){await gInicioArchivos();return}
  try{await gPedirToken(true);await gCorreo()}
  catch(e){await gPantallaLogin()}
  await gInicioArchivos();
}
function gPantallaLogin(){return new Promise(ok=>{
  const d=document.createElement('div');d.id='login';
  d.innerHTML=`<form><h2>Actas LGB · Zona Norte</h2><p>Entra con tu cuenta de Google para ver los datos compartidos.</p><div id="lgM"></div><button>Entrar con Google</button></form>`;
  document.body.appendChild(d);
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const m=d.querySelector('#lgM');m.textContent='Esperando a Google…';
    try{await gPedirToken(false);await gCorreo();d.remove();ok()}catch(x){m.textContent=(navigator.onLine?'':'Sin internet. ')+'No se pudo entrar ('+x.message+').'}};
})}
/* Primera vez en esta cuenta: ¿crear los datos o conectar los que ya compartieron? */
async function gInicioArchivos(){
  let f;try{f=await gListar()}catch(e){return}
  for(const k in f)gIds[k]=f[k].id;
  if(Object.keys(f).length||lsGet('g-decidido'))return;
  await new Promise(ok=>{
    const d=document.createElement('div');d.id='login';
    d.innerHTML=`<form><h2>Datos compartidos</h2><p>Esta cuenta aún no tiene archivos de Actas LGB.</p>
    <button type="button" id="gNuevo">Soy la primera persona: crear datos nuevos</button>
    <button type="button" class="sec" id="gElegir">Ya existen: elegir los archivos que me compartieron</button><div id="lgM"></div></form>`;
    document.body.appendChild(d);
    d.querySelector('#gNuevo').onclick=()=>{lsSet('g-decidido',1);d.remove();ok()};
    d.querySelector('#gElegir').onclick=async()=>{const m=d.querySelector('#lgM');
      try{await gElegirArchivos();const f2=await gListar();for(const k in f2)gIds[k]=f2[k].id;if(!Object.keys(f2).length){m.textContent='No elegiste ningún archivo lgb-….json.';return}lsSet('g-decidido',1);d.remove();ok()}
      catch(x){m.textContent=x.message}};
  });
}
/* Selector de Google Drive: da permiso a la app sobre archivos que otra persona compartió */
async function gElegirArchivos(){
  if(!NUBE.googleApiKey||!NUBE.googleAppId)throw new Error('Falta googleApiKey / googleAppId en config.js');
  await gAsegurar();await gCargarScript('https://apis.google.com/js/api.js');
  await new Promise(ok=>gapi.load('picker',ok));
  await new Promise(ok=>{
    const v=new google.picker.DocsView(google.picker.ViewId.DOCS).setIncludeFolders(false).setQuery('lgb-').setOwnedByMe(false);
    new google.picker.PickerBuilder().addView(v).enableFeature(google.picker.Feature.MULTISELECT_ENABLED)
      .setOAuthToken(gTok.access).setDeveloperKey(NUBE.googleApiKey).setAppId(NUBE.googleAppId)
      .setCallback(d=>{if(d.action==='picked'||d.action==='cancel')ok()}).build().setVisible(true);
  });
}
async function gLeer(k){
  for(let i=0;i<3;i++){
    if(!gIds[k]){const f=await gListar();for(const x in f)gIds[x]=f[x].id}
    if(!gIds[k]){delete vers[k];return undefined}
    const id=gIds[k];
    const v1=await(await gApi(`https://www.googleapis.com/drive/v3/files/${id}?fields=version`)).json();
    const r=await gApi(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`);
    if(!r.ok)throw new Error('http '+r.status);
    const txt=await r.text();
    const v2=await(await gApi(`https://www.googleapis.com/drive/v3/files/${id}?fields=version`)).json();
    if(v1.version===v2.version){vers[k]=v2.version;return revivir(txt)}
  }
  throw new Error('inestable');
}
async function gEscribir(k,v){
  const cuerpo=serializar(v);let r;
  const conflicto=()=>{const e=new Error('conflicto');e.conflicto=true;return e};
  if(gIds[k]){
    const a=await gApi(`https://www.googleapis.com/drive/v3/files/${gIds[k]}?fields=version`);
    if(!a.ok)throw new Error('http '+a.status);
    if((await a.json()).version!==vers[k])throw conflicto();
    r=await gApi(`https://www.googleapis.com/upload/drive/v3/files/${gIds[k]}?uploadType=media&fields=id,version`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:cuerpo});
  }else{
    const f=await gListar();if(f[k]){gIds[k]=f[k].id;throw conflicto()}
    const lim='lgb'+Math.random().toString(36).slice(2);
    const cab=JSON.stringify({name:`lgb-${k}.json`,mimeType:'application/json'});
    r=await gApi('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,version',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+lim},
      body:`--${lim}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${cab}\r\n--${lim}\r\nContent-Type: application/json\r\n\r\n${cuerpo}\r\n--${lim}--`});
  }
  if(!r.ok)throw new Error('http '+r.status);
  const j=await r.json();gIds[k]=j.id;vers[k]=j.version;
}
async function gCambiosAjenos(){
  try{const f=await gListar();for(const k in f)if(!LOCAL_SOLO.includes(k)&&vers[k]!==undefined&&vers[k]!==f[k].version){avisoNube('Otra persona actualizó datos ('+k+'). Actualiza para verlos.');return}}catch(e){}
}
function gSalir(){lsSet('g-tok',null);lsSet('g-decidido',null);try{google.accounts.oauth2.revoke(gTok?.access)}catch(e){}gTok=null;location.reload()}

/* ---------- Usuarios: compartir/quitar acceso a los archivos de datos ---------- */
const gArchivos=()=>Object.values(gIds);
async function gPermisos(id){
  const r=await gApi(`https://www.googleapis.com/drive/v3/files/${id}/permissions?fields=permissions(id,emailAddress,role,displayName)`);
  if(!r.ok)throw new Error('http '+r.status);return (await r.json()).permissions||[];
}
async function pintarUsuarios(){
  const L=$('uLista');L.textContent='Cargando…';
  try{
    const ids=gArchivos();if(!ids.length){L.textContent='Todavía no hay archivos de datos. Carga primero las actas base.';return}
    const m={};
    for(const id of ids)for(const p of await gPermisos(id)){const c=(p.emailAddress||'').toLowerCase();if(!c)continue;(m[c]=m[c]||{rol:p.role,nombre:p.displayName||'',ps:[]}).ps.push({id,pid:p.id})}
    const f=Object.entries(m);
    L.innerHTML='<table><tr><th>Correo</th><th>Rol</th><th></th></tr>'+f.map(([c,u])=>`<tr><td>${esc(c)}${u.nombre?' · '+esc(u.nombre):''}</td><td>${u.rol==='owner'?'Dueño':u.rol==='writer'?'Editor':esc(u.rol)}</td><td>${u.rol==='owner'?'':`<button class="sec" data-q="${esc(c)}">Quitar</button>`}</td></tr>`).join('')+'</table>';
    L.querySelectorAll('[data-q]').forEach(b=>b.onclick=async()=>{
      const c=b.dataset.q;if(!confirm('¿Quitar el acceso de '+c+'?'))return;
      try{for(const x of m[c].ps){const r=await gApi(`https://www.googleapis.com/drive/v3/files/${x.id}/permissions/${x.pid}`,{method:'DELETE'});if(!r.ok&&r.status!==404)throw new Error('http '+r.status)}pintarUsuarios()}
      catch(e){aviso('uMsg','No se pudo quitar: '+e.message+'. Solo el dueño puede hacerlo.')}});
  }catch(e){L.textContent='';aviso('uMsg','No se pudo leer la lista: '+e.message)}
}
async function agregarUsuario(){
  const c=$('uCorreo').value.trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c))return aviso('uMsg','Escribe un correo válido.');
  const ids=gArchivos();if(!ids.length)return aviso('uMsg','Todavía no hay archivos de datos. Carga primero las actas base.');
  aviso('uMsg','Compartiendo…','ok');
  try{
    for(const id of ids){
      const r=await gApi(`https://www.googleapis.com/drive/v3/files/${id}/permissions?sendNotificationEmail=true`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'writer',type:'user',emailAddress:c})});
      if(!r.ok)throw new Error(r.status===403?'solo el dueño de los archivos puede compartirlos':'http '+r.status);
    }
    $('uCorreo').value='';aviso('uMsg','Listo: '+esc(c)+' ya tiene acceso. Pídele que entre a la app con esa cuenta de Google y elija "Ya existen".','ok');pintarUsuarios();
  }catch(e){aviso('uMsg','No se pudo agregar: '+esc(e.message))}
}
/* ---------- Nube (Supabase): datos compartidos entre equipos, navegadores y teléfonos ---------- */
const NUBE_ON=!!(window.NUBE&&((NUBE.url&&NUBE.clave)||NUBE.googleClientId));
const LOCAL_SOLO=['meta'];            // claves que no se sincronizan
const vers={};                         // versión conocida de cada clave en la nube
let sesion=null,pendientes=new Set(),yoEmail='';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const b64de=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64en=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
function serializar(v){return JSON.stringify(v,function(k,x){const o=this[k];
  if(o instanceof ArrayBuffer)return{$ab:b64en(new Uint8Array(o))};
  if(o instanceof Uint8Array)return{$u8:b64en(o)};
  return x})}
function revivir(s){return JSON.parse(s,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?(x.$ab!==undefined?b64de(x.$ab).buffer:x.$u8!==undefined?b64de(x.$u8):x):x)}

async function api(ruta,op={}){
  const h={apikey:NUBE.clave,'Content-Type':'application/json',...(op.headers||{})};
  if(sesion)h.Authorization='Bearer '+sesion.access;
  const r=await fetch(NUBE.url.replace(/\/$/,'')+ruta,{...op,headers:h});
  return r;
}
async function renovar(){
  if(!sesion?.refresh)return false;
  try{const r=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:sesion.refresh})});
    if(!r.ok)return false;guardarSesion(await r.json());return true}catch(e){return null}
}
function guardarSesion(j){sesion={access:j.access_token,refresh:j.refresh_token,exp:Date.now()+(j.expires_in-60)*1000,email:j.user?.email||sesion?.email||''};yoEmail=sesion.email;lsSet('sb-sesion',sesion)}
async function conSesion(ruta,op){
  if(sesion&&Date.now()>sesion.exp)await renovar();
  let r=await api(ruta,op);
  if(r.status===401&&await renovar())r=await api(ruta,op);
  return r;
}
async function iniciar(email,clave){
  const r=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password:clave})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error_description==='Invalid login credentials'||j.msg==='Invalid login credentials'?'Correo o contraseña incorrectos.':(j.error_description||j.msg||'No se pudo iniciar sesión.'));
  guardarSesion(j);
}
function salirNube(){if(G_ON)return gSalir();lsSet('sb-sesion',null);sesion=null;location.reload()}
async function cambiarClave(nueva){
  const r=await conSesion('/auth/v1/user',{method:'PUT',body:JSON.stringify({password:nueva})});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.msg||j.error_description||'No se pudo cambiar la contraseña.')}
}

/* pantalla de acceso */
function pantallaLogin(){return new Promise(ok=>{
  const d=document.createElement('div');d.id='login';
  d.innerHTML=`<form><h2>Actas LGB · Zona Norte</h2><p>Inicia sesión para ver los datos compartidos.</p>
  <label>Correo<input id="lgE" type="email" autocomplete="username" required></label>
  <label>Contraseña<input id="lgP" type="password" autocomplete="current-password" required></label>
  <div id="lgM"></div><button>Entrar</button></form>`;
  document.body.appendChild(d);
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const m=d.querySelector('#lgM');m.textContent='Entrando…';
    try{await iniciar(d.querySelector('#lgE').value.trim(),d.querySelector('#lgP').value);d.remove();ok()}
    catch(x){m.textContent=(navigator.onLine?'':'Sin internet. ')+x.message}};
})}
const puerta=(async()=>{
  if(!NUBE_ON)return;
  if(G_ON)return gPuerta();
  sesion=lsGet('sb-sesion');
  if(sesion){yoEmail=sesion.email;
    if(Date.now()>sesion.exp){const r=await renovar();if(r===false){sesion=null;lsSet('sb-sesion',null)}}} // r===null: sin internet, se sigue con caché
  if(!sesion)await pantallaLogin();
})();

/* lectura/escritura de claves */
async function nubeLeer(k){
  if(G_ON)return gLeer(k);
  const r=await conSesion('/rest/v1/datos?select=v,ver&k=eq.'+encodeURIComponent(k));
  if(!r.ok)throw new Error('http '+r.status);
  const a=await r.json();
  if(!a.length){delete vers[k];return undefined}
  vers[k]=a[0].ver;return revivir(a[0].v);
}
async function nubeEscribir(k,v){
  if(G_ON)return gEscribir(k,v);
  const cuerpo=serializar(v);let r;
  if(vers[k]===undefined)r=await conSesion('/rest/v1/datos',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify({k,v:cuerpo})});
  else r=await conSesion('/rest/v1/datos?k=eq.'+encodeURIComponent(k)+'&ver=eq.'+vers[k],{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({v:cuerpo,ver:vers[k]+1})});
  if(r.status===409||(r.ok&&!(await r.clone().json()).length)){const e=new Error('conflicto');e.conflicto=true;throw e}
  if(!r.ok)throw new Error('http '+r.status);
  vers[k]=(await r.json())[0].ver;
}
async function sincronizarPendientes(){
  for(const k of[...pendientes]){
    try{await nubeEscribir(k,mem[k]);pendientes.delete(k)}catch(e){if(e.conflicto){pendientes.delete(k);avisoNube('Otra persona cambió "'+k+'" mientras no tenías conexión. Se descartó tu cambio local; recarga la página.',true)}else break}
  }
  estadoNube();
}
addEventListener('online',()=>{if(NUBE_ON)sincronizarPendientes()});

/* avisos y estado */
function avisoNube(t,fuerte){
  let b=document.getElementById('bannerNube');
  if(!b){b=document.createElement('div');b.id='bannerNube';document.body.insertBefore(b,document.body.firstChild)}
  b.innerHTML=`<span>${esc(t)}</span><button id="bnR">Actualizar</button>`;b.hidden=false;
  b.querySelector('#bnR').onclick=()=>location.reload();
}
function estadoNube(){
  const e=document.getElementById('estNube');if(!e)return;
  e.textContent=pendientes.size?'⚠ Sin sincronizar ('+pendientes.size+')':(navigator.onLine?'☁ '+yoEmail:'Sin internet');
}
async function hayCambiosAjenos(){
  if(G_ON){if(!pendientes.size&&gTok&&Date.now()<gTok.exp)gCambiosAjenos();return}
  if(!NUBE_ON||!sesion||pendientes.size)return;
  try{const r=await conSesion('/rest/v1/datos?select=k,ver');if(!r.ok)return;
    for(const f of await r.json())if(!LOCAL_SOLO.includes(f.k)&&vers[f.k]!==undefined&&vers[f.k]!==f.ver){avisoNube('Otra persona actualizó datos ('+f.k+'). Actualiza para verlos.');return}}catch(e){}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)hayCambiosAjenos()});
setInterval(hayCambiosAjenos,60000);
const $=id=>document.getElementById(id);
let base={},ordenes=[],bloques=[];
let mem={};
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('actas-lgb',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function cacheGet(k){try{const d=await db();return await new Promise((ok,no)=>{const r=d.transaction('k').objectStore('k').get(k);r.onsuccess=()=>ok(r.result);r.onerror=no})}catch(e){return mem[k]}}
async function cachePut(k,v){try{const d=await db();await new Promise((ok,no)=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=ok;t.onerror=no})}catch(e){aviso('msgBase','No se pudo guardar en este navegador; los archivos durarán solo hasta cerrar.')}}
async function guardar(k,v){
  mem[k]=v;marcarCambio(k);await cachePut(k,v);
  if(!NUBE_ON||LOCAL_SOLO.includes(k))return;
  await puerta;
  try{await nubeEscribir(k,v);pendientes.delete(k)}
  catch(e){
    if(e.conflicto){avisoNube('Otra persona modificó estos datos al mismo tiempo. Actualiza la página y repite tu último cambio.',true);return}
    pendientes.add(k);aviso('msgBase','Sin conexión con el servidor: el cambio quedó solo en este equipo y se enviará al volver el internet.')
  }
  estadoNube();
}
async function cargar(k){
  if(!NUBE_ON||LOCAL_SOLO.includes(k))return cacheGet(k);
  await puerta;
  try{
    const v=await nubeLeer(k);
    if(v!==undefined){await cachePut(k,v);return v}
    const local=await cacheGet(k);          // la nube no tiene nada: se sube lo que había en este navegador
    if(local!==undefined)guardar(k,local);
    return local;
  }catch(e){return cacheGet(k)}              // sin internet: se usa la copia local
}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function aviso(id,t,cls='aviso'){$(id).innerHTML=t?`<div class="${cls}">${t}</div>`:''}
function enlace(nombre,bytes){const a=document.createElement('a');a.className='btn sec';a.download=nombre;a.href=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));a.textContent='⬇ '+nombre;return a}

async function pintarBase(){
  for(const[k,id,t]of[['soporte','cSop','Acta soporte'],['cambio','cCam','Acta cambio equipo'],['reinc','cRei','Reincidencias']]){
    $(id).textContent=(base[k]?'✓ ':'✗ ')+t;$(id).className='chip '+(base[k]?'ok':'mal');$(id).title=base[k]?.nombre||'';
  }
  $('bajarRei').disabled=!base.reinc;
  if(base.reinc){bloques=bloquesHistorial(await Libro.abrir(base.reinc.datos));if(bloques.length){const u=bloques.reduce((a,b)=>b.p.clave>a.p.clave?b:a);$('cRei').textContent+=' (hasta '+etiqueta(u.p)+')'}}
}
$('fBase').onchange=async e=>{
  const errores=[];
  for(const f of e.target.files){
    try{
      const datos=new Uint8Array(await f.arrayBuffer()),L=await Libro.abrir(datos);
      let k=null;
      if(L.hoja('CONSOLID. TRABAJOS')&&L.hoja('ACTA DE RECEPCION'))k=/CAMBIO/.test(norm(leer(L.hoja('ACTA DE RECEPCION'),'A4')))?'cambio':'soporte';
      else if(bloquesHistorial(L).length)k='reinc';
      if(!k){errores.push(esc(f.name)+': no lo reconozco como acta ni como control de reincidencias.');continue}
      base[k]={nombre:f.name.replace(/#U([0-9a-f]{4})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))),datos};await guardar(k,base[k]);
    }catch(x){errores.push(esc(f.name)+': '+esc(x.message))}
  }
  aviso('msgBase',errores.join('<br>'));await pintarBase();e.target.value='';revisar();
};
$('bajarRei').onclick=()=>{const a=enlace(base.reinc.nombre,base.reinc.datos);a.click()};
$('plantilla').onclick=()=>{enlace('Plantilla datos del periodo.xlsx',Uint8Array.from(atob(PLANTILLA),c=>c.charCodeAt(0))).click()};

const elegido=()=>periodo(+$('pA').value,+$('pM').value,+$('pN').value);
$('fDatos').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    ordenes=await leerDatos(new Uint8Array(await f.arrayBuffer()));
    if(!ordenes.length)throw new Error('El archivo no tiene órdenes.');
    $('nomDatos').textContent=f.name+' · '+ordenes.length+' órdenes';
    const cuenta={};ordenes.forEach(o=>{if(o.atencion){const k=periodoDeFecha(o.atencion).clave;cuenta[k]=(cuenta[k]||0)+1}});
    const top=Object.keys(cuenta).sort((a,b)=>cuenta[b]-cuenta[a])[0];
    if(top){const p=periodoDeClave(+top);$('pN').value=p.n;$('pM').value=p.mes;$('pA').value=p.anio}
    aviso('msgDatos','');revisar();
  }catch(x){ordenes=[];$('s3').hidden=true;aviso('msgDatos',esc(x.message))}
  e.target.value='';
};

let salida=null,turno=0,hojas=[],actaSel=0,hojaSel=0;
const hoyISO=()=>new Date().toDateString();

async function armar(){
  const p=elegido(),fecha=new Date(),actas=[];
  for(const t of['soporte','cambio']){
    const l=ordenes.filter(o=>o.tipo===t);if(!l.length)continue;
    actas.push({tipo:t,nombre:nombreArchivo(base[t].nombre,p),datos:await generarActa(base[t].datos,l,p,fecha)});
  }
  return{p,dia:hoyISO(),actas};
}
async function revisar(){
  const mio=++turno;salida=null;
  $('descargas').innerHTML='';$('visor').innerHTML='';$('tabActas').innerHTML='';$('tabHojas').innerHTML='';aviso('msgGen','');
  if(!ordenes.length)return;
  $('s3').hidden=false;
  const p=elegido();
  marcarReincidencias(ordenes,bloques,p,3);
  const sin=calcularZonaje(ordenes,true);
  const av=[];
  if(!base.reinc)av.push('Falta el control de reincidencias: cárgalo en el paso 1.');
  else{const faltan=[1,2,3].map(i=>p.clave-i).filter(k=>!bloques.some(b=>b.p.clave===k)).map(k=>etiqueta(periodoDeClave(k)));if(faltan.length)av.push('El control no tiene estos períodos anteriores: '+faltan.join(', ')+'.')}
  const fuera=ordenes.filter(o=>!o.atencion||periodoDeFecha(o.atencion).clave!==p.clave).length;
  if(fuera)av.push(fuera+' orden(es) tienen fecha de atención fuera del período elegido.');
  const otros=ordenes.filter(o=>!o.tipo);
  if(otros.length)av.push(otros.length+' orden(es) no son 134, 136 ni 137 y no entran en ningún acta: '+esc(otros.map(o=>o.orden).join(', ')));
  if(sin.length)av.push('Sin distancia en la tabla de zonaje para: '+esc(sin.join(', '))+'. Quedan sin zonaje.');
  const dup=ordenes.map(o=>o.orden).filter((x,i,a)=>a.indexOf(x)!==i);
  if(dup.length)av.push('Órdenes repetidas en el archivo: '+esc(dup.join(', ')));
  const faltan=['soporte','cambio'].filter(t=>ordenes.some(o=>o.tipo===t)&&!base[t]);
  if(faltan.length)av.push('Falta cargar el acta de '+faltan.join(' y ')+' en el paso 1.');
  $('avisos').innerHTML=av.map(t=>`<div class="aviso">${t}</div>`).join('');
  if(faltan.length||!base.reinc)return;
  try{
    aviso('msgGen','Preparando la vista previa…','listo');
    const nueva=await armar(),vistas=[];
    for(const a of nueva.actas)vistas.push(await vistaPrevia(a.datos));
    if(mio!==turno)return;
    salida=nueva;hojas=vistas;actaSel=hojaSel=0;aviso('msgGen','');
    pintarVista();pintarDescargas();
  }catch(x){console.error(x);if(mio===turno)aviso('msgGen',esc(x.message))}
}
function pintarVista(){
  if(!salida||!salida.actas.length)return;
  const botones=(id,nombres,sel,al)=>{$(id).innerHTML='';nombres.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.className=i===sel?'activa':'';b.onclick=()=>al(i);$(id).appendChild(b)})};
  botones('tabActas',salida.actas.map(a=>a.tipo==='cambio'?'Acta cambio de equipo':'Acta soporte técnico'),actaSel,i=>{actaSel=i;hojaSel=0;pintarVista()});
  botones('tabHojas',hojas[actaSel].map(h=>h.nombre),hojaSel,i=>{hojaSel=i;pintarVista()});
  const h=hojas[actaSel][hojaSel],visor=$('visor');visor.innerHTML='';
  const marco=document.createElement('div');marco.className='marco';visor.appendChild(marco);
  const z=Math.min(1,(visor.clientWidth-24)/h.ancho);
  marco.style.cssText=`width:${h.ancho*z}px;height:${h.alto*z}px`;h.nodo.style.transform=`scale(${z})`;marco.appendChild(h.nodo);
}
addEventListener('resize',pintarVista);

function bajar(nombre,bytes){const a=enlace(nombre,bytes);document.body.appendChild(a);a.click();a.remove()}
async function confirmar(){
  if(salida.dia!==hoyISO())salida=await armar(); // la fecha del acta es la del día de descarga
  const hist=await actualizarHistorial(base.reinc.datos,salida.p,ordenes.filter(o=>o.tipo));
  base.reinc={nombre:base.reinc.nombre,datos:hist};await guardar('reinc',base.reinc);await pintarBase();
  aviso('msgGen','El período '+etiqueta(salida.p)+' quedó guardado en el control de reincidencias. Si lo generas de nuevo, se reemplaza (no se duplica).','listo');
}
function pintarDescargas(){
  const boton=(texto,cls,al)=>{const b=document.createElement('button');b.textContent=texto;b.className=cls;b.onclick=async()=>{b.disabled=true;try{await confirmar();await al()}catch(x){console.error(x);aviso('msgGen',esc(x.message))}b.disabled=false};$('descargas').appendChild(b)};
  boton('⬇ Descargar actas (ZIP)','',async()=>{const z=new JSZip();salida.actas.forEach(a=>z.file(a.nombre,a.datos));bajar(`Actas ${etiqueta(salida.p)}.zip`,await z.generateAsync({type:'uint8array'}))});
  boton('⬇ Descargar control de reincidencias','sec',async()=>bajar(base.reinc.nombre,base.reinc.datos));
}
for(const id of['pN','pM','pA'])$(id).onchange=revisar;

(async()=>{
  $('pM').innerHTML=MESES.map((m,i)=>`<option value="${i}">${m}</option>`).join('');
  const h=new Date(),p=periodoDeFecha(h);$('pM').value=p.mes;$('pA').value=p.anio;$('pN').value=p.n;
  for(const k of['soporte','cambio','reinc'])base[k]=await cargar(k);
  await pintarBase();
  navigator.storage?.persist?.();
  if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
  let evt;addEventListener('beforeinstallprompt',e=>{e.preventDefault();evt=e;$('instalar').hidden=false});
  $('instalar').onclick=()=>{evt.prompt();$('instalar').hidden=true};
})();

/* ---------- OPEX / CAPEX: control mensual de pagos ---------- */
const OX_COLS=[['zona','ZONA',90],['esp','ESPECIALIDAD',210],['tec','TECNOLOGIA',130],['contr','CONTRATISTA',90],['anio','AÑO',64],['mes','MES',110],['desc','DESCRIPCIÓN DE LA ACTIVIDAD',240],['cop','MONTO CORDOBAS',120],['usd','MONTO DOLARES',120],['grafo','GRAFO/PM',110],['folio','FOLIO',160],['solped','SOLPED',110],['pedido','PEDIDO',110],['status','STATUS',180]];
const OX_NUM=new Set(['anio','usd','grafo','solped','pedido']),OX_COP=7;
let ox=null,oxF={mes:'',status:'',q:''};
const nz=s=>norm(s);
const oxFmt=n=>n==null||isNaN(n)?'':n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const oxCop=f=>f.copFijo!=null?f.copFijo:(typeof f.usd==='number'?f.usd*ox.tc:null);

function valorOx(k,txt){
  let t=String(txt??'').replace(/ /g,' ').trim();
  if(t==='')return null;
  if(k==='usd')t=t.replace(/[$\s]/g,'').replace(/,/g,'');
  if(OX_NUM.has(k)){const n=Number(t.replace(/,/g,''));return t!==''&&isFinite(n)&&!/^0\d/.test(t)?n:t}
  return String(txt).replace(/ /g,' ').replace(/\s+$/,'').replace(/^\s+/,'');
}
function filaVacia(base){
  const u=base||ox.filas[ox.filas.length-1]||{};
  return{zona:u.zona??'NORTE 1',esp:null,tec:null,contr:u.contr??'LGB',anio:u.anio??new Date().getFullYear(),mes:u.mes??null,desc:null,usd:null,grafo:null,folio:null,solped:null,pedido:null,status:null};
}

async function leerOpex(buf){
  const L=await Libro.abrir(buf),h=L.hoja('CONTROL DE PAGOS');
  if(!h)throw new Error('No encuentro la hoja «CONTROL DE PAGOS» en ese archivo.');
  const lista=[];let tc=null;
  for(const row of filas(h)){
    const r=+row.getAttribute('r');if(r<3)continue;
    const f={},c=k=>celda(h,colS(k+1)+r);
    let algo=false;
    OX_COLS.forEach(([key],k)=>{
      if(k===OX_COP)return;
      const v=valorC(L,c(k));f[key]=typeof v==='string'&&v.trim()===''?null:v;if(f[key]!=null)algo=true;
    });
    if(!algo)continue;
    const hc=c(OX_COP),hf=hc&&el(hc,'f'),m=hf&&/\*\s*([\d.]+)/.exec(hf.textContent);
    if(m&&!tc)tc=+m[1];
    if(hc&&!hf){const v=valorC(L,hc);if(typeof v==='number')f.copFijo=v}
    const ic=c(8),icf=ic&&el(ic,'f');
    if(icf){if(f.copFijo!=null&&(!icf.textContent||/^\+?H\d+\//.test(icf.textContent)))f.usdDeH=true;else if(icf.textContent)f.usdF=icf.textContent}
    lista.push(f);
  }
  return{filas:lista,tc:tc||36.6243};
}

async function exportarOpex(){
  const L=await Libro.abrir(ox.base),h=L.hoja('CONTROL DE PAGOS');
  const orig=filas(h).filter(r=>+r.getAttribute('r')>=3);
  const estilo=r=>{const x=orig.find(o=>+o.getAttribute('r')===r)||orig[orig.length-1];const m={};if(x)kids(x,'c').forEach(c=>m[refRC(c.getAttribute('r')).c]=c.getAttribute('s'));return m};
  const n=ox.filas.length;
  ox.filas.forEach((f,i)=>{
    const r=3+i,st=estilo(r);
    OX_COLS.forEach(([key],k)=>{
      const ref=colS(k+1)+r;let v;
      if(k===OX_COP)v=f.copFijo!=null?f.copFijo:{f:`I${r}*${ox.tc}`};
      else if(key==='usd'&&f.usdDeH&&f.copFijo!=null)v={f:`H${r}/${ox.tc}`};
      else if(key==='usd'&&f.usdF)v={f:f.usdF};
      else v=f[key]??null;
      poner(h,ref,v,st[k+1]);
    });
  });
  for(const row of filas(h))if(+row.getAttribute('r')>2+n)row.remove();
  const d=el(h.doc,'dimension');if(d)d.setAttribute('ref','A1:N'+Math.max(2,2+n));
  await forzarRecalculo(L);
  return L.guardar();
}

/* ----- pegar desde Excel ----- */
function parseTSV(t){
  const f=[];let fila=[],c='',q=false;t=t.replace(/\r\n?/g,'\n');
  for(let i=0;i<t.length;i++){
    const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch==='"'&&c==='')q=true;
    else if(ch==='\t'){fila.push(c);c=''}
    else if(ch==='\n'){fila.push(c);f.push(fila);fila=[];c=''}
    else c+=ch;
  }
  if(c!==''||fila.length){fila.push(c);f.push(fila)}
  return f.filter(r=>r.some(x=>x.trim()!==''));
}
const ALIAS_OX={'ZONA':0,'ESPECIALIDAD':1,'TECNOLOGIA':2,'CONTRATISTA':3,'ANO':4,'MES':5,'DESCRIPCION DE LA ACTIVIDAD':6,'DESCRIPCION':6,'MONTO CORDOBAS':7,'MONTO DOLARES':8,'GRAFO/PM':9,'GRAFO':9,'FOLIO':10,'SOLPED':11,'PEDIDO':12,'STATUS':13};
function visiblesOx(){
  return ox.filas.map((f,i)=>i).filter(i=>{
    const f=ox.filas[i];
    return(!oxF.mes||nz(f.mes)===oxF.mes)&&(!oxF.status||nz(f.status)===oxF.status)&&(!oxF.q||OX_COLS.some(([k])=>nz(f[k]).includes(oxF.q)));
  });
}
function pegarOx(m,ancla){
  if(!ox)return 0;
  const cab=m[0].map(x=>ALIAS_OX[nz(x)]);
  const conCab=cab.filter(x=>x!==undefined).length>=3;
  let nuevas=0,tocadas=0;
  const poner1=(f,k,t)=>{if(k===OX_COP||k==null||k<0||k>13)return;const key=OX_COLS[k][0];f[key]=valorOx(key,t);if(key==='usd'){delete f.copFijo;delete f.usdF;delete f.usdDeH}};
  if(conCab){
    for(const r of m.slice(1)){const f=filaVacia();f.mes=null;r.forEach((t,j)=>poner1(f,cab[j],t));if(!f.mes){const u=ox.filas[ox.filas.length-1];f.mes=u?.mes??null}ox.filas.push(f);nuevas++}
  }else{
    const vis=visiblesOx();let pos=ancla?vis.indexOf(ancla.i):-1,k0=ancla?ancla.k:0;
    m.forEach((r,ri)=>{
      let idx;
      if(ancla&&pos+ri<vis.length&&pos>=0)idx=vis[pos+ri];
      else{ox.filas.push(filaVacia());idx=ox.filas.length-1;nuevas++}
      const f=ox.filas[idx];tocadas++;
      r.forEach((t,j)=>poner1(f,k0+j,t));
    });
  }
  return{nuevas,tocadas};
}

/* ----- pantalla ----- */
let oxTimer=0;
function guardarOx(){clearTimeout(oxTimer);oxTimer=setTimeout(()=>guardar('opex',ox),250)}
function opcionesOx(id,campo,etiqueta){
  const vals=[...new Map(ox.filas.map(f=>[nz(f[campo]),String(f[campo]??'').trim()]).filter(([k])=>k)).entries()];
  const sel=$(id),act=sel.value;
  sel.innerHTML=`<option value="">${etiqueta}</option>`+vals.map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('');
  sel.value=vals.some(([k])=>k===act)?act:'';
}
function totalesOx(){
  const vis=visiblesOx();let u=0,c=0;
  for(const i of vis){const f=ox.filas[i];if(typeof f.usd==='number')u+=f.usd;const x=oxCop(f);if(typeof x==='number')c+=x}
  $('oxTot').innerHTML=`<div><span>Filas</span><strong>${vis.length}</strong></div><div><span>Total dólares</span><strong>$${oxFmt(u)}</strong></div><div><span>Total córdobas</span><strong>C$${oxFmt(c)}</strong></div>`;
}
function marcarOx(tr,f){
  const dup=f.grafo!=null&&ox.filas.filter(x=>x.grafo===f.grafo).length>1;
  tr.querySelector('[data-k="8"]')?.classList.toggle('mal',f.usd!=null&&typeof f.usd!=='number');
  tr.querySelector('[data-k="9"]')?.classList.toggle('dup',dup);
}
function pintarOx(){
  const vacio=!ox;
  $('oxVacio').hidden=!vacio;$('oxPanel').hidden=vacio;
  if(vacio)return;
  $('oxArchivo').textContent=ox.nombre+' · tipo de cambio '+ox.tc;
  opcionesOx('oxMes','mes','Todos los meses');opcionesOx('oxEst','status','Todos los status');
  const vis=visiblesOx(),cab='<thead><tr><th></th>'+OX_COLS.map(c=>`<th>${c[1]}</th>`).join('')+'</tr></thead>';
  $('oxTabla').innerHTML=cab+'<tbody>'+vis.map(i=>{
    const f=ox.filas[i];
    return`<tr data-i="${i}"><td class="acc"><button class="mini" data-a="dup" title="Duplicar fila">⧉</button><button class="mini" data-a="del" title="Eliminar fila">✕</button></td>`+OX_COLS.map(([k,,w],j)=>
      j===OX_COP?`<td class="num" data-c="cop">${esc(oxFmt(oxCop(f)))}</td>`
      :`<td><input type="text" data-i="${i}" data-k="${j}" value="${esc(f[k]??'')}" style="width:${w}px"${k==='status'?' list="oxEstados"':''}></td>`).join('')+'</tr>';
  }).join('')+'</tbody>';
  $('oxEstados').innerHTML=[...new Set(ox.filas.map(f=>String(f.status??'').trim()).filter(Boolean))].map(s=>`<option value="${esc(s)}">`).join('');
  $('oxTabla').querySelectorAll('tbody tr').forEach(tr=>marcarOx(tr,ox.filas[+tr.dataset.i]));
  totalesOx();
}
function pegadoHecho(r){
  if(!r)return;guardarOx();pintarOx();
  aviso('oxMsg',r.nuevas+' fila(s) nueva(s)'+(r.tocadas?' · '+r.tocadas+' fila(s) pegada(s)':'')+'. Revisa y descarga el archivo cuando termines.','listo');
}
$('oxTabla').addEventListener('input',e=>{
  const inp=e.target.closest('input');if(!inp)return;
  const i=+inp.dataset.i,k=+inp.dataset.k,key=OX_COLS[k][0],f=ox.filas[i];
  f[key]=valorOx(key,inp.value);
  if(key==='usd'){delete f.copFijo;delete f.usdF;delete f.usdDeH;const td=inp.closest('tr').querySelector('[data-c="cop"]');td.textContent=oxFmt(oxCop(f))}
  marcarOx(inp.closest('tr'),f);totalesOx();guardarOx();
});
$('oxTabla').addEventListener('paste',e=>{
  const t=e.clipboardData.getData('text'),inp=e.target.closest('input');
  if(!/[\t\n]/.test(t.replace(/\n$/,'')))return;
  e.preventDefault();
  pegadoHecho(pegarOx(parseTSV(t),inp?{i:+inp.dataset.i,k:+inp.dataset.k}:null));
});
$('oxTabla').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const i=+b.closest('tr').dataset.i;
  if(b.dataset.a==='del'){if(confirm('¿Eliminar esta fila?')){ox.filas.splice(i,1);guardarOx();pintarOx()}}
  else{const f={...ox.filas[i]};delete f.copFijo;delete f.usdF;delete f.usdDeH;ox.filas.splice(i+1,0,f);guardarOx();pintarOx()}
});
$('oxPegarBtn').onclick=()=>{
  const m=parseTSV($('oxPegar').value);
  if(!m.length){aviso('oxMsg','No hay nada que pegar. Copia las filas en Excel y pégalas en el cuadro.');return}
  const r=pegarOx(m,null);$('oxPegar').value='';pegadoHecho(r);
};
$('oxNueva').onclick=()=>{ox.filas.push(filaVacia());guardarOx();oxF={mes:'',status:'',q:''};$('oxMes').value=$('oxEst').value=$('oxBuscar').value='';pintarOx();const t=$('oxTabla').querySelector('tbody tr:last-child input');t?.scrollIntoView({block:'center'});t?.focus()};
$('oxMes').onchange=()=>{oxF.mes=$('oxMes').value;pintarOx()};
$('oxEst').onchange=()=>{oxF.status=$('oxEst').value;pintarOx()};
$('oxBuscar').oninput=()=>{oxF.q=nz($('oxBuscar').value);pintarOx()};
$('oxBajar').onclick=async()=>{try{bajar(ox.nombre,await exportarOpex())}catch(x){console.error(x);aviso('oxMsg',esc(x.message))}};
async function cargarOpex(f){
  try{
    const datos=new Uint8Array(await f.arrayBuffer()),r=await leerOpex(datos);
    if(ox&&!confirm('Ya hay un control cargado ('+ox.filas.length+' filas). ¿Reemplazarlo por este archivo? Haz antes un respaldo si no estás seguro.'))return;
    ox={nombre:f.name,base:datos,filas:r.filas,tc:r.tc};await guardar('opex',ox);pintarOx();
    aviso('oxMsg',r.filas.length+' filas cargadas del archivo.','listo');
  }catch(x){aviso('oxMsg',esc(x.message))}
}
$('fOpex').onchange=async e=>{if(e.target.files[0])await cargarOpex(e.target.files[0]);e.target.value=''};
$('fOpex2').onchange=async e=>{if(e.target.files[0])await cargarOpex(e.target.files[0]);e.target.value=''};

/* ---------- Respaldo cifrado y estado del almacenamiento ---------- */
let meta={ultimo:null,cambios:false};
const DIAS_AVISO=7;
function marcarCambio(k){
  if(k==='meta'||meta.cambios)return;
  meta.cambios=true;guardar('meta',meta);pintarAviso();
}
const textoEnc=new TextEncoder();
const aB64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const deB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function claveDe(pw,sal){
  const m=await crypto.subtle.importKey('raw',textoEnc.encode(pw),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt:sal,iterations:310000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
const MAGIA=textoEnc.encode('LGBK1');
async function crearRespaldo(pw){
  const d={version:1,fecha:new Date().toISOString()};
  for(const k of['soporte','cambio','reinc'])if(base[k])d[k]={nombre:base[k].nombre,datos:aB64(base[k].datos)};
  if(ox)d.opex={nombre:ox.nombre,base:aB64(ox.base),filas:ox.filas,tc:ox.tc};
  const z=new JSZip();z.file('respaldo.json',JSON.stringify(d));
  const plano=await z.generateAsync({type:'uint8array',compression:'DEFLATE'});
  const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await claveDe(pw,sal),plano));
  const out=new Uint8Array(MAGIA.length+28+ct.length);out.set(MAGIA);out.set(sal,5);out.set(iv,21);out.set(ct,33);
  return out;
}
async function abrirRespaldo(bytes,pw){
  if(bytes.length<40||MAGIA.some((b,i)=>bytes[i]!==b))throw new Error('Ese archivo no es un respaldo de esta app.');
  let plano;
  try{plano=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(21,33)},await claveDe(pw,bytes.slice(5,21)),bytes.slice(33))}
  catch(e){throw new Error('Contraseña incorrecta o archivo dañado.')}
  const z=await JSZip.loadAsync(plano);return JSON.parse(await z.file('respaldo.json').async('string'));
}
const fechaCorta=d=>d.toLocaleDateString('es-NI',{day:'2-digit',month:'2-digit',year:'numeric'});
function pintarAviso(){
  const dias=meta.ultimo?Math.floor((Date.now()-meta.ultimo)/864e5):null;
  const hayDatos=Object.keys(base).some(k=>base[k])||ox;
  const falta=hayDatos&&(!meta.ultimo||meta.cambios||dias>=DIAS_AVISO);
  $('bannerResp').hidden=!falta;
  $('bannerResp').firstElementChild.textContent=!meta.ultimo?'Todavía no has hecho un respaldo de tus datos.':meta.cambios?'Hay cambios sin respaldar (último respaldo: '+fechaCorta(new Date(meta.ultimo))+').':'Tu último respaldo tiene '+dias+' días.';
}
async function pintarResp(){
  $('rUltimo').textContent=meta.ultimo?fechaCorta(new Date(meta.ultimo))+' '+new Date(meta.ultimo).toLocaleTimeString('es-NI',{hour:'2-digit',minute:'2-digit'}):'nunca';
  $('rEstado').textContent=meta.cambios?'Hay cambios sin respaldar':'Todo respaldado';
  $('rEstado').className='chip '+(meta.cambios||!meta.ultimo?'mal':'ok');
  let p='no disponible';try{if(navigator.storage?.persisted)p=(await navigator.storage.persisted())?'sí, el navegador no lo borrará solo':'no garantizado (puede borrarse si falta espacio)'}catch(e){}
  $('rPersist').textContent=p;
  try{const e=await navigator.storage.estimate();$('rUso').textContent=(e.usage/1048576).toFixed(1)+' MB'}catch(e){$('rUso').textContent='—'}
}
$('rCrear').onclick=async()=>{
  const a=$('rPw').value,b=$('rPw2').value;
  if(!crypto?.subtle){aviso('rMsg','Este navegador no permite cifrar aquí. Abre la app desde una dirección https.');return}
  if(a.length<8){aviso('rMsg','La contraseña debe tener al menos 8 caracteres.');return}
  if(a!==b){aviso('rMsg','Las dos contraseñas no coinciden.');return}
  if(!Object.keys(base).some(k=>base[k])&&!ox){aviso('rMsg','Todavía no hay datos que respaldar.');return}
  $('rCrear').disabled=true;aviso('rMsg','Cifrando…','listo');
  try{
    const bytes=await crearRespaldo(a),dia=new Date().toISOString().slice(0,10);
    const x=document.createElement('a');x.download=`Respaldo Actas LGB ${dia}.lgbk`;x.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));document.body.appendChild(x);x.click();x.remove();
    meta={ultimo:Date.now(),cambios:false};await guardar('meta',meta);
    $('rPw').value=$('rPw2').value='';pintarAviso();pintarResp();
    aviso('rMsg','Respaldo creado y descargado. Guárdalo en un lugar distinto a esta computadora (USB, correo, nube) y no olvides la contraseña: sin ella no se puede abrir.','listo');
  }catch(x){console.error(x);aviso('rMsg',esc(x.message))}
  $('rCrear').disabled=false;
};
$('fResp').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  const pw=$('rPwR').value;
  if(!pw){aviso('rMsg','Escribe primero la contraseña del respaldo y vuelve a elegir el archivo.');return}
  try{
    const d=await abrirRespaldo(new Uint8Array(await f.arrayBuffer()),pw);
    const n=['soporte','cambio','reinc'].filter(k=>d[k]).length+(d.opex?1:0);
    if(!confirm('El respaldo es del '+fechaCorta(new Date(d.fecha))+' y contiene '+n+' archivo(s). Se reemplazarán los datos actuales de esta computadora. ¿Continuar?'))return;
    for(const k of['soporte','cambio','reinc'])if(d[k]){base[k]={nombre:d[k].nombre,datos:deB64(d[k].datos)};await guardar(k,base[k])}
    if(d.opex){ox={nombre:d.opex.nombre,base:deB64(d.opex.base),filas:d.opex.filas,tc:d.opex.tc};await guardar('opex',ox)}
    meta={ultimo:Date.now(),cambios:false};await guardar('meta',meta);
    $('rPwR').value='';await pintarBase();pintarOx();pintarAviso();pintarResp();revisar();
    aviso('rMsg','Respaldo restaurado.','listo');
  }catch(x){aviso('rMsg',esc(x.message))}
};
$('irResp').onclick=()=>ir('resp');

/* ----- pestañas ----- */
function ir(v){
  for(const[id,n]of[['vActas','actas'],['vOpex','opex'],['vResp','resp'],['vUsr','usr']])$(id).hidden=n!==v;
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('activa',b.dataset.v===v));
  if(v==='resp')pintarResp();
  if(v==='usr')pintarUsuarios();
  try{sessionStorage.setItem('vista',v)}catch(e){}
}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>ir(b.dataset.v));

(async()=>{
  if(NUBE_ON){
    $('rTexto').textContent='Los datos se guardan en el servidor (Supabase) y se ven igual desde cualquier equipo, navegador o teléfono con tu usuario. El servidor conserva además las últimas 30 versiones de cada dato. Este respaldo cifrado es una copia extra que tú guardas donde quieras.';
    $('sal').hidden=false;$('sal').onclick=salirNube;if(G_ON){$('navUsr').hidden=false;$('uAgregar').onclick=agregarUsuario;$('rTexto').textContent='Los datos se guardan en Google Drive (archivos lgb-….json) y se ven igual desde cualquier equipo o teléfono con tu cuenta de Google. Drive conserva el historial de versiones. Este respaldo cifrado es una copia extra.'}else $('clv').hidden=false;
    $('clv').onclick=async()=>{const n=prompt('Nueva contraseña (mínimo 8 caracteres):');if(!n)return;if(n.length<8)return alert('Muy corta.');try{await cambiarClave(n);alert('Contraseña cambiada.')}catch(e){alert(e.message)}};
    puerta.then(estadoNube);
  }
  ox=(await cargar('opex'))||null;
  meta=(await cargar('meta'))||meta;
  pintarOx();pintarAviso();
  try{const v=sessionStorage.getItem('vista');if(v)ir(v)}catch(e){}
  navigator.storage?.persist?.().then(()=>pintarResp()).catch(()=>{});
})();
