{
// ---------- guion (texto final) ----------
// S = avanzar a diapositiva, T = texto (// y /// son pausas), C = clic
const D=[
['S',1,'La pregunta',true],
['T','Por un momento, imagínense que salen a correr a la montaña. //'],
['T','Se preparan y empiezan a sumar kilómetros. //'],
['T','En medio del recorrido pasa algo que no esperaban: // por ejemplo se quedan sin aire.'],
['T','Paran. // Y después de unos minutos, lo resuelven. ///'],
['T','Entonces, ¿dónde quedó ese aprendizaje? // ¿En el reloj? // El reloj guardó la distancia. // Pero no lo que aprendieron. //'],
['T','Esto les pasa mucho a los corredores que usan la indumentaria de Araikani.'],
['S',2,'¿Qué se comparte hoy?'],
['T','Esos aprendizajes ya tienen lugar donde compartirse. Pero falta algo.'],
['T','Por ejemplo, podemos ver un club de Strava llamado Araikani Running donde se plantean retos y premios. Pero ese club no se usa para compartir lo que aprenden.'],
['T','Y en sus otros canales de comunicación, el club ni se menciona.'],
['T','En Instagram encontramos 42.000 seguidores, pero de todas sus publicaciones un solo sorteo concentró el 58 % de las interacciones.'],
['S',3,'Tienen el espacio'],
['T','Entonces, los corredores tienen el espacio, pero les falta el motivo. // Y ese motivo es el compartir aprendizajes.'],
['S',4,'Propuesta'],
['T','Para responder a ese desafío proponemos <em>«Pasá la huella»</em>, donde lo aprendido puede abrirle camino a alguien más.'],
['S',5,'Tres corredores'],
['T','Imaginemos a tres corredores. [C:dorsal 014]'],
['S',6,'Lucía'],
['T','Lucía comienza un entrenamiento demasiado rápido, se queda sin aire y otro corredor le aconseja: <em>«Aflojá en la primera subida».</em>'],
['T','Después, comparte su actividad y aprendizaje en el club de Strava de Araikani.'],
['T','Ese aprendizaje es lo que en nuestra campaña llamamos una huella.'],
['T','Araikani transforma esa experiencia en un Reel de Instagram y publica la historia en su web como la huella 014.'],
['T','Recuerden ese número.'],
['S',7,'Martín descubre'],
['T','Martín descubre el Reel, entra en la web y decide aplicar ese consejo.'],
['S',8,'Martín continúa'],
['T','Termina su siguiente entrenamiento con más energía y comparte su experiencia para continuar la huella.'],
['S',9,'Activación'],
['T','Hasta acá, todo ocurre en pantallas. /// En la sexta semana llega el momento más importante: la activación.'],
['T','La proponemos en 4 Refugios 2027, con el Taller Pasá la huella.'],
['S',10,'Sofía en el taller'],
['T','Ahí aparece Sofía.'],
['T','En el taller, comparte un aprendizaje y recibe una tarjeta con la huella de otro corredor.'],
['T','¿Qué huella le toca? ///'],
['T','[C:dorsal] La catorce.'],
['T','[C:cadena] Escanea el QR, descubre las experiencias anteriores…'],
['S',11,'Después'],
['T','…y, en su próximo entrenamiento, aporta la suya.'],
['S',12,'Mapa'],
['T','Así, cada plataforma aporta una parte diferente de la historia, cada corredor la amplía y Araikani hace posible esa conexión.'],
['T','Un aprendizaje individual se convierte en conocimiento colectivo.'],
['S',13,'Objetivos'],
['T','Con cinco semanas de pauta en Bariloche buscamos [C:5.000] 5.000 cuentas, [C:50] 50 intercambios en el taller, [C:1/3] que un tercio continúe una huella [C:+20] y sumar 20 puntos de asociación, comparando antes y después.'],
['S',14,'Medir para ajustar'],
['T','Cada semana medimos alcance, aportes, intercambios y continuaciones. [C:fila 1] Si no hay participación, simplificamos el formulario. [C:fila 2] Si llueve, espacio cubierto; [C:fila 3] si falla la señal, tarjetas físicas.'],
['S',15,'Cierre'],
['T','[C:frase 1] El reloj guarda el recorrido. [C:frase 2] Pero con <em>«Pasá la huella»</em>, toda su comunidad puede continuarlo.']
];
const TOTAL=180, PAUSE2=.6, PAUSE3=1.2;
const $=id=>document.getElementById(id);
const sc=$('scroller'), box=$('script');

// ---------- render: one anchor per word chunk, with its time weight ----------
let html='<div class="pad"></div><p id="help">Tocá EMPEZAR: cuenta 3 segundos y arranca el tiempo. El texto sube solo; leé en la línea naranja. Cuando un bloque naranja llegue a la línea, avanzá la diapositiva. Los óvalos ● CLIC son clics dentro de la misma diapositiva. Tocá el texto para pausar.</p>';
const units=[]; // {id, w, kind}
let k=0;
for(const it of D){
  if(it[0]==='S'){
    const id='u'+(k++);
    units.push({id,w:.4,kind:'S',n:it[1],name:it[2]});
    html+=`<div class="slide ${it[3]?'first':''}" id="${id}"><span class="n bc">${it[1]}</span><span><span class="lbl">${it[3]?'AL EMPEZAR, EN PANTALLA':'AVANZÁ A LA DIAPOSITIVA'}</span><br><span class="nm bc">${it[2]}</span></span></div>`;
  }else{
    const id='u'+(k++);
    const plain=it[1].replace(/<[^>]+>/g,'').replace(/\[C:[^\]]*\]/g,'');
    const words=plain.replace(/\/+/g,'').split(/\s+/).filter(Boolean).length;
    const p2=(plain.match(/(^|[^/])\/\/(?!\/)/g)||[]).length, p3=(plain.match(/\/\/\//g)||[]).length;
    const clics=(it[1].match(/\[C:[^\]]*\]/g)||[]).map(s=>s.slice(3,-1));
    units.push({id,w:words/2.35+p2*PAUSE2+p3*PAUSE3,kind:'T',clics});
    const body=it[1].replace(/\[C:([^\]]*)\]/g,'<span class="clic">● CLIC</span>').replace(/\/\/\//g,'<span class="p">‖‖</span>').replace(/\/\//g,'<span class="p">‖</span>');
    html+=`<p class="t" id="${id}">${body}</p>`;
  }
}
html+='<div class="slide" id="fin"><span class="n bc">✓</span><span><span class="lbl">FIN</span><br><span class="nm bc">Gracias</span></span></div><div class="padEnd"></div>';
box.innerHTML=html;

// ---------- timing anchors ----------
const sumW=units.reduce((a,u)=>a+u.w,0);
let acc=0; for(const u of units){u.t0=acc/sumW*TOTAL; acc+=u.w; u.t1=acc/sumW*TOTAL;}
let A=[]; // [time, scrollTop]
function measure(){
  const lineY=sc.clientHeight*.40;
  A=units.map(u=>{const el=$(u.id);return [u.t0, el.offsetTop-lineY+4]});
  const last=$(units[units.length-1].id), fin=$('fin');
  A.push([TOTAL, last.offsetTop+last.offsetHeight-lineY]);
  A.push([TOTAL+20, fin.offsetTop-lineY+40]);
}
function posAt(t){
  if(t<=A[0][0]) return A[0][1]*Math.max(0,t)/Math.max(.001,A[0][0]) || A[0][1];
  for(let i=1;i<A.length;i++) if(t<A[i][0]){const [t0,y0]=A[i-1],[t1,y1]=A[i];return y0+(y1-y0)*(t-t0)/(t1-t0)}
  return A[A.length-1][1];
}
function timeAt(y){
  if(y<=A[0][1]) return 0;
  for(let i=1;i<A.length;i++) if(y<A[i][1]){const [t0,y0]=A[i-1],[t1,y1]=A[i];return t0+(t1-t0)*(y-y0)/(y1-y0)}
  return A[A.length-1][0];
}

// ---------- state ----------
let t=0, running=false, last=0, speed=1, raf=0, counting=false, lock=null;
const fmt=s=>{const neg=s<0;s=Math.abs(Math.round(s));return (neg?'+':'')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function paint(){
  const left=TOTAL-t, c=$('clock');
  c.textContent= left>=0?fmt(left):fmt(left);
  c.className='bc'+(left<0?' over':left<=30?' warn':'');
  $('prog').style.width=Math.min(100,t/TOTAL*100)+'%';
  // current slide + next action
  let cur=units[0], nxt=null;
  const te=t+.4;
  for(const u of units){ if(u.kind==='S' && u.t0<=te) cur=u; }
  let i=units.findIndex(u=>u.t0>te);
  for(let j=Math.max(i,0);j<units.length && i>=0;j++){
    const u=units[j]; if(u.kind==='S'){nxt=`avanzá a la <b>${u.n}</b> en ${Math.max(0,Math.ceil(u.t0-t))} s`;break}
  }
  // pending clic inside current block?
  const curT=units.find(u=>u.kind==='T'&&u.t0<=te&&u.t1>te);
  if(curT&&curT.clics.length) nxt=`<b>● ${curT.clics.length} clic${curT.clics.length>1?'s':''}</b> en este bloque`+(nxt?' · luego '+nxt:'');
  $('slideNow').textContent=cur.n+' · '+cur.name;
  $('next').innerHTML='Próximo: '+(nxt||'<b>cierre</b>');
  for(const u of units){ $(u.id).classList.toggle('done', u.t1<t-1.5); }
}
function loop(now){
  if(!running) return;
  const dt=(now-last)/1000; last=now; t+=dt*speed;
  sc.scrollTop=posAt(t); paint();
  raf=requestAnimationFrame(loop);
}
async function wake(){ try{ if('wakeLock' in navigator) lock=await navigator.wakeLock.request('screen') }catch(e){} }
function start(){
  if(running||counting) return;
  if(t===0){
    counting=true; const ov=$('count'); ov.style.display='flex'; let n=3; $('cnum').textContent=n;
    const iv=setInterval(()=>{n--; if(n>0){$('cnum').textContent=n}else{clearInterval(iv); ov.style.display='none'; counting=false; run()}},1000);
    wake();
  }else run();
}
function run(){ running=true; last=performance.now(); $('go').textContent='PAUSA'; raf=requestAnimationFrame(loop) }
function pause(){ running=false; cancelAnimationFrame(raf); $('go').textContent= t>0?'SEGUIR':'EMPEZAR' }
function reset(){ pause(); t=0; sc.scrollTop=posAt(0); $('go').textContent='EMPEZAR'; paint() }

$('go').addEventListener('click',()=>running?pause():start());
$('reset').addEventListener('click',reset);
sc.addEventListener('click',e=>{ if(e.target.closest('button'))return; running?pause():(t>0&&start()) });
sc.addEventListener('scroll',()=>{ if(!running&&!counting&&A.length){ t=Math.max(0,timeAt(sc.scrollTop)); paint() } },{passive:true});
const setSpeed=v=>{speed=Math.min(1.4,Math.max(.7,Math.round(v*100)/100)); $('speed').textContent=speed.toFixed(2).replace('.',',')+'×'};
$('slower').addEventListener('click',()=>setSpeed(speed-.05));
$('faster').addEventListener('click',()=>setSpeed(speed+.05));
let fs=30; try{fs=+localStorage.getItem('tp_fs')||30}catch(e){}
const setFs=v=>{fs=Math.min(48,Math.max(20,v)); document.documentElement.style.setProperty('--fs',fs+'px'); try{localStorage.setItem('tp_fs',fs)}catch(e){} measure(); sc.scrollTop=posAt(t)};
$('aMinus').addEventListener('click',()=>setFs(fs-2));
$('aPlus').addEventListener('click',()=>setFs(fs+2));
document.addEventListener('keydown',e=>{ if(e.code==='Space'){e.preventDefault(); running?pause():start()} });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&running) wake() });
const ro=new ResizeObserver(()=>{measure(); sc.scrollTop=posAt(t)}); ro.observe(sc);
// header/footer space
const fit=()=>{ $('script').style.paddingTop=document.querySelector('header').offsetHeight+'px'; $('script').style.paddingBottom=document.querySelector('footer').offsetHeight+'px'; measure(); sc.scrollTop=posAt(t) };
document.fonts&&document.fonts.ready.then(fit);
setFs(fs); fit(); paint();
}
