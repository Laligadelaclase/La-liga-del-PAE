import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,onSnapshot,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {firebaseConfig,ADMIN_EMAIL,DOMINIO} from './config.js';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GR={g5:'5è',g6:'6è'};
const LV=[{i:'🌱',n:'Principiante'},{i:'📘',n:'Aprendiz'},{i:'🧭',n:'Avance'},{i:'🔥',n:'Constancia'},{i:'🏆',n:'Maestro PAE'}];
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const I18=window.PAE_I18N;I18?.bind(MES,DIA);
// Nombres inventados solo para pruebas
const DEMO={g5:['Aina Rovira','Biel Casals','Carla Morera','Dani Ferrà','Emma Pujals','Hugo Barceló','Júlia Serrat','Leo Gimeno','Martina Coll','Nil Abellán','Olivia Prat','Pau Esteller','Rita Valls'],
            g6:['Abril Sagarra','Bruno Teixidó','Clara Bosch','Èric Navarro','Gala Riudor','Iker Solà','Lola Vidiella','Marc Oller','Noa Fuster']};

/* ---------- fechas (siempre en hora local) ---------- */
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date());
const monday=s=>{const d=pd(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return iso(d)};
const fmt=s=>{const d=pd(s);return DIA[d.getDay()]+' '+pad(d.getDate())+'/'+pad(d.getMonth()+1)};
const mk=s=>s.slice(0,7);
const mName=k=>{const[y,m]=k.split('-').map(Number);return MES[m-1]+' '+y};
const mEnd=k=>{const[y,m]=k.split('-').map(Number);return iso(new Date(y,m,0))};
const mAdd=(k,n)=>{const[y,m]=k.split('-').map(Number);const d=new Date(y,m-1+n,1);return d.getFullYear()+'-'+pad(d.getMonth()+1)};
const lastWeekday=k=>{let s=mEnd(k);while([0,6].includes(pd(s).getDay()))s=add(s,-1);return s};
// Si la semana (lun–vie) contiene el último día laborable de su mes, es la última semana de ese mes
const extraMonth=mon=>{const k=mk(mon),lw=lastWeekday(k);return lw>=mon&&lw<=add(mon,4)?k:null};
const range=sc=>sc==='gen'?{from:'0000-01-01',to:'9999-12-31'}:{from:sc+'-01',to:mEnd(sc)};

/* ---------- datos y validación ---------- */
const defCfg=()=>({p:{t:10,c:5,x:5,f:5},lv:[25,45,65,80],pr:{t:'Usar los Chromebooks el último día del mes',l:4}});
const prTxt=v=>String(v??'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,80);
const blank=()=>({v:2,students:[],rec:{},ex:{},ev:[],off:{},ab:{},vac:[],cfg:defCfg()});
const cleanName=s=>String(s??'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,40);
const ID=/^[a-z0-9]{1,24}$/i,DT=/^\d{4}-\d{2}-\d{2}$/,MK=/^\d{4}-\d{2}$/;
const num=(v,d,a,b)=>{v=Math.round(Number(v));return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d};
const sv=v=>v===1||v===-1?v:0;
function clean(o){
  const g=blank();if(!o||typeof o!=='object')return g;
  if(o.cfg&&typeof o.cfg==='object'){
    const p=o.cfg.p||{};for(const k of['t','c','x','f'])g.cfg.p[k]=num(p[k],g.cfg.p[k],0,100);
    if(!(o.v>=2)&&g.cfg.p.t===5)g.cfg.p.t=10;
    if(o.cfg.pr&&typeof o.cfg.pr==='object'){const t=prTxt(o.cfg.pr.t);if(t)g.cfg.pr.t=t;g.cfg.pr.l=num(o.cfg.pr.l,4,1,4)}
    if(Array.isArray(o.cfg.lv)&&o.cfg.lv.length===4&&o.cfg.lv.every(v=>Number(v)>=1&&Number(v)<=100)){const l=o.cfg.lv.map((v,i)=>num(v,defCfg().lv[i],1,100));if(l.every((v,i)=>!i||v>l[i-1]))g.cfg.lv=l}
  }
  const ids=new Set();
  if(Array.isArray(o.students))for(const s of o.students.slice(0,200)){
    if(!s||typeof s.id!=='string'||!ID.test(s.id)||ids.has(s.id))continue;
    const name=cleanName(s.name);if(!name)continue;
    ids.add(s.id);g.students.push({id:s.id,n:num(s.n,g.students.length+1,1,999),name,demo:!!s.demo});
  }
  if(o.rec&&typeof o.rec==='object')for(const[d,r]of Object.entries(o.rec)){
    if(!DT.test(d)||!r||typeof r!=='object')continue;const day={};
    for(const[sid,a]of Object.entries(r)){if(!ids.has(sid)||!Array.isArray(a))continue;const t=sv(a[0]),c=num(a[1],0,-50,50);if(t||c)day[sid]=[t,c]}
    if(Object.keys(day).length)g.rec[d]=day;
  }
  if(o.ex&&typeof o.ex==='object')for(const[k,r]of Object.entries(o.ex)){
    if(!MK.test(k)||!r||typeof r!=='object')continue;const m={};
    for(const[sid,v]of Object.entries(r))if(ids.has(sid)&&sv(v))m[sid]=sv(v);
    if(Object.keys(m).length)g.ex[k]=m;
  }
  if(Array.isArray(o.vac))for(const v of o.vac.slice(0,60))if(v&&DT.test(v.a)&&DT.test(v.b)&&v.a<=v.b)g.vac.push({a:v.a,b:v.b,n:cleanName(v.n).slice(0,30)});
  if(o.off&&typeof o.off==='object')for(const d of Object.keys(o.off))if(DT.test(d)&&o.off[d])g.off[d]=1;
  if(o.ab&&typeof o.ab==='object')for(const[d,r]of Object.entries(o.ab)){if(!DT.test(d)||!r||typeof r!=='object')continue;const m={};for(const sid of Object.keys(r))if(ids.has(sid)&&r[sid])m[sid]=1;if(Object.keys(m).length)g.ab[d]=m}
  if(Array.isArray(o.ev))for(const e of o.ev.slice(0,20000))if(Array.isArray(e)&&DT.test(e[0])&&ids.has(e[1])&&e[2]==='f')g.ev.push([e[0],e[1],e[2]]);
  return g;
}

/* ---------- estado ---------- */
const S={data:{g5:blank(),g6:blank()},g:'g5',tab:'reg',week:monday(today()),inc:null,month:mk(today()),trof:'mes',trofM:mk(today()),ini:false,snd:true,proj:{on:false,mode:'gen'}};
const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
try{const p=JSON.parse(ls.get('ligapae_prefs')||'{}');if(p.g in GR)S.g=p.g;S.snd=p.snd!==false;S.ini=!!p.ini}catch{}
const G=()=>S.data[S.g];
// Día sin PAE: marcado a mano en el registro o dentro de un período de vacaciones
const vacOf=(g,d)=>S.data[g].vac.find(v=>d>=v.a&&d<=v.b);
const offDay=(g,d)=>!!S.data[g].off[d]||!!vacOf(g,d);

/* ---------- Firebase: acceso con Google y datos compartidos entre profes ---------- */
const fbApp=initializeApp(firebaseConfig),auth=getAuth(fbApp),fdb=getFirestore(fbApp);
const EMAIL_RE=new RegExp('^[a-z0-9._%+-]+@'+DOMINIO.replace(/\./g,'\\.')+'$');
const okEmail=e=>typeof e==='string'&&EMAIL_RE.test(e.toLowerCase());
let USER=null,unsubs=[],PROFES=[],PREFS=null;
const savePrefs=()=>{if(PREFS)setDoc(PREFS,{lang:I18?.lang()==='ca'?'ca':'es',g:S.g}).catch(()=>{})};
const ready={g5:false,g6:false},rev={g5:0,g6:0},tm={},busy={},dirty={},pend={},copied={};
const isAdmin=()=>!!USER&&USER.email.toLowerCase()===ADMIN_EMAIL.toLowerCase();
function setSt(s){const t={load:'Conectando…',cloud:'🔒 Guardado en Firebase',saving:'Guardando…',off:'⚠️ Sin conexión: se guardará al volver la conexión',err:'⚠️ No se pudo guardar; reintentando…',conf:'Otro profe ha cambiado los datos: se han cargado sus cambios'};$('#st').textContent=(t[s]||'')+(USER?' · '+USER.email:'')}
function save(g=S.g){if(!USER||!ready[g])return;pend[g]=true;setSt('saving');clearTimeout(tm[g]);tm[g]=setTimeout(()=>push(g),500)}
function applyRemote(g,d){
  if(!d||typeof d.json!=='string'||!Number.isInteger(d.rev)||d.rev<=rev[g])return;
  let o;try{o=JSON.parse(d.json)}catch{return}
  S.data[g]=clean(o);rev[g]=d.rev;render();
}
async function push(g){
  if(busy[g]){dirty[g]=true;return}
  busy[g]=true;dirty[g]=false;let retry=false;
  const json=JSON.stringify(S.data[g]),base=rev[g];
  try{
    // Solo se guarda si nadie ha cambiado el documento desde la última lectura (las reglas también lo exigen)
    const nr=await runTransaction(fdb,async tx=>{
      const ref=doc(fdb,'ligas',g),snap=await tx.get(ref),cur=snap.exists()?snap.data().rev:0;
      if(cur!==base)throw Object.assign(new Error('conflicto'),{code:'conflicto'});
      tx.set(ref,{json,rev:cur+1,ts:serverTimestamp(),by:USER.email});return cur+1;
    });
    rev[g]=nr;pend[g]=dirty[g];setSt('cloud');
  }catch(e){
    if(e.code==='conflicto'){pend[g]=false;try{const sn=await getDoc(doc(fdb,'ligas',g));if(sn.exists())applyRemote(g,sn.data())}catch{}setSt('conf');toast('Otro profe estaba editando a la vez: revisa tu último cambio')}
    else if(e.code==='permission-denied'){pend[g]=false;setSt('err');toast('Tu cuenta no tiene permiso para guardar')}
    else{retry=true;setSt(navigator.onLine?'err':'off')}
  }
  busy[g]=false;
  if(retry)setTimeout(()=>push(g),5000);else if(dirty[g])push(g);
}
function dailyCopy(g,d){ // una copia por grupo y día, que nadie puede modificar ni borrar
  if(copied[g]||!d||!Number.isInteger(d.rev))return;copied[g]=true;
  setDoc(doc(fdb,'copias',g+'_'+today()),{json:d.json,rev:d.rev,ts:serverTimestamp(),by:USER.email}).catch(()=>{});
}
function startData(){
  stopData();setSt('load');
  PREFS=doc(fdb,'prefs',USER.uid);getDoc(PREFS).then(sn=>{if(!sn.exists())return;const o=sn.data()||{};if(o.g in GR)S.g=o.g;if(o.lang)I18?.set(o.lang,true);render()}).catch(()=>{});
  for(const g of['g5','g6']){
    unsubs.push(onSnapshot(doc(fdb,'ligas',g),snap=>{
      const d=snap.exists()?snap.data():null;
      if(!ready[g]){ready[g]=true;if(d){applyRemote(g,d);dailyCopy(g,d)}if(ready.g5&&ready.g6){setSt('cloud');showApp()}return}
      if(snap.metadata.hasPendingWrites||pend[g]||busy[g])return;
      if(d)applyRemote(g,d);
    },err=>{if(err.code==='permission-denied')noAccess();else setSt('err')}));
  }
  if(isAdmin())unsubs.push(onSnapshot(doc(fdb,'config','acceso'),s=>{const p=s.exists()?s.data().profes:[];PROFES=Array.isArray(p)?p.filter(okEmail):[];if(S.tab==='cfg')render()},()=>{}));
}
function stopData(){
  unsubs.forEach(u=>u());unsubs=[];PROFES=[];PREFS=null;
  for(const g of['g5','g6']){ready[g]=false;rev[g]=0;pend[g]=false;dirty[g]=false;copied[g]=false;clearTimeout(tm[g]);S.data[g]=blank()}
}
const lmsg=t=>{$('#lmsg').textContent=t||''};
function showLogin(t){$('#app').hidden=true;$('#login').hidden=false;$('#lin').hidden=false;$('#lout').hidden=true;lmsg(t)}
function showApp(){$('#login').hidden=true;$('#app').hidden=false;render()}
function noAccess(){stopData();$('#app').hidden=true;$('#login').hidden=false;$('#lin').hidden=true;$('#lout').hidden=false;lmsg('La cuenta '+(USER?.email||'')+' no tiene acceso. Pide a '+ADMIN_EMAIL+' que te añada.')}
const provider=new GoogleAuthProvider();provider.setCustomParameters({hd:DOMINIO,prompt:'select_account'});
onAuthStateChanged(auth,u=>{
  if(u&&(!okEmail(u.email)||!u.emailVerified)){signOut(auth);showLogin('Solo se puede entrar con una cuenta @'+DOMINIO+'.');return}
  USER=u||null;
  if(!USER){stopData();UNDO.length=0;closeModal();S.proj.on=false;showLogin('');return}
  lmsg('Cargando datos…');startData();
});
addEventListener('online',()=>{for(const g of['g5','g6'])if(pend[g]&&!busy[g])push(g)});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});

/* ---------- cálculos ---------- */
function stats(g,from,to,noEx){
  const D=S.data[g],P=D.cfg.p,o={};
  for(const s of D.students)o[s.id]={s,t:0,c:0,x:0,f:0,pts:0};
  for(const[d,r]of Object.entries(D.rec)){if(d<from||d>to||offDay(g,d))continue;for(const[sid,a]of Object.entries(r)){const z=o[sid];if(z){z.t+=a[0]*P.t;z.c+=a[1]*P.c}}}
  if(!noEx)for(const[k,r]of Object.entries(D.ex)){if(k<from.slice(0,7)||k>to.slice(0,7))continue;for(const[sid,v]of Object.entries(r))if(o[sid])o[sid].x+=v*P.x}
  for(const[d,sid,k]of D.ev){if(d<from||d>to||!o[sid])continue;if(k==='f')o[sid].f++}
  for(const z of Object.values(o))z.pts=z.t+z.c+z.x-z.f*P.f;
  return o;
}
const cmp=(a,b)=>b.pts-a.pts||a.f-b.f||a.s.name.localeCompare(b.s.name,'es');
const rank=(g,from,to)=>Object.values(stats(g,from,to)).sort(cmp);
const evalDates=(g,from,to)=>Object.keys(S.data[g].rec).filter(d=>d>=from&&d<=to&&!offDay(g,d)).sort();
// Puntos de referencia del mes: lunes y miércoles × (Trabajo + un +Comportamiento) + Extra
const maxMonth=(g,k,sid)=>{const D=S.data[g],P=D.cfg.p;let n=0;for(let d=k+'-01';mk(d)===k;d=add(d,1)){const w=pd(d).getDay();if((w===1||w===3)&&!offDay(g,d)&&!(sid&&D.ab[d]?.[sid]))n++}return n*(P.t+P.c)+P.x};
// Umbrales del mes = % del máximo, redondeados a múltiplos de 5
const th=(g,k,sid)=>{const m=maxMonth(g,k,sid);return S.data[g].cfg.lv.map(v=>Math.max(5,Math.round(m*v/100/5)*5))};
const lvl=(g,p,k)=>{const L=th(g,k);let i=0;while(i<4&&p>=L[i])i++;return i};
const sortSt=g=>[...S.data[g].students].sort((a,b)=>a.n-b.n||a.name.localeCompare(b.name,'es'));
const initials=n=>n.split(' ').filter(Boolean).map(w=>w[0].toUpperCase()+'.').join('');
const show=n=>esc(S.ini?initials(n):n);
function monthsWithData(g){
  const D=S.data[g],set=new Set([mk(today())]);
  Object.keys(D.rec).forEach(d=>set.add(mk(d)));Object.keys(D.ex).forEach(k=>set.add(k));D.ev.forEach(e=>set.add(mk(e[0])));
  return [...set].sort().reverse();
}

// Premio del mes: lo gana quien llega al nivel elegido de SU objetivo del mes (baja si ha faltado algún día)
function prize(g,k,ms){const D=S.data[g],pr=D.cfg.pr,l=pr.l,w=new Set();for(const s of D.students)if(ms[s.id]&&ms[s.id].pts>=th(g,k,s.id)[l-1])w.add(s.id);
  const past=k<mk(today()),names=sortSt(g).filter(s=>w.has(s.id)).map(s=>show(s.name)).join(', ');
  return{w,html:`<div class="card prz"><b>💻 Premio de ${esc(mName(k))}:</b> <span>${esc(pr.t)}</span><div class="mut">Lo consigue quien llega a ${LV[l].i} ${LV[l].n} en su objetivo del mes (se ajusta si falta algún día).</div><div>${w.size?`<span>${past?'Lo consiguieron':'Ahora lo tienen'} ${w.size} de ${D.students.length}:</span> <b data-noi18n>${names}</b>`:`<span>${past?'Nadie lo consiguió.':'Todavía no lo tiene nadie.'}</span>`}</div></div>`}}

// Meses ya terminados en los que cada alumno llegó a Maestro PAE
function masterCount(g){const c={},cur=mk(today());for(const k of monthsWithData(g)){if(k>=cur)continue;const goal=th(g,k)[3],st=stats(g,k+'-01',mEnd(k));for(const[id,z]of Object.entries(st))if(z.pts>=goal)c[id]=(c[id]||0)+1}return c}

/* ---------- sonidos ---------- */
let ac;
function ctx(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(A)try{ac=new A()}catch{}}if(ac&&ac.state!=='running')ac.resume().catch(()=>{});return ac}
// Móviles: el audio se desbloquea con un toque. En iPhone, 'playback' hace que suene aunque esté el interruptor de silencio.
let unlocked=false;
function unlockAudio(){if(!S.snd)return;try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
  const c=ctx();if(!c)return;if(unlocked&&c.state==='running')return;
  try{const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0);unlocked=true}catch{}}
for(const ev of['pointerdown','touchend','keydown'])addEventListener(ev,unlockAudio,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac&&ac.state!=='running')ac.resume().catch(()=>{})});
function tone(seq){if(!S.snd)return;try{const c=ctx();if(!c)return;const t0=c.currentTime+.03;
  for(const[f,st,du,ty='sine',vol=.2]of seq){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t0+st);g.gain.setValueAtTime(.0001,t0+st);g.gain.exponentialRampToValueAtTime(vol,t0+st+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+st+du);o.connect(g).connect(c.destination);o.start(t0+st);o.stop(t0+st+du+.05)}}catch{}}
// Sonidos como archivo WAV en un <audio>: en iPhone suena aunque esté el interruptor de silencio y funciona en más móviles. Si falla, se usa Web Audio.
function mkWav(seq){const sr=22050;let end=0;for(const[,st,du]of seq)end=Math.max(end,st+du+.05);const n=Math.ceil(end*sr),d=new Float32Array(n);
  for(const[f,st,du,ty='sine',vol=.2]of seq){const s0=Math.floor((st+.01)*sr),len=Math.floor(du*sr);for(let i=0;i<len&&s0+i<n;i++){const t=i/sr,env=t<.01?t/.01:Math.exp(-9.2*(t-.01)/(du-.01)),ph=f*t%1;d[s0+i]+=(ty==='triangle'?1-4*Math.abs(ph-.5):Math.sin(2*Math.PI*ph))*vol*1.6*env}}
  const b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]))*32767,true);
  let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return'data:audio/wav;base64,'+btoa(s)}
const SEQ={up:[[880,0,.14],[1320,.07,.28]],down:[[196,0,.35,'triangle',.3],[147,.12,.35,'triangle',.25]]},WAV={},EL={};
let htmlAudioOk=true;
function play(k){if(!S.snd)return;if(htmlAudioOk){try{WAV[k]=WAV[k]||mkWav(SEQ[k]);const a=EL[k]||(EL[k]=new Audio(WAV[k]));a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name!=='NotAllowedError')htmlAudioOk=false;tone(SEQ[k])});return}catch{htmlAudioOk=false}}tone(SEQ[k])}
const SND={up:()=>play('up'),down:()=>play('down')};

/* ---------- UI común ---------- */
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,1800)}
let mOk=null;
function modal(html,ok){$('#mc').innerHTML=html;mOk=ok||null;$('#mb').hidden=false;($('#mc input')||$('#mc button'))?.focus()}
function closeModal(){$('#mb').hidden=true;mOk=null}
function confirmBox(title,text,okLabel,fn,typed){
  modal(`<h3>${esc(title)}</h3><p>${esc(text)}</p>${typed?`<label>Escribe <b>${typed}</b> para confirmar<br><input id="mconf" type="text" autocomplete="off"></label>`:''}<div class="row" style="margin-top:14px;justify-content:flex-end"><button data-a="mclose">Cancelar</button><button class="danger" data-a="mok">${esc(okLabel)}</button></div>`,
  ()=>{if(typed&&($('#mconf')?.value||'').trim().toUpperCase()!==typed){toast('Texto de confirmación incorrecto');return false}fn()});
}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('Copiado al portapapeles')}catch{modal(`<h3>Copia manual</h3><p class="mut">Selecciona todo y copia (Ctrl+C).</p><textarea id="mtxt" readonly>${esc(t)}</textarea><div class="row" style="justify-content:flex-end;margin-top:10px"><button data-a="mclose">Cerrar</button></div>`);$('#mtxt').select()}}

/* ---------- vista: clasificación ---------- */
let lastPod='';
const podHTML=(g,sc)=>{rankHTML(g,sc,true);return lastPod};
function rankHTML(g,sc,proj){
  const {from,to}=range(sc),rows=rank(g,from,to),D=S.data[g],P=D.cfg.p,ctx=sc==='gen'?mk(today()):sc,L=th(g,ctx),goal=L[3];
  if(!rows.length)return emptyHTML();
  const dates=evalDates(g,from,to),l5d=dates.slice(-5);
  let prev=null;if(dates.length>=2){prev={};rank(g,from,add(dates[dates.length-1],-1)).forEach((z,i)=>prev[z.s.id]=i)}
  const cur=sc==='gen'?stats(g,mk(today())+'-01',mEnd(mk(today()))):null,mc=sc==='gen'?masterCount(g):null;
  const fd={};for(const[d,s,k]of D.ev)if(k==='f'){const key=d+'|'+s;fd[key]=(fd[key]||0)+1}
  const n=rows.length;
  const pod=dates.length||D.ev.some(e=>e[0]>=from&&e[0]<=to)?`<div class="pod">${[1,0,2].filter(i=>rows[i]).map(i=>`<div class="p${i+1}"><div class="md">${['🥇','🥈','🥉'][i]}</div><div class="pn">${show(rows[i].s.name)}</div><div class="pp">${rows[i].pts} p</div><div class="st">${i+1}</div></div>`).join('')}</div>`:'';
  lastPod=pod;
  const body=rows.map((z,i)=>{
    const p=i+1,zc=p<=3?'z1':n>5&&p>n-2?'z4':'';
    let ar='';if(prev){const dlt=prev[z.s.id]-i;ar=dlt>0?`<span class="up">▲${dlt}</span>`:dlt<0?`<span class="dn">▼${-dlt}</span>`:''}
    const l5=l5d.map((d,j)=>{const r=D.rec[d]?.[z.s.id];const v=(r?r[0]*P.t+r[1]*P.c:0)-(fd[d+'|'+z.s.id]||0)*P.f;const c=v>0?['ok','✓']:v<0?['ko','✕']:['z','–'];return `<span class="${c[0]}${j===l5d.length-1?' last':''}" title="${esc(fmt(d))}: ${v>0?'+':''}${v}">${c[1]}</span>`}).join('');
    const lp=cur?cur[z.s.id].pts:z.pts,li=lvl(g,lp,ctx),L=th(g,ctx),obj=th(g,ctx,z.s.id)[3];
    const nx=li<4?`${L[li]-lp} para ${LV[li+1].n}`:'¡Maestro PAE!';
    const nm=proj?`${show(z.s.name)}`:`<button class="lk" data-a="ficha" data-s="${esc(z.s.id)}" data-m="${ctx}">${show(z.s.name)}</button>`;
    return `<tr class="${zc}"><td><span class="pos">${p}</span> ${ar}</td><td class="l nm">${LV[li].i} ${nm}${mc&&mc[z.s.id]?` <span style="white-space:nowrap;font-weight:700;color:#b8860b;font-size:.85em" title="Maestro PAE en ${mc[z.s.id]} ${mc[z.s.id]>1?'meses':'mes'}">🏆×${mc[z.s.id]}</span>`:''}</td>
      <td>${z.t} / ${z.c} / ${z.x}</td><td>${z.f}</td><td><span class="l5">${l5||'<span class="mut">—</span>'}</span></td>
      <td class="lvb"><span class="lvt">${LV[li].n}<b class="pc${lp>=obj?' pc-ok':''}" title="Objetivo del mes: ${obj} p">${Math.max(0,Math.round(lp/obj*100))}%</b></span><div class="bar"><i style="width:${Math.max(0,Math.min(100,lp/obj*100))}%"></i></div><span class="mut">${nx}</span></td><td class="pts">${z.pts}</td></tr>`}).join('');
  return `${proj?'':pod}<div class="scroll"><table class="rk"><thead><tr><th>Pos.</th><th class="l nm">Alumno</th><th>T / C / E</th><th>Faltas</th><th>Últimos 5</th><th>Nivel · % objetivo${sc==='gen'?' (mes)':''}</th><th>Puntos</th></tr></thead><tbody>${body}</tbody></table></div>
  ${proj?'':`<div class="legend"><span><i style="background:#1aa34a"></i>3 primeros</span><span><i style="background:#d93636"></i>2 últimos</span><span>T/C/E = Trabajo / Comportamiento / Extra</span>${sc==='gen'?'<span>🏆×N = meses terminados como Maestro PAE</span>':''}<span>Objetivo de ${esc(mName(ctx))}: <b>${goal} p</b> (referencia del mes: ${maxMonth(g,ctx)} p)</span></div>`}`;
}
function tsv(g,sc){
  const {from,to}=range(sc),cur=sc==='gen'?stats(g,mk(today())+'-01',mEnd(mk(today()))):null;
  const head=['Puesto','Nº','Alumno','Trabajo','Comportamiento','Extra','Faltas','Nivel','% objetivo','Puntos'];
  const k=sc==='gen'?mk(today()):sc;
  return [head,...rank(g,from,to).map((z,i)=>[i+1,z.s.n,S.ini?initials(z.s.name):z.s.name,z.t,z.c,z.x,z.f,LV[lvl(g,cur?cur[z.s.id].pts:z.pts,k)].n,Math.max(0,Math.round((cur?cur[z.s.id].pts:z.pts)/th(g,k,z.s.id)[3]*100))+'%',z.pts])].map(r=>r.map(c=>String(c).replace(/[\t\n]/g,' ')).join('\t')).join('\n');
}
const emptyHTML=()=>`<div class="card"><h2>Este grupo aún no tiene alumnos</h2><p class="mut">Puedes cargar alumnos de prueba con nombres inventados o añadir los tuyos en Ajustes.</p><div class="row"><button class="ok" data-a="demo">Cargar alumnos de prueba</button><button data-a="tab" data-t="cfg">Ir a Ajustes</button></div></div>`;
const V={};
V.gen=()=>`<div class="bar0"><h2>Clasificación general · temporada</h2><button data-a="xls" data-sc="gen">Copiar para Excel</button></div>${rankHTML(S.g,'gen')}`;
V.mes=()=>{const ms=monthsWithData(S.g);return `<div class="bar0"><h2>Clasificación de ${esc(mName(S.month))}</h2><div class="row"><button data-a="mon" data-d="-1" aria-label="Mes anterior">◀</button><select id="msel" aria-label="Mes">${[...new Set([...ms,S.month])].sort().reverse().map(k=>`<option value="${k}"${k===S.month?' selected':''}>${mName(k)}</option>`).join('')}</select><button data-a="mon" data-d="1" aria-label="Mes siguiente">▶</button><button data-a="xls" data-sc="${S.month}">Copiar para Excel</button></div></div>${rankHTML(S.g,S.month)}`};

/* ---------- vista: registro semanal ---------- */
V.reg=()=>{
  const g=S.g,D=G(),P=D.cfg.p,mon=S.week,wed=add(mon,2),fri=add(mon,4),xm=extraMonth(mon),mKey=xm||mk(mon);
  if(!D.students.length)return emptyHTML();
  S.inc=today()>=mon&&today()<=fri?today():today()>fri?wed:mon;
  const ws=stats(g,mon,fri,true),ms=stats(g,mKey+'-01',mEnd(mKey));
  const cnt={};for(const[d,s,k]of D.ev)if(d>=mon&&d<=fri){if(k==='f')cnt[s]=(cnt[s]||0)+1}
  const cb=(d,sid)=>{const c=(D.rec[d]?.[sid]||[0,0])[1],pt=c*P.c;return `<td class="sep"><div class="ctr cb"><button class="bn" data-a="cb" data-d="${d}" data-s="${sid}" data-v="-1">−${P.c}</button><b class="${pt>0?'gp':pt<0?'gn':''}">${pt>0?'+':''}${pt}</b><button class="bp" data-a="cb" data-d="${d}" data-s="${sid}" data-v="1">+${P.c}</button></div></td>`};
  const cell=(d,k,sid)=>{const v=(D.rec[d]?.[sid]||[0,0])[k==='t'?0:1];return `<td${k==='t'?' class="s"':''}><div class="pm"><button class="aus" data-a="ab" data-d="${d}" data-s="${sid}" title="Marcar ausente" aria-label="Marcar ausente">Aus.</button><button class="bp${v===1?' on':''}" data-a="set" data-d="${d}" data-k="${k}" data-s="${sid}" data-v="1" aria-pressed="${v===1}">+${P[k]}</button><button class="bn${v===-1?' on':''}" data-a="set" data-d="${d}" data-k="${k}" data-s="${sid}" data-v="-1" aria-pressed="${v===-1}">−${P[k]}</button></div></td>`};
  const offTxt=d=>{const v=vacOf(g,d);return v?'🏖️ '+esc(v.n||'Vacaciones'):'No hay PAE'};
  const day=(d,id)=>offDay(g,d)?`<td class="s off" colspan="2">${offTxt(d)}</td>`:D.ab[d]?.[id]?`<td class="s" colspan="2"><button class="abs" data-a="ab" data-d="${d}" data-s="${id}">Ausente · tocar para quitar</button></td>`:cell(d,'t',id)+cb(d,id);
  const PZ=prize(g,mKey,ms);
  const rows=sortSt(g).map(s=>{const id=esc(s.id),c=cnt[s.id]||0,xv=xm?(D.ex[xm]?.[s.id]||0):0;
    const wt=ws[s.id].pts+xv*P.x,li=lvl(g,ms[s.id].pts,mKey);
    return `<tr><td class="l nm"><span class="num">${s.n}</span> ${LV[li].i} ${show(s.name)}${PZ.w.has(s.id)?' <span title="Premio del mes">💻</span>':''}</td>
    ${day(mon,id)}${day(wed,id)}
    ${xm?`<td class="s"><div class="pm"><button class="bn${xv===-1?' on':''}" data-a="ex" data-s="${id}" data-v="-1" aria-pressed="${xv===-1}">−${P.x}</button><button class="bp${xv===1?' on':''}" data-a="ex" data-s="${id}" data-v="1" aria-pressed="${xv===1}">+${P.x}</button></div></td>`:''}
    <td class="s"><div class="ctr"><button class="mini" data-a="ev" data-k="f" data-s="${id}" data-v="-1" aria-label="Quitar falta">−</button><b>${c}</b><button class="plus" data-a="ev" data-k="f" data-s="${id}" data-v="1" aria-label="Añadir falta">+</button></div></td>
    <td class="tot">${wt}</td><td class="tot">${ms[s.id].pts}</td></tr>`}).join('');
  const all=(d,k)=>`<br><button class="allb" data-a="all" data-d="${d}" data-k="${k}">Todos +${P[k]}</button>`;
  const offb=d=>vacOf(g,d)?`<span class="offb vac">Vacaciones</span>`:`<button class="offb" data-a="off" data-d="${d}">${D.off[d]?'Sí hay PAE':'No hay PAE'}</button>`;
  const sub=(d,c)=>offDay(g,d)?`<th class="s ${c}" colspan="2">Ese día no hay PAE: no cuenta</th>`:`<th class="s ${c}">Trabajo${all(d,'t')}</th><th class="${c} sep">Comportamiento${all(d,'c')}</th>`;
  return `<div class="bar0"><h2>Semana del ${fmt(mon)} al ${fmt(fri)}</h2>
   <div class="row"><button data-a="wk" data-d="-7" aria-label="Semana anterior">◀</button><input type="date" id="wkd" value="${mon}" aria-label="Elegir semana"><button data-a="wk" data-d="7" aria-label="Semana siguiente">▶</button><button data-a="wk" data-d="0">Hoy</button><button data-a="undo"${UNDO.length?'':' disabled'}>↶ Deshacer</button></div></div>
   ${vacOf(g,mon)&&vacOf(g,wed)?`<p class="card" style="padding:10px 14px">🏖️ Semana sin PAE: ${esc(vacOf(g,mon).n||'Vacaciones')}. No cuenta para la liga.</p>`:''}
   ${xm?`<p class="card" style="padding:10px 14px">⭐ Última semana de ${esc(mName(xm))}: columna <b>Extra / Racha</b> activa para premiar la constancia del mes.</p>`:''}
   ${PZ.html}<div class="scroll"><table class="reg"><thead>
   <tr><th class="l nm c1" rowspan="2">Alumno</th><th class="s day d1" colspan="2">${fmt(mon)} ${offb(mon)}</th><th class="s day d2" colspan="2">${fmt(wed)} ${offb(wed)}</th>${xm?'<th class="s c2" rowspan="2">Extra /<br>Racha</th>':''}<th class="s c3" rowspan="2">Faltas de<br>respeto</th><th class="c4" rowspan="2">Semana</th><th class="c4" rowspan="2">Mes<br>(${esc(MES[+mKey.slice(5)-1])})</th></tr>
   <tr>${sub(mon,'d1')}${sub(wed,'d2')}</tr>
   </thead><tbody>${rows}</tbody></table></div>
   <p class="mut" style="font-size:14px">Volver a tocar un botón activo lo quita. «Aus.» marca al alumno ausente ese día: no puntúa y su objetivo del mes baja. «No hay PAE» quita el día para todos (festivos, excursiones); las vacaciones se ponen en Ajustes. Las faltas solo se apuntan en lunes o miércoles: si hoy es uno de esos días se apunta directamente; si no, eliges cuál.</p>
   <h3 style="margin-top:20px">Niveles de ${esc(mName(mKey))} <span class="mut" style="font-weight:500">· referencia ${maxMonth(g,mKey)} p (sin ausencias)</span></h3>
   <div class="lvl">${(L=>LV.map((v,i)=>`<span>${v.i} ${v.n} <b>${i?L[i-1]+'+':'menos de '+L[0]} p</b></span>`).join(''))(th(g,mKey))}</div>`;
};

/* ---------- vista: trofeos ---------- */
function trophies(g,from,to){
  const z=Object.values(stats(g,from,to));if(!z.length)return null;
  // Juego limpio: menos faltas; si empatan, más puntos de Comportamiento
  const fair=()=>{const mf=Math.min(...z.map(q=>q.f)),c=z.filter(q=>q.f===mf),mc=Math.max(...c.map(q=>q.c));return{v:mf,w:c.filter(q=>q.c===mc),c:mc}};
  const best=(f,min)=>{const v=z.map(f),t=min?Math.min(...v):Math.max(...v);return{v:t,w:z.filter(q=>f(q)===t)}};
  return[{i:'⚽',n:'Pichichi del Trabajo',r:best(q=>q.t),u:'p'},{i:'🎖️',n:'Pichichi del Comportamiento',r:best(q=>q.c),u:'p'},{i:'🔥',n:'Premio a la Racha',r:best(q=>q.x),u:'p de Extra'},{i:'🤝',n:'Trofeo Juego Limpio',r:fair(),u:'faltas'},{i:'👑',n:'Líder de la liga',r:best(q=>q.pts),u:'p'}];
}
const winners=r=>`<div class="w">${r.w.map(q=>show(q.s.name)).join(', ')}</div>${r.w.length>1?`<div>${r.w.length} empatados</div>`:''}`;
V.tro=()=>{
  const g=S.g;if(!G().students.length)return emptyHTML();
  const sc=S.trof==='temp'?'gen':S.trofM,{from,to}=range(sc),T=trophies(g,from,to),has=evalDates(g,from,to).length||G().ev.some(e=>e[0]>=from&&e[0]<=to);
  const cur=mk(today()),past=monthsWithData(g).filter(k=>k<cur);
  const pal=past.map(k=>{const t=trophies(g,k+'-01',mEnd(k));return `<div class="card"><h3>${esc(mName(k))}</h3><p><b>🏆 Campeón:</b> ${t[4].r.w.map(q=>show(q.s.name)).join(', ')} (${t[4].r.v} p)</p><ul>${t.slice(0,4).map(x=>`<li>${x.i} ${x.n}: ${x.r.w.map(q=>show(q.s.name)).join(', ')}${x.r.w.length>1?` (${x.r.w.length} empatados)`:''}</li>`).join('')}</ul></div>`}).join('');
  return `<div class="bar0"><h2>Trofeos · ${S.trof==='temp'?'temporada':esc(mName(S.trofM))}</h2><div class="row">
   <button class="chip" data-a="trof" data-v="mes" aria-pressed="${S.trof==='mes'}">Mes</button><button class="chip" data-a="trof" data-v="temp" aria-pressed="${S.trof==='temp'}">Temporada</button>
   ${S.trof==='mes'?`<select id="tsel" aria-label="Mes">${monthsWithData(g).map(k=>`<option value="${k}"${k===S.trofM?' selected':''}>${mName(k)}</option>`).join('')}</select>`:''}</div></div>
   ${has?`<div class="tro">${T.map(x=>`<div class="tc"><div class="ic">${x.i}</div><h3>${x.n}</h3>${winners(x.r)}<div style="opacity:.85">${x.r.v} ${x.u}${'c' in x.r?` · ${x.r.c>0?'+':''}${x.r.c} p de Comportamiento`:''}</div></div>`).join('')}</div>`:'<div class="card mut">Aún no hay datos en este periodo.</div>'}
   <h2 style="margin-top:28px">Palmarés</h2>${pal?`<div class="pal">${pal}</div>`:'<div class="card mut">Aparecerá aquí cuando termine el primer mes con datos.</div>'}`;
};

/* ---------- vista: ajustes ---------- */
V.cfg=()=>{
  const D=G(),P=D.cfg.p,L=D.cfg.lv;
  const st=sortSt(S.g).map(s=>`<div class="row"><input type="number" min="1" max="999" value="${s.n}" data-st="n" data-s="${esc(s.id)}" aria-label="Número de lista"><input type="text" maxlength="40" value="${esc(s.name)}" data-st="name" data-s="${esc(s.id)}" aria-label="Nombre">${s.demo?'<span class="mut">prueba</span>':''}<button data-a="delst" data-s="${esc(s.id)}">Eliminar</button></div>`).join('');
  const nextN=D.students.reduce((m,s)=>Math.max(m,s.n),0)+1;
  return `<h2>Ajustes · ${GR[S.g]}</h2><div class="card" data-col="1"><h3>Idioma</h3><p class="mut">Cada profe elige el suyo. Se guarda en tu cuenta.</p><div class="row"><button class="chip" data-a="lang" data-l="es" aria-pressed="${I18?.lang()!=='ca'}" data-noi18n>Castellano</button><button class="chip" data-a="lang" data-l="ca" aria-pressed="${I18?.lang()==='ca'}" data-noi18n>Català</button></div></div>
  <div class="card" data-col="1"><h3>Qué se puntúa</h3><p class="mut">Cualquier profe puede cambiar cuántos puntos vale cada cosa. El cambio se aplica también a lo ya apuntado.</p><div class="cfgg">
   <label>Trabajo (± una vez por día)<input type="number" min="0" max="100" value="${P.t}" data-cfg="t"></label>
   <label>Comportamiento (± por cada toque)<input type="number" min="0" max="100" value="${P.c}" data-cfg="c"></label>
   <label>Extra / Racha (±)<input type="number" min="0" max="100" value="${P.x}" data-cfg="x"></label>
   <label>Falta de respeto (−)<input type="number" min="0" max="100" value="${P.f}" data-cfg="f"></label></div></div>
  <div class="card" data-col="3"><h3>Niveles del mes (automáticos)</h3><p class="mut">Cada nivel es un % de la referencia del mes: lunes y miércoles del mes × (Trabajo + un +Comportamiento) + Extra. Como el Comportamiento se puede sumar varias veces, se puede pasar del 100 %.</p><div class="cfgg">
   ${[1,2,3,4].map(i=>`<label>${LV[i].i} ${LV[i].n} (%)<input type="number" min="1" max="100" value="${L[i-1]}" data-lv="${i-1}"></label>`).join('')}</div>
   <p>${esc(mName(mk(today())))}: referencia ${maxMonth(S.g,mk(today()))} p → ${th(S.g,mk(today())).map((v,i)=>`${LV[i+1].i} ${LV[i+1].n} ${v} p`).join(' · ')}</p><p class="mut">Si un mes tiene festivos, puedes bajar los porcentajes. Por debajo del primer nivel: 🌱 Principiante.</p></div>
  <div class="card" data-col="2"><h3>Alumnos (${D.students.length})</h3><div class="stl">${st||'<p class="mut">Sin alumnos todavía.</p>'}</div>
   <form id="addf" class="row" style="margin-top:12px"><input type="number" id="addn" min="1" max="999" value="${nextN}" aria-label="Número de lista" style="width:76px"><input type="text" id="addname" maxlength="40" placeholder="Nombre" aria-label="Nombre del nuevo alumno" style="flex:1 1 200px"><button class="ok" type="submit">Añadir</button></form><button data-a="bulk" style="margin-top:8px">Añadir varios de golpe</button></div>
  <div class="card"><h3>Acceso de profesores</h3><p>Has entrado como <b>${esc(USER?.email||'')}</b>. <button data-a="logout">Salir</button></p>
   ${isAdmin()?`<p class="mut">Solo pueden entrar estas cuentas @${DOMINIO}, además de la tuya (administración). Todos ven y editan los mismos datos.</p>
   <div class="stl">${PROFES.length?PROFES.map(e=>`<div class="row"><span style="flex:1">${esc(e)}</span><button data-a="delprofe" data-e="${esc(e)}">Quitar</button></div>`).join(''):'<p class="mut">Todavía no has añadido a nadie.</p>'}</div>
   <form id="proff" class="row" style="margin-top:12px"><input type="email" id="profe" maxlength="80" placeholder="nombre@${DOMINIO}" aria-label="Correo del profe" style="flex:1 1 240px"><button class="ok" type="submit">Dar acceso</button></form>`
   :`<p class="mut">La lista de profes con acceso la gestiona ${esc(ADMIN_EMAIL)}.</p>`}</div>
  <div class="card" data-col="3"><h3>Vacaciones y días sin PAE</h3><p class="mut">Los días sin PAE no cuentan: no se puntúan y el objetivo del mes baja para todos. Las vacaciones se aplican a 5è y 6è.</p>
   <div class="stl">${D.vac.length?[...D.vac].sort((x,y)=>x.a<y.a?-1:1).map(v=>`<div class="row"><span style="flex:1">🏖️ <b>${esc(v.n||'Vacaciones')}</b> · ${fmt(v.a)}${v.b!==v.a?' – '+fmt(v.b):''} ${v.a.slice(0,4)}</span><button data-a="delvac" data-x="${v.a}|${v.b}">Quitar</button></div>`).join(''):'<p class="mut">No hay vacaciones puestas.</p>'}</div>
   <form id="vacf" class="row" style="margin-top:12px"><label class="row">Desde <input type="date" id="va" required></label><label class="row">Hasta <input type="date" id="vb" required></label><input type="text" id="vn" maxlength="30" placeholder="Nombre (p. ej. Navidad)" aria-label="Nombre del período" style="flex:1 1 180px"><button class="ok" type="submit">Añadir</button></form>
   ${Object.keys(D.off).length?`<p style="margin-top:14px"><b>Días sin PAE marcados en el registro (${GR[S.g]}):</b></p><div class="row">${Object.keys(D.off).sort().map(d=>`<button class="chip" data-a="off" data-d="${d}" title="Volver a activar">${fmt(d)} ${d.slice(0,4)} ✕</button>`).join('')}</div>`:''}</div>
  <div class="card" data-col="1"><h3>Premio del mes</h3><p class="mut">Se da el último día del mes a quien llega al nivel elegido en su objetivo del mes.</p><div class="cfgg" style="grid-template-columns:1fr"><label>Premio<input type="text" maxlength="80" value="${esc(D.cfg.pr.t)}" data-pr="t"></label><label>Nivel necesario<select data-pr="l">${[1,2,3,4].map(i=>`<option value="${i}"${D.cfg.pr.l===i?' selected':''}>${LV[i].i} ${LV[i].n}</option>`).join('')}</select></label></div></div><div class="card mini" data-col="3"><h3>Datos de prueba</h3><p class="mut">Alumnos con nombres inventados y sin puntos, para probar la app.</p><div class="row"><button data-a="demo">Cargar alumnos de prueba</button><button data-a="deldemo">Borrar datos de prueba</button></div></div>
  <div class="card"><h3>Copia de seguridad</h3><p class="mut">Copia los datos de los dos grupos como texto para guardarlos donde quieras, o restaura una copia anterior.</p><div class="row"><button data-a="backup">Copiar copia de seguridad</button><button data-a="paste">Pegar copia</button><label class="row"><span>Restaurar:</span><input type="file" id="rest" accept=".json,.txt,application/json,text/plain"></label></div></div>
  <div class="card"><h3>Borrar</h3><div class="row"><button class="danger" data-a="week0">Semana a 0</button><button class="danger" data-a="reset">Reiniciar todo</button></div><p class="mut">“Semana a 0” borra los puntos y faltas de la semana que tienes abierta en el Registro (${fmt(S.week)}). “Reiniciar todo” borra todos los puntos y faltas de ${GR[S.g]} y mantiene alumnos y ajustes.</p></div>`;
};

/* ---------- pantalla de clase ---------- */
function renderProj(){
  const p=$('#proj'),m=S.proj.mode;
  p.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:8px"><h1>Liga PAE · ${GR[S.g]} — ${m==='gen'?'General':esc(mName(mk(today())))}</h1><div class="row">
   <button class="chip" data-a="pm" data-v="gen" aria-pressed="${m==='gen'}">General</button><button class="chip" data-a="pm" data-v="mes" aria-pressed="${m==='mes'}">Este mes</button>
   <button class="chip" data-a="ini" aria-pressed="${S.ini}">Iniciales</button><button class="chip" data-a="fs">Pantalla completa</button><button class="chip danger" data-a="unproj">Salir</button></div></div>
   ${podHTML(S.g,m==='gen'?'gen':mk(today()))}<div class="card">${rankHTML(S.g,m==='gen'?'gen':mk(today()),true)}</div>`;
}

/* ---------- render ---------- */
function render(){
  document.body.className=S.g;
  $('#ttl').textContent='Liga PAE · '+GR[S.g];
  $$('[data-a=grp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===S.g));
  $$('[data-a=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===S.tab));
  $('#bsnd').textContent='Sonido: '+(S.snd?'sí':'no');
  $('#bini').textContent=S.ini?'Iniciales':'Nombres';
  const sc=$$('#main .scroll').map(e=>e.scrollLeft);
  $('#main').innerHTML=V[S.tab]();if(S.tab==='cfg')cfgCols();
  $$('#main .scroll').forEach((e,i)=>{if(sc[i])e.scrollLeft=sc[i]});
  $('#proj').hidden=!S.proj.on;if(S.proj.on)renderProj();
  ls.set('ligapae_prefs',JSON.stringify({g:S.g,tab:S.tab,snd:S.snd,ini:S.ini}));
}
function ficha(sid,k){
  const D=G(),s=D.students.find(x=>x.id===sid);if(!s)return;
  const from=k+'-01',to=mEnd(k),z=stats(S.g,from,to)[sid],li=lvl(S.g,z.pts,k),L=th(S.g,k),obj=th(S.g,k,sid)[3],P=D.cfg.p;
  const neg=[];for(const d of Object.keys(D.rec).sort()){if(d<from||d>to)continue;const r=D.rec[d][sid];if(!r)continue;if(r[0]===-1)neg.push(fmt(d)+' · Trabajo');if(r[1]<0)neg.push(fmt(d)+' · Comportamiento '+r[1]*P.c)}
  const ev=D.ev.filter(e=>e[1]===sid&&e[0]>=from&&e[0]<=to).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
  const grp=k2=>{const c={};ev.filter(e=>e[2]===k2).forEach(e=>c[e[0]]=(c[e[0]]||0)+1);return Object.entries(c).map(([d,n])=>fmt(d)+(n>1?' ×'+n:''))};
  const li2=a=>a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="mut">Ninguno</p>';
  modal(`<h3>${LV[li].i} ${show(s.name)} <span class="mut">· nº ${s.n}</span></h3><p class="mut">${esc(mName(k))}</p>
   <p style="font-size:34px;font-weight:800;margin:0;font-family:'Barlow Condensed'">${z.pts} puntos</p>
   <p>Nivel: <b>${LV[li].n}</b>${li<4?` · faltan ${L[li]-z.pts} p para ${LV[li+1].n}`:' · ¡Maestro PAE!'}</p>
   <p>Trabajo <b>${z.t}</b> · Comportamiento <b>${z.c}</b> · Extra <b>${z.x}</b> · Faltas <b>${z.f}</b> (−${z.f*P.f})</p><p><b>${Math.max(0,Math.round(z.pts/obj*100))}% del objetivo del mes</b> (${obj} p${obj<L[3]?', ajustado por ausencias':''}) · Maestro PAE: ${L[3]} p.</p>
   <h3>Días con −</h3>${li2(neg)}<h3>Faltas de respeto</h3>${li2(grp('f'))}
   <div class="row" style="justify-content:flex-end"><button data-a="mclose">Cerrar</button></div>`);
}

/* ---------- acciones ---------- */
const A={},UNDO=[];
// Guarda el estado del grupo antes de cada cambio del registro (máx. 30 pasos)
const mut=()=>{UNDO.push({g:S.g,j:JSON.stringify(S.data[S.g])});if(UNDO.length>30)UNDO.shift()};
A.undo=()=>{const u=UNDO.pop();if(!u)return;try{S.data[u.g]=clean(JSON.parse(u.j))}catch{return}if(u.g!==S.g)S.g=u.g;save(u.g);render();toast('Deshecho')};
A.delvac=b=>{const[a,bb]=String(b.dataset.x).split('|');if(!DT.test(a)||!DT.test(bb))return;const v=G().vac.find(x=>x.a===a&&x.b===bb);
  confirmBox('Quitar vacaciones',`Se quitará «${v?.n||'Vacaciones'}» (${fmt(a)} – ${fmt(bb)}) de 5è y 6è. Esos días volverán a contar.`,'Quitar',()=>{for(const g of['g5','g6']){S.data[g].vac=S.data[g].vac.filter(x=>!(x.a===a&&x.b===bb));save(g)}render();toast('Vacaciones quitadas')})};
A.off=b=>{const D=G(),d=b.dataset.d;if(!DT.test(d))return;mut();if(D.off[d])delete D.off[d];else D.off[d]=1;save();render();toast(D.off[d]?fmt(d)+': no hay PAE':fmt(d)+': vuelve a contar')};
A.ab=b=>{const D=G(),{d,s}=b.dataset;if(!DT.test(d)||!D.students.some(x=>x.id===s))return;mut();const m=D.ab[d]||(D.ab[d]={});
  if(m[s]){delete m[s]}else{m[s]=1;if(D.rec[d]){delete D.rec[d][s];if(!Object.keys(D.rec[d]).length)delete D.rec[d]}}
  if(!Object.keys(m).length)delete D.ab[d];save();render()};
A.grp=b=>{S.g=b.dataset.g;S.inc=null;render();savePrefs()};
A.tab=b=>{S.tab=b.dataset.t;closeModal();render();scrollTo({top:0})};
A.snd=()=>{S.snd=!S.snd;render();if(S.snd)SND.up()};
A.ini=()=>{S.ini=!S.ini;render()};
A.proj=()=>{S.proj.on=true;render()};
A.unproj=()=>{S.proj.on=false;if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});render()};
A.pm=b=>{S.proj.mode=b.dataset.v;renderProj()};
A.fs=()=>{const p=$('#proj');try{(document.fullscreenElement?document.exitFullscreen():p.requestFullscreen())?.catch?.(()=>toast('Pantalla completa no disponible aquí'))}catch{toast('Pantalla completa no disponible aquí')}};
A.wk=b=>{const d=+b.dataset.d;S.week=d?add(S.week,d):monday(today());S.inc=null;render()};
A.inc=b=>{S.inc=b.dataset.d;render()};
A.mon=b=>{S.month=mAdd(S.month,+b.dataset.d);render()};
A.trof=b=>{S.trof=b.dataset.v;render()};
A.xls=b=>copyText(tsv(S.g,b.dataset.sc));
A.ficha=b=>ficha(b.dataset.s,b.dataset.m);
A.mclose=closeModal;
A.mok=()=>{if(mOk&&mOk()===false)return;closeModal();};
A.set=b=>{
  const D=G(),{d,k,s}=b.dataset,v=+b.dataset.v,i=k==='t'?0:1;if(!DT.test(d)||!D.students.some(x=>x.id===s))return;
  mut();
  const day=D.rec[d]||(D.rec[d]={}),r=day[s]||[0,0],nv=r[i]===v?0:v;r[i]=nv;
  if(r[0]||r[1])day[s]=r;else delete day[s];if(!Object.keys(day).length)delete D.rec[d];
  nv===1?SND.up():nv===-1?SND.down():null;save();render();
};
A.cb=b=>{const D=G(),{d,s}=b.dataset,v=+b.dataset.v;if(!DT.test(d)||!D.students.some(x=>x.id===s))return;
  mut();
  const day=D.rec[d]||(D.rec[d]={}),r=day[s]||[0,0];r[1]=Math.max(-50,Math.min(50,r[1]+v));
  if(r[0]||r[1])day[s]=r;else delete day[s];if(!Object.keys(day).length)delete D.rec[d];
  v>0?SND.up():SND.down();save();render()};
A.all=b=>{const D=G(),{d,k}=b.dataset,i=k==='t'?0:1;if(offDay(S.g,d))return;mut();const day=D.rec[d]||(D.rec[d]={});for(const s of D.students){if(D.ab[d]?.[s.id])continue;const r=day[s.id]||[0,0];r[i]=i?Math.min(50,r[1]+1):1;day[s.id]=r}SND.up();save();render();toast('Todos +'+D.cfg.p[k])};
A.ex=b=>{const D=G(),xm=extraMonth(S.week);if(!xm)return;mut();const s=b.dataset.s,v=+b.dataset.v,m=D.ex[xm]||(D.ex[xm]={}),nv=m[s]===v?0:v;if(nv)m[s]=nv;else delete m[s];if(!Object.keys(m).length)delete D.ex[xm];nv===1?SND.up():nv===-1?SND.down():null;save();render()};
A.ev=b=>{
  const D=G(),{k,s}=b.dataset,v=+b.dataset.v,mon=S.week,fri=add(mon,4);if(!D.students.some(x=>x.id===s))return;if(k!=='f')return;
  const days=[mon,add(mon,2)].filter(d=>!offDay(S.g,d)&&!D.ab[d]?.[s]);
  if(v>0&&!days.length){toast('Esta semana no hay PAE el lunes ni el miércoles para este alumno');return}
  if(v>0&&days.includes(today())){mut();D.ev.push([today(),s,'f']);SND.down();save();render();toast('Falta apuntada hoy, '+fmt(today()));return}
  if(v>0){const nm=D.students.find(x=>x.id===s).name;
    modal(`<h3>Falta de respeto · ${show(nm)}</h3><p>¿Qué día fue?</p><div class="row">${days.map(d=>{return `<button class="${d===today()?'ok':''}" data-a="evday" data-d="${d}" data-s="${esc(s)}">${fmt(d)}</button>`}).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:14px"><button data-a="mclose">Cancelar</button></div>`);return}
  else{mut();let j=-1;D.ev.forEach((e,i)=>{if(e[1]===s&&e[2]===k&&e[0]>=mon&&e[0]<=fri&&(j<0||e[0]===S.inc||D.ev[j][0]!==S.inc))j=i});if(j<0)return;D.ev.splice(j,1)}
  save();render();
};
A.evday=b=>{const D=G(),{d,s}=b.dataset,mon=S.week;if(!DT.test(d)||(d!==mon&&d!==add(mon,2))||offDay(S.g,d)||!D.students.some(x=>x.id===s))return;mut();D.ev.push([d,s,'f']);closeModal();SND.down();save();render();toast('Falta apuntada el '+fmt(d))};
A.demo=()=>{const D=G(),list=DEMO[S.g],keep=new Set(list);
  // los de prueba que ya no están en la lista se quitan (con sus puntos); los reales no se tocan
  purge(D,new Set(D.students.filter(s=>s.demo&&!keep.has(s.name)).map(s=>s.id)));
  const have=new Set(D.students.map(s=>s.name));let n=D.students.reduce((m,s)=>Math.max(m,s.n),0);
  for(const name of list)if(!have.has(name))D.students.push({id:'s'+Math.random().toString(36).slice(2,10),n:++n,name,demo:true});
  save();render();toast(D.students.filter(s=>s.demo).length+' alumnos de prueba en '+GR[S.g])};
const purge=(D,ids)=>{for(const[d,r]of Object.entries(D.rec)){ids.forEach(i=>delete r[i]);if(!Object.keys(r).length)delete D.rec[d]}for(const[k,r]of Object.entries(D.ex)){ids.forEach(i=>delete r[i]);if(!Object.keys(r).length)delete D.ex[k]}D.ev=D.ev.filter(e=>!ids.has(e[1]));for(const[d,r]of Object.entries(D.ab)){ids.forEach(i=>delete r[i]);if(!Object.keys(r).length)delete D.ab[d]};D.students=D.students.filter(s=>!ids.has(s.id))};
A.deldemo=()=>{const D=G(),ids=new Set(D.students.filter(s=>s.demo).map(s=>s.id));if(!ids.size){toast('No hay datos de prueba');return}
  confirmBox('Borrar datos de prueba',`Se eliminarán ${ids.size} alumnos de prueba de ${GR[S.g]} y todos sus puntos.`,'Borrar',()=>{purge(D,ids);save();render();toast('Datos de prueba borrados')})};
A.delst=b=>{const D=G(),s=D.students.find(x=>x.id===b.dataset.s);if(!s)return;
  confirmBox('Eliminar alumno',`Se eliminará a ${s.name} y todos sus puntos y faltas. No se puede deshacer.`,'Eliminar',()=>{purge(D,new Set([s.id]));save();render()})};
A.week0=()=>{const D=G(),mon=S.week,fri=add(mon,4),xm=extraMonth(mon);
  confirmBox('Semana a 0',`Se borrarán los puntos y faltas de ${GR[S.g]} de la semana del ${fmt(mon)} al ${fmt(fri)}${xm?' (incluido el Extra del mes)':''}.`,'Poner a 0',()=>{delete D.rec[mon];delete D.rec[add(mon,2)];for(let i=0;i<5;i++)delete D.ab[add(mon,i)];if(xm)delete D.ex[xm];D.ev=D.ev.filter(e=>e[0]<mon||e[0]>fri);save();render();toast('Semana a 0')})};
A.reset=()=>{const D=G();confirmBox('Reiniciar todo',`Se borrarán TODOS los puntos y faltas de ${GR[S.g]}. Los alumnos y los ajustes se mantienen.`,'Reiniciar',()=>{D.rec={};D.ex={};D.ev=[];D.ab={};save();render();toast('Grupo reiniciado')},'BORRAR')};
A.login=async()=>{lmsg('');try{await signInWithPopup(auth,provider)}catch(e){if(!['auth/popup-closed-by-user','auth/cancelled-popup-request'].includes(e.code))lmsg('No se pudo entrar ('+(e.code||'error')+').')}};
A.logout=()=>{signOut(auth)};
const saveProfes=list=>setDoc(doc(fdb,'config','acceso'),{profes:list}).then(()=>toast('Lista de profes guardada')).catch(()=>toast('No se pudo guardar la lista'));
A.delprofe=b=>{const e=b.dataset.e;confirmBox('Quitar acceso',`${e} ya no podrá entrar en la Liga PAE.`,'Quitar',()=>saveProfes(PROFES.filter(x=>x!==e)))};
A.paste=()=>modal(`<h3>Pegar copia de seguridad</h3><p class="mut">Pega aquí el texto copiado con «Copiar copia de seguridad».</p><textarea id="ptxt" spellcheck="false"></textarea><div class="row" style="justify-content:flex-end;margin-top:10px"><button data-a="mclose">Cancelar</button><button class="ok" data-a="pasteok">Restaurar</button></div>`);
A.pasteok=()=>{const t=$('#ptxt')?.value||'';if(t.length>5e6){toast('Texto demasiado largo');return}let o;try{o=JSON.parse(t)}catch{toast('El texto no es una copia válida');return}
  if(!o||o.app!=='liga-pae'){toast('El texto no es una copia de Liga PAE');return}
  confirmBox('Restaurar copia',`Se sustituirán los datos de 5è y 6è (para todos los profes) por la copia del ${String(o.fecha||'').slice(0,10)}.`,'Restaurar',()=>{mut();S.data.g5=clean(o.g5);S.data.g6=clean(o.g6);save('g5');save('g6');render();toast('Copia restaurada')})};
A.backup=()=>copyText(JSON.stringify({app:'liga-pae',v:1,fecha:today(),g5:S.data.g5,g6:S.data.g6}));

/* ---------- ayuda: ¿Cómo funciona? (apartados siempre cerrados al abrir) ---------- */
const HELP={es:[
 ['Qué es la Liga PAE','Una liga de puntos como las de fútbol. 5è y 6è tienen cada uno sus alumnos, su clasificación, sus trofeos y sus niveles. Arriba cambias de grupo.'],
 ['Cómo se puntúa','Solo se evalúa los lunes y los miércoles. Trabajo: + o − una vez por día (volver a tocar lo quita). Comportamiento: se puede sumar o restar varias veces el mismo día. Faltas de respeto: restan puntos cada una. Extra / Racha: solo aparece la última semana del mes, para premiar la constancia.'],
 ['Ausencias y días sin PAE','«Aus.» marca a un alumno ausente ese día: no puntúa y su objetivo del mes baja solo para él. «No hay PAE» quita el día para toda la clase (festivos, excursiones) y se puede volver a activar sin perder nada. Las vacaciones se ponen en Ajustes.'],
 ['Niveles y objetivo del mes','Cada mes empieza de cero. Los niveles (Aprendiz, Avance, Constancia y Maestro PAE) son un porcentaje de los puntos posibles del mes y son iguales para toda la clase. El % de cada alumno se calcula sobre su objetivo personal, que baja si falta algún día. En la clasificación general, 🏆×N son los meses terminados como Maestro PAE.'],
 ['Cómo leer la clasificación','Pos.: puesto del alumno. Los 3 primeros salen en verde y, si hay más de 5 alumnos, los 2 últimos en rojo. Las flechas junto al puesto comparan con cómo estaba la clasificación antes del último día evaluado: ▲2 quiere decir que ese día subió 2 puestos y ▼3, que bajó 3; sin flecha, sigue igual. T / C / E son los puntos de Trabajo, Comportamiento y Extra, y Faltas, las faltas de respeto. Últimos 5 son los cinco últimos días evaluados (lunes y miércoles), de más antiguo a más reciente; el último lleva una rayita debajo. Cada círculo suma Trabajo y Comportamiento de ese día y resta las faltas: ✓ verde si el día fue en positivo, ✕ rojo si fue en negativo y – gris si quedó en 0 o no tuvo puntos. Nivel · % objetivo muestra el nivel del mes, el % de su objetivo y cuánto le falta para el siguiente nivel. Puntos es el total.'],
 ['Premio del mes','El último día del mes, quien llega a su objetivo del mes (Maestro PAE, o el nivel que elijas en Ajustes › Premio del mes) puede usar los Chromebooks. Como el objetivo baja si un alumno falta, quien ha faltado no sale perjudicado. En el registro ves quién lo tiene ya y le sale 💻 junto al nombre.'],
 ['Cambiar la puntuación','En Ajustes › Qué se puntúa, cualquier profe puede cambiar cuántos puntos vale cada cosa. El cambio se aplica también a todo lo ya apuntado, porque la app guarda cada + y − y lo multiplica por el valor actual. Los niveles se ajustan solos, porque son porcentajes. Si un mes tiene muchos festivos, puedes bajar los porcentajes de los niveles.'],
 ['Trofeos y palmarés','Cada mes y en toda la temporada se dan el Pichichi del Trabajo, el del Comportamiento, el Premio a la Racha, el Trofeo Juego Limpio y el Líder de la liga. Cuando acaba un mes, queda guardado en el palmarés.'],
 ['Pantalla de clase','El botón «Pantalla de clase» está arriba, al lado del título, y sirve para proyectar la liga en la pizarra digital. Enseña el grupo que tengas elegido (5è o 6è): arriba un podio con los tres primeros y debajo la clasificación en grande, con el nivel, el % del objetivo y los puntos de cada alumno. «General» muestra toda la temporada y «Este mes», el mes en curso. «Iniciales» cambia los nombres por sus iniciales, por si no quieres que se vean los nombres completos; vuelve a pulsarlo para verlos. «Pantalla completa» la pone a toda pantalla. «Salir» (o la tecla Esc) vuelve a la app. Desde aquí no se puede cambiar nada ni abrir la ficha de un alumno.'],
 ['Deshacer y copias de seguridad','«↶ Deshacer» recupera los últimos cambios del registro. En Ajustes puedes copiar una copia de seguridad de los dos grupos y restaurarla cuando quieras.']
],ca:[
 ['Què és la Lliga PAE','Una lliga de punts com les de futbol. 5è i 6è tenen cadascun els seus alumnes, la seva classificació, els seus trofeus i els seus nivells. A dalt canvies de grup.'],
 ['Com es puntua','Només s\'avalua els dilluns i els dimecres. Treball: + o − una vegada per dia (tornar-lo a tocar el treu). Comportament: es pot sumar o restar diverses vegades el mateix dia. Faltes de respecte: cadascuna resta punts. Extra / Ratxa: només apareix l\'última setmana del mes, per premiar la constància.'],
 ['Absències i dies sense PAE','«Abs.» marca un alumne absent aquell dia: no puntua i el seu objectiu del mes baixa només per a ell. «No hi ha PAE» treu el dia per a tota la classe (festius, excursions) i es pot tornar a activar sense perdre res. Les vacances es posen a Configuració.'],
 ['Nivells i objectiu del mes','Cada mes es comença de zero. Els nivells (Aprenent, Avanç, Constància i Mestre PAE) són un percentatge dels punts possibles del mes i són iguals per a tota la classe. El % de cada alumne es calcula sobre el seu objectiu personal, que baixa si falta algun dia. A la classificació general, 🏆×N són els mesos acabats com a Mestre PAE.'],
 ['Com llegir la classificació','Pos.: lloc de l\'alumne. Els 3 primers surten en verd i, si hi ha més de 5 alumnes, els 2 últims en vermell. Les fletxes al costat del lloc comparen amb com estava la classificació abans de l\'últim dia avaluat: ▲2 vol dir que aquell dia va pujar 2 llocs i ▼3, que en va baixar 3; sense fletxa, continua igual. T / C / E són els punts de Treball, Comportament i Extra, i Faltes, les faltes de respecte. Últims 5 són els cinc últims dies avaluats (dilluns i dimecres), del més antic al més recent; l\'últim porta una ratlleta a sota. Cada cercle suma Treball i Comportament d\'aquell dia i resta les faltes: ✓ verd si el dia va ser en positiu, ✕ vermell si va ser en negatiu i – gris si va quedar en 0 o no va tenir punts. Nivell · % objectiu mostra el nivell del mes, el % del seu objectiu i quant li falta per al nivell següent. Punts és el total.'],
 ['Premi del mes','L\'últim dia del mes, qui arriba al seu objectiu del mes (Mestre PAE, o el nivell que triïs a Configuració › Premi del mes) pot fer servir els Chromebooks. Com que l\'objectiu baixa si un alumne falta, qui ha faltat no en surt perjudicat. Al registre veus qui el té ja i li surt 💻 al costat del nom.'],
 ['Canviar la puntuació','A Configuració › Què es puntua, qualsevol mestre pot canviar quants punts val cada cosa. El canvi s\'aplica també a tot el que ja s\'ha apuntat, perquè l\'app guarda cada + i − i el multiplica pel valor actual. Els nivells s\'ajusten sols, perquè són percentatges. Si un mes té molts festius, pots baixar els percentatges dels nivells.'],
 ['Trofeus i palmarès','Cada mes i a tota la temporada es donen el Pichichi del Treball, el del Comportament, el Premi a la Ratxa, el Trofeu Joc Net i el Líder de la lliga. Quan acaba un mes, queda guardat al palmarès.'],
 ['Pantalla de classe','El botó «Pantalla de classe» és a dalt, al costat del títol, i serveix per projectar la lliga a la pissarra digital. Mostra el grup que tinguis triat (5è o 6è): a dalt un podi amb els tres primers i a sota la classificació en gran, amb el nivell, el % de l\'objectiu i els punts de cada alumne. «General» mostra tota la temporada i «Aquest mes», el mes en curs. «Inicials» canvia els noms per les inicials, per si no vols que es vegin els noms complets; torna-hi a prémer per veure\'ls. «Pantalla completa» la posa a tota pantalla. «Sortir» (o la tecla Esc) torna a l\'app. Des d\'aquí no es pot canviar res ni obrir la fitxa d\'un alumne.'],
 ['Desfer i còpies de seguretat','«↶ Desfer» recupera els últims canvis del registre. A Configuració pots copiar una còpia de seguretat dels dos grups i restaurar-la quan vulguis.']
]};
A.help=()=>{const ca=I18?.lang()==='ca',H=HELP[ca?'ca':'es'];
  modal(`<div data-noi18n><h3>${ca?'Com funciona?':'¿Cómo funciona?'}</h3>${H.map(([t,x])=>`<details class="hlp"><summary>${esc(t)}</summary><p>${esc(x)}</p></details>`).join('')}<div class="row" style="justify-content:flex-end;margin-top:14px"><button data-a="mclose">${ca?'Tancar':'Cerrar'}</button></div></div>`)};
A.lang=b=>{I18?.set(b.dataset.l);savePrefs()};
// Añadir varios alumnos de golpe: uno por línea; se numeran detrás de los que ya hay y no se repiten nombres
A.bulk=()=>modal(`<h3>Añadir alumnos de golpe</h3><p class="mut">Escribe o pega un alumno por línea (por ejemplo, copiados de una lista o de Excel). Se numeran por orden detrás de los que ya hay. Los nombres repetidos no se añaden.</p><textarea id="btxt" spellcheck="false" placeholder="Nombre y apellido"></textarea><div class="row" style="justify-content:flex-end;margin-top:10px"><button data-a="mclose">Cancelar</button><button class="ok" data-a="bulkok">Añadir alumnos</button></div>`);
A.bulkok=()=>{const D=G(),have=new Set(D.students.map(s=>s.name.toLowerCase()));let n=D.students.reduce((m,s)=>Math.max(m,s.n),0),k=0,rep=0;
  for(const line of String($('#btxt')?.value||'').split(/\r?\n/)){const name=cleanName(line.replace(/^\s*\d+\s*[.)\-:\t]?\s*/,'').replace(/\t+/g,' '));if(!name)continue;
    if(have.has(name.toLowerCase())){rep++;continue}if(D.students.length>=200)break;have.add(name.toLowerCase());D.students.push({id:'s'+Math.random().toString(36).slice(2,10),n:++n,name,demo:false});k++}
  if(!k){toast(rep?'Esos alumnos ya estaban':'Escribe al menos un nombre');return}closeModal();save();render();toast(k===1?'Añadido 1 alumno':'Añadidos '+k+' alumnos')};

// Ajustes en tres columnas: cada tarjeta lleva data-col (1, 2 o 3); las demás quedan debajo, a todo el ancho
function cfgCols(){const m=$('#main'),h=m.querySelector('h2');if(!h)return;const w=document.createElement('div');w.className='cfg3';
  for(const c of[1,2,3]){const col=document.createElement('div');col.className='cfgc';m.querySelectorAll(`.card[data-col="${c}"]`).forEach(e=>col.appendChild(e));w.appendChild(col)}
  h.after(w);const rest=[...m.querySelectorAll(':scope > .card')];if(rest.length){const r=document.createElement('div');r.className='cfg3 cfgb';rest.forEach(e=>r.appendChild(e));w.after(r)}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const f=A[b.dataset.a];if(f){e.preventDefault();f(b,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#mb').hidden)closeModal();else if(S.proj.on&&!document.fullscreenElement)A.unproj()}});
$('#mb').addEventListener('click',e=>{if(e.target.id==='mb')closeModal()});
document.addEventListener('submit',e=>{
  if(e.target.id==='vacf'){e.preventDefault();const a=$('#va').value,b=$('#vb').value,n=cleanName($('#vn').value).slice(0,30)||'Vacaciones';
    if(!DT.test(a)||!DT.test(b)){toast('Pon las dos fechas');return}if(b<a){toast('La fecha final es anterior a la inicial');return}
    if(pd(b)-pd(a)>200*864e5){toast('Período demasiado largo');return}
    for(const g of['g5','g6']){const D=S.data[g];if(D.vac.length>=60)continue;if(!D.vac.some(x=>x.a===a&&x.b===b))D.vac.push({a,b,n});save(g)}
    render();toast('Vacaciones añadidas: '+n);return}
  if(e.target.id==='proff'){e.preventDefault();if(!isAdmin())return;const v=($('#profe').value||'').trim().toLowerCase();
    if(!okEmail(v)){toast('Escribe un correo @'+DOMINIO);return}if(PROFES.includes(v)||v===ADMIN_EMAIL.toLowerCase()){toast('Ya tiene acceso');return}
    if(PROFES.length>=50){toast('Máximo 50 profes');return}saveProfes([...PROFES,v]);return}
  if(e.target.id!=='addf')return;e.preventDefault();
  const D=G(),name=cleanName($('#addname').value);if(!name){toast('Escribe un nombre');return}
  if(D.students.length>=200){toast('Máximo 200 alumnos');return}
  D.students.push({id:'s'+Math.random().toString(36).slice(2,10),n:num($('#addn').value,D.students.length+1,1,999),name,demo:false});
  save();render();$('#addname')?.focus();toast('Añadido: '+name);
});
document.addEventListener('change',e=>{
  const t=e.target,D=G();
  if(t.id==='wkd'&&DT.test(t.value)){S.week=monday(t.value);S.inc=null;render()}
  else if(t.id==='msel'&&MK.test(t.value)){S.month=t.value;render()}
  else if(t.id==='tsel'&&MK.test(t.value)){S.trofM=t.value;render()}
  else if(t.dataset.pr){const pr=D.cfg.pr;if(t.dataset.pr==='t')pr.t=prTxt(t.value)||defCfg().pr.t;else pr.l=num(t.value,4,1,4);save();render()}
  else if(t.dataset.cfg){D.cfg.p[t.dataset.cfg]=num(t.value,5,0,100);save();render()}
  else if(t.dataset.lv){const l=[...D.cfg.lv];l[+t.dataset.lv]=num(t.value,l[+t.dataset.lv],1,100);if(l.every((v,i)=>!i||v>l[i-1])){D.cfg.lv=l;save()}else toast('Cada nivel debe ser mayor que el anterior');render()}
  else if(t.dataset.st){const s=D.students.find(x=>x.id===t.dataset.s);if(!s)return;
    if(t.dataset.st==='n')s.n=num(t.value,s.n,1,999);else{const n=cleanName(t.value);if(n)s.name=n;else toast('El nombre no puede quedar vacío')}save();render()}
  else if(t.id==='rest'&&t.files?.[0]){const f=t.files[0];if(f.size>5e6){toast('Archivo demasiado grande');return}
    f.text().then(txt=>{let o;try{o=JSON.parse(txt)}catch{toast('El archivo no es una copia válida');return}
      if(!o||o.app!=='liga-pae'){toast('El archivo no es una copia de Liga PAE');return}
      confirmBox('Restaurar copia',`Se sustituirán los datos de 5è y 6è (para todos los profes) por la copia del ${String(o.fecha||'').slice(0,10)}.`,'Restaurar',()=>{S.data.g5=clean(o.g5);S.data.g6=clean(o.g6);save('g5');save('g6');render();toast('Copia restaurada')})})}
});
I18?.onChange(()=>render());
render();
}
