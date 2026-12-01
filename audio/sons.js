/* =========================================================
   SApólis · gerenciador de efeitos sonoros (Lumiri Sound Pack)
   - Arquivos originais em assets/sapolis/sounds/ (sem alteração).
   - Contexto de áudio próprio: não interrompe as Trilhas Sonoras.
   - Pedidos que chegam juntos (~70 ms) viram UM som: o de maior prioridade.
     vitória/nível > missão/equipe > XP > acerto/erro/aviso > toque.
   - Respeita Perfil › Sons (S.set.sound) e o volume dos efeitos (S.set.sfxVol).
   - Nada toca antes da primeira interação do estudante.
   ========================================================= */
(function(){
'use strict';
const DIR='assets/sapolis/sounds/';
/* g: ganho de normalização medido (RMS de cada arquivo → ~-20 dBFS); u: duração útil em s (o resto é silêncio) */
const SFX={
 ui_toque_suave:    {cat:'ui',     pri:1,g:-0.2,u:.55,cd:120},
 ui_selecao:        {cat:'ui',     pri:1,g:-0.8,u:.45,cd:120},
 /* 30/11/2026: após audição, os arquivos de acerto e erro do pacote estavam com os nomes trocados.
    O evento continua com o nome certo; "file" aponta para o MP3 que de fato soa como acerto/erro.
    O ganho (g) e a duração útil (u) acompanham o arquivo. Os originais não foram alterados. */
 resposta_correta:  {cat:'resp',   pri:2,g:-1.2,u:1.2,cd:500,file:'resposta_incorreta'},
 resposta_incorreta:{cat:'resp',   pri:2,g:-3.5,u:1.1,cd:500,file:'resposta_correta'},
 notificacao:       {cat:'aviso',  pri:2,g:-0.9,u:1.2,cd:1500},
 xp_ganho:          {cat:'xp',     pri:3,g:-0.7,u:1.2,cd:600},
 missao_concluida:  {cat:'festa',  pri:4,g: 4.3,u:2.2,cd:2000},
 conquista_equipe:  {cat:'festa',  pri:4,g:-1.9,u:2.3,cd:2000},
 vitoria_final:     {cat:'festa',  pri:5,g: 7.6,u:2.7,cd:2000},
 /* 30/11/2026: som de fim de atividade escolhido pela equipe (gamef.mpeg, um MP3, copiado sem alteração).
    RMS medido −17,5 dBFS → −2,5 dB; duração útil 2,28 s. Toca ao concluir minijogos e o Monte a Fórmula (FX.done). */
 fim_atividade:     {cat:'festa',  pri:5,g:-2.5,u:2.3,cd:2000},
 /* 30/11/2026: sons escolhidos pela equipe para qualquer resposta certa/errada (acertoq.mpeg e erroq.mpeg, MP3 copiados sem alteração).
    RMS medido: acerto −21,2 dBFS → +1,2 dB (0,98 s úteis); erro −16,5 dBFS → −3,5 dB (1,12 s úteis).
    Intervalo mínimo curto (250 ms) para não “comer” respostas seguidas em jogos rápidos. */
 acerto_quiz:       {cat:'resp',   pri:2,g: 1.2,u:1.0,cd:250},
 erro_quiz:         {cat:'resp',   pri:2,g:-3.5,u:1.1,cd:250},
 nivel_alcancado:   {cat:'festa',  pri:5,g:-4.3,u:1.6,cd:2000}
};
/* volume por categoria: toques bem discretos, celebrações presentes sem estourar */
const CAT={ui:.32,resp:.72,aviso:.6,xp:.8,festa:.85};
const set=()=>S.set||(S.set={sound:true,reduce:false,haptic:true});
const vol=()=>{const v=set().sfxVol;return typeof v=='number'?Math.min(1,Math.max(0,v)):.8};

let ctx=null,master=null,ready=false;const BUF={},LOAD={};
let pend=[],flushT=null,cur=null,busyUntil=0,busyPri=0;const last={};
const log=[];let total=0;// últimos sons pedidos (diagnóstico): cada item tem um número sequencial i
const rec=o=>{o.i=++total;log.push(o);if(log.length>40)log.shift()};

function init(){if(ctx)return;try{ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination)}catch(e){ctx=null;return}
 ready=true;preload([...KEEP])}
function preload(names){names.forEach(n=>{if(BUF[n]||LOAD[n]||!ctx)return;LOAD[n]=fetch(DIR+((SFX[n]&&SFX[n].file)||n)+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>ctx.decodeAudioData(b,ok,no))).then(buf=>{BUF[n]=buf;return buf}).catch(()=>{delete LOAD[n]})})}
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{init();if(ctx&&ctx.state=='suspended')ctx.resume()},{passive:true}));

/* pedido de som: agrupa pedidos simultâneos e toca só o mais importante */
function req(name){const d=SFX[name];if(!d||!KEEP.has(name))return;pend.push(name);if(!flushT)flushT=setTimeout(flush,70)}
function flush(){flushT=null;const p=pend;pend=[];if(!p.length)return;
 const name=p.sort((a,b)=>SFX[b].pri-SFX[a].pri)[0],d=SFX[name],now=performance.now();
 if(!set().sound||!ready||!ctx){rec({n:name,ok:false,motivo:!set().sound?'mudo':'sem interação'});return}
 if(last[name]&&now-last[name]<d.cd){rec({n:name,ok:false,motivo:'repetição'});return}
 if(now<busyUntil&&d.pri<busyPri){rec({n:name,ok:false,motivo:'som mais importante tocando'});return}
 play(name,now)}
function play(name,now){const d=SFX[name];
 const go=buf=>{if(!buf||!set().sound)return;if(cur){try{const g=cur.g.gain;g.cancelScheduledValues(ctx.currentTime);g.setTargetAtTime(0,ctx.currentTime,.03);cur.s.stop(ctx.currentTime+.12)}catch(e){}}
  const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;g.gain.value=Math.pow(10,d.g/20)*CAT[d.cat]*vol();s.connect(g);g.connect(master);s.start();
  cur={s,g,name};s.onended=()=>{if(cur&&cur.s===s)cur=null}};
 last[name]=now;busyUntil=now+d.u*1000;busyPri=d.pri;rec({n:name,ok:true,t:Math.round(now)});
 if(BUF[name])go(BUF[name]);else{preload([name]);(LOAD[name]||Promise.resolve(null)).then(go)}}

/* ---------- integração com o sistema existente (FX) ----------
   30/11/2026, decisão da equipe: do pacote fica SÓ o som de fim de atividade (gamef → fim_atividade).
   Toque, seleção e ligação voltam aos sons sintetizados originais do FX. Acerto e erro usam acertoq/erroq (pedido de 30/11/2026).
   XP, nível e aviso voltam a não ter som (como antes do pacote). Para reativar um som do pacote,
   inclua o nome em KEEP; os arquivos continuam em assets/sapolis/sounds/. */
const KEEP=new Set(['fim_atividade','acerto_quiz','erro_quiz']);
const silent=fn=>{const s=set().sound;set().sound=false;try{return fn()}finally{set().sound=s}};// mantém vibração e efeitos visuais
const O={play:FX.play,done:FX.done,res:FX.res};
let ALIAS=null;// som alternativo para um FX.done específico; só vale se estiver em KEEP
const doneSound=()=>ALIAS&&KEEP.has(ALIAS)?ALIAS:'fim_atividade';
FX.play=(n,v)=>{if(n=='done'){silent(()=>O.play(n,v));req(doneSound())}
 else if(n=='ok'||n=='bad'){silent(()=>O.play(n,v));req(n=='ok'?'acerto_quiz':'erro_quiz')}
 else O.play(n,v)};
/* qualquer resposta certa/errada (quizzes, jogos, lições, diagnóstico, Lab): mantém vibração e animação, troca só o som */
FX.res=(right,el)=>{silent(()=>O.res(right,el));req(right?'acerto_quiz':'erro_quiz')};
FX.done=el=>{silent(()=>O.done(el));req(doneSound())};

/* ---------- XP na ilha dinâmica: valor real, contagem, som certo (nível substitui XP) ---------- */
let lastLvl=(typeof lvl=='function')?lvl():0;
const _reward=reward;
reward=function(n,t){const L=lvl(),up=L>lastLvl;lastLvl=L;_reward(n,up?`Level ${L} alcançado · ${t}`:t);
 const el=document.getElementById('x-n');if(!el)return;const calm=(()=>{try{return FX.calm()}catch(e){return false}})();
 if(calm){el.textContent=n;return}
 const t0=performance.now(),D=620;el.textContent='0';
 const tick=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e);if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};

/* ---------- avisos: som só para avisos novos durante o uso (não no carregamento, não em "Level up", que já tem som) ---------- */
const _notify=notify;
notify=function(m){_notify(m)};// sem som de aviso (decisão de 30/11/2026)

/* ---------- Perfil: volume dos efeitos ---------- */
document.addEventListener('input',e=>{const r=e.target.closest&&e.target.closest('[data-sfxvol]');if(!r)return;set().sfxVol=+r.value/100;save();const o=document.getElementById('sfxvol-o');if(o)o.textContent=r.value+'%'});
document.addEventListener('change',e=>{const r=e.target.closest&&e.target.closest('[data-sfxvol]');if(!r)return;init();if(ctx&&ctx.state=='suspended')ctx.resume();FX.tap()});

window.SapSound={req,SFX,CAT,log,vol,total:()=>total,
 /* executa fn trocando o som de celebração (ex.: SapSound.como('missao_concluida',()=>FX.done(el))) */
 como(name,fn){const a=ALIAS;ALIAS=name;try{return fn()}finally{ALIAS=a}},
 _estado:()=>({ready,ctx:ctx&&ctx.state,carregados:Object.keys(BUF)})};
})();
