/* ===== Idioma: castellano / català (Liga PAE) =====
   La app está escrita en castellano. En catalán se traduce lo que se ve en pantalla
   (textos, placeholder, title, aria-label) justo al dibujarlo. Los datos guardados no se tocan. */
(()=>{
const KEY='ligapae_lang';
let LANG=(()=>{try{return localStorage.getItem(KEY)==='ca'?'ca':'es'}catch{return'es'}})();
const ES={MES:null,DIA:null},CA={MES:['gener','febrer','març','abril','maig','juny','juliol','agost','setembre','octubre','novembre','desembre'],DIA:['Dg','Dl','Dt','Dc','Dj','Dv','Ds']};
let ARR=null;
function setArrays(){if(!ARR)return;for(const k of['MES','DIA']){const a=ARR[k],src=LANG==='ca'?CA[k]:ES[k];a.splice(0,a.length,...src)}}
const hasK=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const LVCA={'Principiante':'Principiant','Aprendiz':'Aprenent','Avance':'Avanç','Constancia':'Constància','Maestro PAE':'Mestre PAE'};
const lvTr=s=>s.replace(/Principiante|Aprendiz|Avance|Constancia|Maestro PAE/g,m=>LVCA[m]);
const dE=s=>/^[aeiouàèéíòóúh]/i.test(s)?"d'"+s:'de '+s;
const EX={
// cabecera y pestañas
"Liga PAE":"Lliga PAE","¿Cómo funciona?":"Com funciona?","Sonido: sí":"So: sí","Sonido: no":"So: no","Nombres":"Noms","Iniciales":"Inicials","Pantalla de clase":"Pantalla de classe","Salir":"Sortir",
"Clasificación general":"Classificació general","Registro semanal":"Registre setmanal","Trofeos":"Trofeus","Clasificación del mes":"Classificació del mes","Ajustes":"Configuració",
"Cargando…":"Carregant…","Cargando datos…":"Carregant dades…","Conectando…":"Connectant…","Guardando…":"Desant…","🔒 Guardado en Firebase":"🔒 Desat a Firebase",
"Conectando con tu almacenamiento privado…":"Connectant amb el teu emmagatzematge privat…","🔒 Guardado en tu cuenta · solo tú puedes ver estos datos":"🔒 Desat al teu compte · només tu pots veure aquestes dades","Guardado solo en este navegador":"Desat només en aquest navegador","⚠️ No se pudo guardar en la nube; queda copia en este navegador":"⚠️ No s'ha pogut desar al núvol; queda una còpia en aquest navegador",
"⚠️ Sin conexión: se guardará al volver la conexión":"⚠️ Sense connexió: es desarà quan torni la connexió","⚠️ No se pudo guardar; reintentando…":"⚠️ No s'ha pogut desar; s'està tornant a provar…","Otro profe ha cambiado los datos: se han cargado sus cambios":"Un altre mestre ha canviat les dades: s'han carregat els seus canvis",
"Otro profe estaba editando a la vez: revisa tu último cambio":"Un altre mestre estava editant alhora: revisa el teu últim canvi","Tu cuenta no tiene permiso para guardar":"El teu compte no té permís per desar",
// acceso (Firebase)
"Acceso solo para el profesorado con cuenta de Google @pm.csfa.es":"Accés només per al professorat amb compte de Google @pm.csfa.es","Entrar con Google":"Entrar amb Google","Salir y probar con otra cuenta":"Sortir i provar amb un altre compte",
"Acceso de profesores":"Accés del professorat","Has entrado como":"Has entrat com a","Todavía no has añadido a nadie.":"Encara no has afegit ningú.","Correo del profe":"Correu del mestre","Dar acceso":"Donar accés","Quitar acceso":"Treure accés",
"Solo pueden entrar estas cuentas @pm.csfa.es, además de la tuya (administración). Todos ven y editan los mismos datos.":"Només poden entrar aquests comptes @pm.csfa.es, a més del teu (administració). Tots veuen i editen les mateixes dades.",
"Lista de profes guardada":"Llista de mestres desada","No se pudo guardar la lista":"No s'ha pogut desar la llista","Máximo # profes":"Màxim # mestres",
// ajustes
"Idioma":"Idioma","Cada profe elige el suyo. Se guarda en tu cuenta.":"Cada mestre tria el seu. Es desa al teu compte.",
"Alumnos (#)":"Alumnes (#)","Número de lista":"Número de llista","Nombre":"Nom","prueba":"prova","Eliminar":"Eliminar","Nombre del nuevo alumno":"Nom del nou alumne","Nombre y apellido":"Nom i cognom","Añadir":"Afegir","Sin alumnos todavía.":"Encara no hi ha alumnes.",
"Qué se puntúa":"Què es puntua","Cualquier profe puede cambiar cuántos puntos vale cada cosa. El cambio se aplica también a lo ya apuntado.":"Qualsevol mestre pot canviar quants punts val cada cosa. El canvi s'aplica també al que ja s'ha apuntat.",
"Trabajo (± una vez por día)":"Treball (± una vegada per dia)","Comportamiento (± por cada toque)":"Comportament (± per cada toc)","Extra / Racha (±)":"Extra / Ratxa (±)","Falta de respeto (−)":"Falta de respecte (−)",
"Vacaciones y días sin PAE":"Vacances i dies sense PAE","Los días sin PAE no cuentan: no se puntúan y el objetivo del mes baja para todos. Las vacaciones se aplican a 5è y 6è.":"Els dies sense PAE no compten: no es puntuen i l'objectiu del mes baixa per a tothom. Les vacances s'apliquen a 5è i 6è.",
"No hay vacaciones puestas.":"No hi ha vacances posades.","Desde":"Des de","Hasta":"Fins a","Nombre (p. ej. Navidad)":"Nom (p. ex. Nadal)","Nombre del período":"Nom del període","Quitar":"Treure","Vacaciones":"Vacances","Quitar vacaciones":"Treure vacances","Vacaciones quitadas":"Vacances tretes",
"Días sin PAE marcados en el registro (5è):":"Dies sense PAE marcats al registre (5è):","Días sin PAE marcados en el registro (6è):":"Dies sense PAE marcats al registre (6è):","Volver a activar":"Tornar a activar",
"Niveles del mes (automáticos)":"Nivells del mes (automàtics)",
"Cada nivel es un % de la referencia del mes: lunes y miércoles del mes × (Trabajo + un +Comportamiento) + Extra. Como el Comportamiento se puede sumar varias veces, se puede pasar del 100 %.":"Cada nivell és un % de la referència del mes: dilluns i dimecres del mes × (Treball + un +Comportament) + Extra. Com que el Comportament es pot sumar diverses vegades, es pot passar del 100 %.",
"Si un mes tiene festivos, puedes bajar los porcentajes. Por debajo del primer nivel: 🌱 Principiante.":"Si un mes té festius, pots baixar els percentatges. Per sota del primer nivell: 🌱 Principiant.",
"Datos de prueba":"Dades de prova","Alumnos con nombres inventados y sin puntos, para probar la app.":"Alumnes amb noms inventats i sense punts, per provar l'app.","Cargar alumnos de prueba":"Carregar alumnes de prova","Borrar datos de prueba":"Esborrar dades de prova","No hay datos de prueba":"No hi ha dades de prova","Datos de prueba borrados":"Dades de prova esborrades",
"Copia de seguridad":"Còpia de seguretat","Copia los datos de los dos grupos como texto para guardarlos donde quieras, o restaura una copia anterior.":"Copia les dades dels dos grups com a text per desar-les on vulguis, o restaura una còpia anterior.","Copiar copia de seguridad":"Copiar còpia de seguretat","Pegar copia":"Enganxar còpia","Restaurar:":"Restaurar:","Restaurar copia":"Restaurar còpia","Restaurar":"Restaurar","Copia restaurada":"Còpia restaurada",
"Borrar":"Esborrar","Semana a 0":"Setmana a 0","Reiniciar todo":"Reiniciar-ho tot","Poner a 0":"Posar a 0","Reiniciar":"Reiniciar","Grupo reiniciado":"Grup reiniciat","Eliminar alumno":"Eliminar alumne","Borrar datos de prueba ":"Esborrar dades de prova",
"Cancelar":"Cancel·lar","Cerrar":"Tancar","Escribe":"Escriu","para confirmar":"per confirmar","Texto de confirmación incorrecto":"Text de confirmació incorrecte","Copiado al portapapeles":"Copiat al porta-retalls","Copia manual":"Còpia manual","Selecciona todo y copia (Ctrl+C).":"Selecciona-ho tot i copia (Ctrl+C).",
"El archivo no es una copia válida":"L'arxiu no és una còpia vàlida","El archivo no es una copia de Liga PAE":"L'arxiu no és una còpia de Lliga PAE","Archivo demasiado grande":"Arxiu massa gran","Escribe un nombre":"Escriu un nom","Máximo # alumnos":"Màxim # alumnes","El nombre no puede quedar vacío":"El nom no pot quedar buit","Cada nivel debe ser mayor que el anterior":"Cada nivell ha de ser més gran que l'anterior",
"Pon las dos fechas":"Posa les dues dates","La fecha final es anterior a la inicial":"La data final és anterior a la inicial","Período demasiado largo":"Període massa llarg","Deshecho":"Desfet",
// registro
"Semana anterior":"Setmana anterior","Elegir semana":"Triar setmana","Semana siguiente":"Setmana següent","Hoy":"Avui","↶ Deshacer":"↶ Desfer","Alumno":"Alumne","No hay PAE":"No hi ha PAE","Sí hay PAE":"Sí que hi ha PAE",
"Faltas de":"Faltes de","respeto":"respecte","Semana":"Setmana","Mes":"Mes","Trabajo":"Treball","Comport.":"Comport.","Comportamiento":"Comportament","Todos +#":"Tots +#","Marcar ausente":"Marcar absent","Aus.":"Abs.","Quitar falta":"Treure falta","Añadir falta":"Afegir falta",
"Ausente · tocar para quitar":"Absent · toca per treure","¿Qué día fue?":"Quin dia va ser?","Ese día no hay PAE: no cuenta":"Aquell dia no hi ha PAE: no compta","Extra /":"Extra /","Racha":"Ratxa","Extra / Racha":"Extra / Ratxa","activa para premiar la constancia del mes.":"activa per premiar la constància del mes.",
"Volver a tocar un botón activo lo quita. «Aus.» marca al alumno ausente ese día: no puntúa y su objetivo del mes baja. «No hay PAE» quita el día para todos (festivos, excursiones); las vacaciones se ponen en Ajustes. Las faltas solo se apuntan en lunes o miércoles: si hoy es uno de esos días se apunta directamente; si no, eliges cuál.":"Tornar a tocar un botó actiu el treu. «Abs.» marca l'alumne absent aquell dia: no puntua i el seu objectiu del mes baixa. «No hi ha PAE» treu el dia per a tothom (festius, excursions); les vacances es posen a Configuració. Les faltes només s'apunten en dilluns o dimecres: si avui és un d'aquests dies s'apunta directament; si no, tries quin.",
"menos de # p":"menys de # p","Esta semana no hay PAE el lunes ni el miércoles para este alumno":"Aquesta setmana no hi ha PAE el dilluns ni el dimecres per a aquest alumne",
// clasificación
"Clasificación general · temporada":"Classificació general · temporada","Copiar para Excel":"Copiar per a Excel","Pos.":"Pos.","T / C / E":"T / C / E","Faltas":"Faltes","Últimos #":"Últims #","Nivel · % objetivo (mes)":"Nivell · % objectiu (mes)","Nivel · % objetivo":"Nivell · % objectiu","Puntos":"Punts",
"# primeros":"# primers","# últimos":"# últims","T/C/E = Trabajo / Comportamiento / Extra":"T/C/E = Treball / Comportament / Extra","🏆×N = meses terminados como Maestro PAE":"🏆×N = mesos acabats com a Mestre PAE","¡Maestro PAE!":"Mestre PAE!",
"Mes anterior":"Mes anterior","Mes siguiente":"Mes següent","Este grupo aún no tiene alumnos":"Aquest grup encara no té alumnes","Puedes cargar alumnos de prueba con nombres inventados o añadir los tuyos en Ajustes.":"Pots carregar alumnes de prova amb noms inventats o afegir els teus a Configuració.","Ir a Ajustes":"Anar a Configuració",
"Objetivo del mes: # p":"Objectiu del mes: # p","Maestro PAE en # mes":"Mestre PAE en # mes","Maestro PAE en # meses":"Mestre PAE en # mesos",
// ficha
"Nivel:":"Nivell:","· Comportamiento":"· Comportament","· Extra":"· Extra","· Faltas":"· Faltes","Días con −":"Dies amb −","Ninguno":"Cap","Faltas de respeto":"Faltes de respecte","# puntos":"# punts","· nº #":"· núm. #","(# p) · Maestro PAE: # p.":"(# p) · Mestre PAE: # p.","(# p, ajustado por ausencias) · Maestro PAE: # p.":"(# p, ajustat per absències) · Mestre PAE: # p.","#% del objetivo del mes":"#% de l'objectiu del mes",
// trofeos
"Mes":"Mes","Temporada":"Temporada","Aún no hay datos en este periodo.":"Encara no hi ha dades en aquest període.","Palmarés":"Palmarès","Aparecerá aquí cuando termine el primer mes con datos.":"Apareixerà aquí quan acabi el primer mes amb dades.","Trofeos · temporada":"Trofeus · temporada",
"Pichichi del Trabajo":"Pichichi del Treball","Pichichi del Comportamiento":"Pichichi del Comportament","Premio a la Racha":"Premi a la Ratxa","Trofeo Juego Limpio":"Trofeu Joc Net","Líder de la liga":"Líder de la lliga","🏆 Campeón:":"🏆 Campió:","# empatados":"# empatats","# p":"# p","# p de Extra":"# p d'Extra","# faltas":"# faltes",
// proyector
"General":"General","Este mes":"Aquest mes","Pantalla completa":"Pantalla completa","Pantalla completa no disponible aquí":"Pantalla completa no disponible aquí",
// añadir de golpe
"Añadir varios de golpe":"Afegir-ne diversos de cop","Añadir alumnos de golpe":"Afegir alumnes de cop","Añadir alumnos":"Afegir alumnes","Escribe o pega un alumno por línea (por ejemplo, copiados de una lista o de Excel). Se numeran por orden detrás de los que ya hay. Los nombres repetidos no se añaden.":"Escriu o enganxa un alumne per línia (per exemple, copiats d'una llista o d'Excel). Es numeren per ordre darrere dels que ja hi ha. Els noms repetits no s'afegeixen.","Esos alumnos ya estaban":"Aquests alumnes ja hi eren","Escribe al menos un nombre":"Escriu almenys un nom","Añadido # alumno":"Afegit # alumne","Añadidos # alumnos":"Afegits # alumnes",
// premio del mes
"Premio del mes":"Premi del mes","Se da el último día del mes a quien llega al nivel elegido en su objetivo del mes.":"Es dona l'últim dia del mes a qui arriba al nivell triat en el seu objectiu del mes.","Premio":"Premi","Nivel necesario":"Nivell necessari",
"Usar los Chromebooks el último día del mes":"Fer servir els Chromebooks l'últim dia del mes","Ahora lo tienen # de #:":"Ara el tenen # de #:","Lo consiguieron # de #:":"L'han aconseguit # de #:","Nadie lo consiguió.":"Ningú no l'ha aconseguit.","Todavía no lo tiene nadie.":"Encara no el té ningú.",
// niveles
"Principiante":"Principiant","Aprendiz":"Aprenent","Avance":"Avanç","Constancia":"Constància","Maestro PAE":"Mestre PAE"
};
const RX=[
[/^💻 Premio de (.+):$/,(m,a)=>`💻 Premi ${dE(a)}:`],
[/^Lo consigue quien llega a (\S+) (Aprendiz|Avance|Constancia|Maestro PAE) en su objetivo del mes \(se ajusta si falta algún día\)\.$/,(m,i,l)=>`L'aconsegueix qui arriba a ${i} ${LVCA[l]} en el seu objectiu del mes (s'ajusta si falta algun dia).`],
[/^Liga PAE · (5è|6è)$/,(m,g)=>`Lliga PAE · ${g}`],
[/^Liga PAE · (5è|6è) — General$/,(m,g)=>`Lliga PAE · ${g} — General`],
[/^Liga PAE · (5è|6è) — (.+)$/,(m,g,x)=>`Lliga PAE · ${g} — ${x}`],
[/^Ajustes · (.+)$/,(m,g)=>`Configuració · ${g}`],
[/^(Guardando…|🔒 Guardado en Firebase|Conectando…|Otro profe ha cambiado los datos: se han cargado sus cambios|⚠️ Sin conexión: se guardará al volver la conexión|⚠️ No se pudo guardar; reintentando…) · (.+)$/,(m,a,b)=>`${tr0(a)} · ${b}`],
[/^(.+): referencia (\d+) p → (.+)$/,(m,a,n,r)=>`${a}: referència ${n} p → ${lvTr(r)}`],
[/^(\S+ \S+ ?)?(📘|🧭|🔥|🏆) (Aprendiz|Avance|Constancia|Maestro PAE) \(%\)$/,(m,_,i,n)=>`${i} ${LVCA[n]} (%)`],
[/^(🌱|📘|🧭|🔥|🏆) (Principiante|Aprendiz|Avance|Constancia|Maestro PAE)$/,(m,i,n)=>`${i} ${LVCA[n]}`],
[/^“Semana a 0” borra los puntos y faltas de la semana que tienes abierta en el Registro \((.+)\)\. “Reiniciar todo” borra todos los puntos y faltas de (.+) y mantiene alumnos y ajustes\.$/,(m,d,g)=>`“Setmana a 0” esborra els punts i les faltes de la setmana que tens oberta al Registre (${d}). “Reiniciar-ho tot” esborra tots els punts i les faltes de ${g} i manté alumnes i configuració.`],
[/^(\d+) alumnos de prueba en (.+)$/,(m,n,g)=>`${n} alumnes de prova a ${g}`],
[/^Semana del (.+) al (.+)$/,(m,a,b)=>`Setmana del ${a} al ${b}`],
[/^Niveles de (.+)$/,(m,a)=>`Nivells ${dE(a)}`],
[/^· referencia (\d+) p \(sin ausencias\)$/,(m,n)=>`· referència ${n} p (sense absències)`],
[/^\((.+)\)$/,(m,a)=>`(${a})`],
[/^Falta de respeto · (.+)$/,(m,a)=>`Falta de respecte · ${a}`],
[/^(.+): no hay PAE$/,(m,a)=>`${a}: no hi ha PAE`],[/^(.+): vuelve a contar$/,(m,a)=>`${a}: torna a comptar`],
[/^⭐ Última semana de (.+): columna$/,(m,a)=>`⭐ Última setmana ${dE(a)}: columna`],
[/^🏖️ Semana sin PAE: (.+)\. No cuenta para la liga\.$/,(m,a)=>`🏖️ Setmana sense PAE: ${a==='Vacaciones'?'Vacances':a}. No compta per a la lliga.`],
[/^🏖️ Vacaciones$/,()=>'🏖️ Vacances'],
[/^(\d+) para (Aprendiz|Avance|Constancia|Maestro PAE)$/,(m,n,l)=>`${n} per a ${LVCA[l]}`],
[/^Objetivo de (.+):$/,(m,a)=>`Objectiu ${dE(a)}:`],
[/^\(referencia del mes: (\d+) p\)$/,(m,n)=>`(referència del mes: ${n} p)`],
[/^· faltan (\d+) p para (Aprendiz|Avance|Constancia|Maestro PAE)$/,(m,n,l)=>`· falten ${n} p per a ${LVCA[l]}`],
[/^· ¡Maestro PAE!$/,()=>'· Mestre PAE!'],
[/^Trofeos · (.+)$/,(m,a)=>`Trofeus · ${a}`],
[/^Clasificación de (.+)$/,(m,a)=>`Classificació ${dE(a)}`],
[/^Se eliminarán (\d+) alumnos de prueba de (.+) y todos sus puntos\.$/,(m,n,g)=>`S'eliminaran ${n} alumnes de prova de ${g} i tots els seus punts.`],
[/^Se borrarán TODOS los puntos y faltas de (.+)\. Los alumnos y los ajustes se mantienen\.$/,(m,g)=>`S'esborraran TOTS els punts i les faltes de ${g}. Els alumnes i la configuració es mantenen.`],
[/^Se eliminará a (.+) y todos sus puntos y faltas\. No se puede deshacer\.$/,(m,a)=>`S'eliminarà ${a} i tots els seus punts i faltes. No es pot desfer.`],
[/^Se borrarán los puntos y faltas de (.+) de la semana del (.+) al (.+?)( \(incluido el Extra del mes\))?\.$/,(m,g,a,b,x)=>`S'esborraran els punts i les faltes de ${g} de la setmana del ${a} al ${b}${x?" (inclòs l'Extra del mes)":''}.`],
[/^Se quitará «(.+)» \((.+) – (.+)\) de 5è y 6è\. Esos días volverán a contar\.$/,(m,n,a,b)=>`Es traurà «${n==='Vacaciones'?'Vacances':n}» (${a} – ${b}) de 5è i 6è. Aquests dies tornaran a comptar.`],
[/^Se sustituirán los datos actuales de 5è y 6è por la copia del (.*)\.$/,(m,d)=>`Se substituiran les dades actuals de 5è i 6è per la còpia del ${d}.`],
[/^Se sustituirán los datos de 5è y 6è \(para todos los profes\) por la copia del (.*)\.$/,(m,d)=>`Se substituiran les dades de 5è i 6è (per a tots els mestres) per la còpia del ${d}.`],
[/^Vacaciones añadidas: (.+)$/,(m,a)=>`Vacances afegides: ${a==='Vacaciones'?'Vacances':a}`],
[/^Añadido: (.+)$/,(m,a)=>`Afegit: ${a}`],
[/^Falta apuntada hoy, (.+)$/,(m,a)=>`Falta apuntada avui, ${a}`],[/^Falta apuntada el (.+)$/,(m,a)=>`Falta apuntada el ${a}`],
[/^Todos \+(\d+)$/,(m,n)=>`Tots +${n}`],
[/^(.+) ya no podrá entrar en la Liga PAE\.$/,(m,a)=>`${a} ja no podrà entrar a la Lliga PAE.`],
[/^La cuenta (.*) no tiene acceso\. Pide a (.+) que te añada\.$/,(m,a,b)=>`El compte ${a} no té accés. Demana a ${b} que t'hi afegeixi.`],
[/^Solo se puede entrar con una cuenta @(.+)\.$/,(m,a)=>`Només s'hi pot entrar amb un compte @${a}.`],
[/^La lista de profes con acceso la gestiona (.+)\.$/,(m,a)=>`La llista de mestres amb accés la gestiona ${a}.`],
[/^No se pudo entrar(.*)$/,(m,a)=>`No s'ha pogut entrar${a}`],
[/^(.+) \((\d+) empatados\)$/,(m,a,n)=>`${a} (${n} empatats)`],
[/^(⚽|🎖️|🔥|🤝) (.+): (.+)$/,(m,i,t,w)=>`${i} ${tr0(t)}: ${w}`],
[/^· ([+−-]?\d+) p de Comportamiento$/,(m,n)=>`· ${n} p de Comportament`],
[/^(.+) · Trabajo$/,(m,a)=>`${a} · Treball`],[/^(.+) · Comportamiento (-?\d+)$/,(m,a,n)=>`${a} · Comportament ${n}`],
];
const FR=[];

const MISS=new Set();
function trCore(s){
  if(hasK(EX,s))return EX[s];
  const nums=[];const k=s.replace(/\d+/g,m=>{nums.push(m);return'#'});
  if(nums.length&&hasK(EX,k)){let i=0;return EX[k].replace(/#/g,()=>nums[i++]??'#')}
  for(const[re,fn]of RX){const m=s.match(re);if(m)return fn(...m)}
  let o=s;for(const[re,fn]of FR)o=o.replace(re,fn);
  if(o===s)MISS.add(s);
  return o;
}
const tr0=s=>hasK(EX,s)?EX[s]:trCore(s);
function tr(s){if(LANG!=='ca'||!s||typeof s!=='string')return s;try{const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2]||!/[A-Za-zÀ-ú]/.test(m[2]))return s;return m[1]+String(trCore(m[2]))+m[3]}catch(e){return s}}
const ORIG=new WeakMap(),OUT=new WeakMap(),ATTR=new WeakMap();
const SKIP='script,style,textarea,[data-noi18n]';
function tText(n){const p=n.parentElement;if(!p||p.closest(SKIP))return;const v=n.nodeValue;
  if(LANG!=='ca'){if(ORIG.has(n)){const o=ORIG.get(n),out=OUT.get(n);ORIG.delete(n);OUT.delete(n);if(v===out&&v!==o)n.nodeValue=o}return}
  if(OUT.get(n)===v)return;
  const t=tr(v);ORIG.set(n,v);OUT.set(n,t);if(t!==v)n.nodeValue=t}
function tEl(el){if(el.closest&&el.closest('script,style,[data-noi18n]'))return;let st=ATTR.get(el);
  for(const a of['placeholder','title','aria-label']){if(!el.hasAttribute(a))continue;const v=el.getAttribute(a);
    if(st&&st[a]&&st[a].out===v){if(LANG!=='ca'){el.setAttribute(a,st[a].orig);delete st[a]}continue}
    if(LANG!=='ca')continue;const t=tr(v);if(!st){st={};ATTR.set(el,st)}st[a]={orig:v,out:t};if(t!==v)el.setAttribute(a,t)}}
function one(n){try{if(n.nodeType===3)tText(n);else if(n.nodeType===1)tEl(n)}catch(e){}}
function tree(root){if(!root)return;one(root);if(root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;while(n=w.nextNode())one(n)}
let busy=false;
function now(n){if(LANG!=='ca'||busy||!n)return;busy=true;try{tree(n)}catch(e){}finally{busy=false}}
// Traducción síncrona: se traduce justo al escribir en la página
try{
  const EP=Element.prototype,NP=Node.prototype;
  const ih=Object.getOwnPropertyDescriptor(EP,'innerHTML');
  if(ih&&ih.set)Object.defineProperty(EP,'innerHTML',{configurable:true,enumerable:ih.enumerable,get(){return ih.get.call(this)},set(v){ih.set.call(this,v);now(this)}});
  const tc=Object.getOwnPropertyDescriptor(NP,'textContent');
  if(tc&&tc.set)Object.defineProperty(NP,'textContent',{configurable:true,enumerable:tc.enumerable,get(){return tc.get.call(this)},set(v){tc.set.call(this,v);now(this)}});
  const sa=EP.setAttribute;EP.setAttribute=function(a,v){sa.call(this,a,v);if(a==='title'||a==='placeholder'||a==='aria-label')now(this)};
}catch(e){}
// Red de seguridad: lo que se cuele por otro camino se traduce en cuanto aparece
const obs=new MutationObserver(recs=>{if(busy||LANG!=='ca')return;busy=true;try{for(const r of recs){if(r.type==='characterData'||r.type==='attributes')one(r.target);else for(const n of r.addedNodes)tree(n)}}finally{busy=false}});
function start(){try{document.documentElement.lang=LANG;if(LANG==='ca'){tree(document.body);document.title=tr(document.title)}obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']})}catch(e){}}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
let cb=null;
window.PAE_I18N={
  lang:()=>LANG,
  bind(MES,DIA){ES.MES=[...MES];ES.DIA=[...DIA];ARR={MES,DIA};setArrays()},
  set(l,fromSaved){const nl=l==='ca'?'ca':'es';if(nl===LANG&&fromSaved)return;LANG=nl;try{localStorage.setItem(KEY,LANG)}catch{}setArrays();document.documentElement.lang=LANG;
    busy=true;try{tree(document.body);document.title=LANG==='ca'?tr('Liga PAE'):'Liga PAE'}catch(e){}finally{busy=false}cb?.()},
  onChange(f){cb=f},
  tr,_miss:MISS
};
})();
