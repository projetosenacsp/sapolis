/* =========================================================
   SApólis · Comunidade Vision · camada de dados (03/12/2026)
   Demonstração local: nada sai deste navegador.
   - Textos e interações: localStorage (chave "sapolis_cv1").
   - Fotos: IndexedDB (banco "sapolis-cv", depósito "img"), nunca no localStorage.
   - Perfis e publicações de exemplo são FICTÍCIOS e marcados como tal.
   Entidades: CommunityProfile, Post, Comment, Follow, Like, Bookmark,
   EducationalPlace (vem do catálogo PL do Vision), LearningReference, Notification.
   Sem interface aqui: a UI fica em ui/cvision.js.
   ========================================================= */
(function(){
'use strict';
const KEY='sapolis_cv1',ME='me';
const MIN=60e3,H=60*MIN,DAY=24*H;

/* ---------- CommunityProfile: perfis fictícios de demonstração ---------- */
const PROFILES=[
 {id:'p1',name:'Lia',handle:'lia.demo',bio:'Gosta de física e de estações de trem.',color:'#7C3AED',demo:true},
 {id:'p2',name:'Téo',handle:'teo.demo',bio:'Anota tudo o que aprende em museus.',color:'#0E7490',demo:true},
 {id:'p3',name:'Nina',handle:'nina.demo',bio:'Leitora de clássicos para a redação.',color:'#BE185D',demo:true},
 {id:'p4',name:'Caio',handle:'caio.demo',bio:'Investiga a cidade com mapas e gráficos.',color:'#B45309',demo:true}];

/* ---------- LearningReference: leituras citadas (só título, autor e tema; nenhum arquivo do livro) ---------- */
const READS={
 cortico:{t:'O Cortiço',a:'Aluísio Azevedo',y:1890,theme:'Urbanização e desigualdade social'},
 casmurro:{t:'Dom Casmurro',a:'Machado de Assis',y:1899,theme:'Narrador e ponto de vista'}};

/* ---------- Post de demonstração (relatos escritos pela equipe, atribuídos a perfis fictícios) ----------
   A informação verificada de cada lugar vem do catálogo do Vision (PL), não destes textos. */
const DEMO_POSTS=[
 {id:'d1',type:'lugar',author:'p1',age:2*H,place:'luz',subj:'fis',text:'Fiquei olhando a estrutura de ferro da estação e pensei em dilatação térmica: em dia quente, as peças de metal aumentam um pouco. Quero revisar esse conteúdo.'},
 {id:'d2',type:'aprendizado',author:'p2',age:5*H,place:'lingua',subj:'por',title:'Variação linguística',text:'Na visita, percebi que o jeito de falar muda de região para região, e isso não é "erro". Isso me lembrou das questões do ENEM sobre variação linguística.'},
 {id:'d3',type:'leitura',author:'p3',age:9*H,read:'cortico',subj:'red',text:'O livro mostra como a moradia apertada e o lucro do dono do cortiço se ligam. Vou usar como repertório sobre desigualdade urbana na redação.'},
 {id:'d4',type:'lugar',author:'p4',age:26*H,place:'tiete',subj:'geo',text:'Uma pergunta que ficou: como a retificação do rio mudou as enchentes na cidade? Vou procurar dados para montar um gráfico.'},
 {id:'d5',type:'lugar',author:'p2',age:2*DAY,place:'butantan',subj:'bio',text:'Hoje eu descobri que produzir soro depende de pesquisa de muitos anos. Biologia ficou bem mais concreta para mim.'},
 {id:'d6',type:'leitura',author:'p1',age:3*DAY,read:'casmurro',subj:'por',text:'O que mais me surpreendeu foi perceber que o narrador conta a história do jeito dele. Dá para discutir ponto de vista em interpretação de texto.'},
 {id:'d7',type:'aprendizado',author:'p4',age:4*DAY,place:'copan',subj:'mat',title:'Geometria na fachada',text:'Tentei estimar a altura do prédio contando andares. Ficou a dúvida de como a escala funciona nas plantas de arquitetura.'}];

/* Like entre perfis fictícios: a contagem é sempre de entidades Like reais (estas + a sua). */
const DEMO_LIKES=[['d1','p2'],['d1','p3'],['d2','p1'],['d3','p1'],['d3','p4'],['d4','p2'],['d5','p3'],['d6','p3'],['d7','p1']];
const DEMO_CMTS=[
 {id:'dc1',post:'d1',by:'p4',age:90*MIN,text:'Boa! Também lembrei das juntas de dilatação nos trilhos.'},
 {id:'dc2',post:'d3',by:'p2',age:7*H,text:'Ótimo repertório. Dá para ligar com o crescimento das cidades no século XIX.'},
 {id:'dc3',post:'d4',by:'p1',age:20*H,text:'Se achar uma fonte com os dados, compartilha?'}];

const fresh=()=>({v:1,seed:Date.now(),posts:[],likes:[],cmts:[],marks:[],follows:[],blocked:[],hidden:[],reports:[],notifs:[],ach:{},seen:{places:[],lessons:[]}});
let D;
function load(){try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){D=null}
 if(!D||D.v!==1)D=fresh();const f=fresh();for(const k in f)if(D[k]===undefined)D[k]=f[k];return D}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));return true}catch(e){return false}}
load();

/* ---------- perfis ---------- */
const meProfile=()=>{let n='';try{n=(typeof nick==='function'&&nick())||''}catch(e){}return {id:ME,name:n||'Você',handle:'voce',bio:'Seu perfil fica só neste navegador.',color:'#6D28D9',demo:false,me:true}};
const profile=id=>id===ME?meProfile():PROFILES.find(p=>p.id===id)||null;

/* ---------- posts ---------- */
const hydrate=p=>p.demo===false?p:Object.assign({},p,{demo:true,ts:D.seed-p.age});
const allPosts=()=>[...D.posts,...DEMO_POSTS.map(hydrate)];
const visible=p=>!D.hidden.includes(p.id)&&!D.blocked.includes(p.author);
function post(id){return allPosts().find(p=>p.id===id)||null}

/* filtros: para (para você) | desc (descobertas) | lug (lugares) | leit (leituras) | seg (seguindo) */
function posts(o){o=o||{};let L=allPosts().filter(visible);
 if(o.filter==='desc')L=L.filter(p=>p.type==='aprendizado');
 else if(o.filter==='lug')L=L.filter(p=>p.type==='lugar');
 else if(o.filter==='leit')L=L.filter(p=>p.type==='leitura');
 else if(o.filter==='seg')L=L.filter(p=>D.follows.includes(p.author));
 if(o.author)L=L.filter(p=>p.author===o.author);
 if(o.place)L=L.filter(p=>p.place===o.place);
 if(o.ids)L=L.filter(p=>o.ids.includes(p.id));
 if(o.q){const n=norm(o.q);L=L.filter(p=>norm(searchText(p)).includes(n))}
 L.sort((a,b)=>b.ts-a.ts);
 if(o.filter==='para'||!o.filter){/* "Para você": mesma lista; primeiro o que você publicou nas últimas 24 h, depois quem você segue e as disciplinas das preferências */
  const subj=(typeof S!=='undefined'&&S.ob&&S.ob.subj)||[],score=p=>(p.author===ME&&Date.now()-p.ts<DAY?4:0)+(D.follows.includes(p.author)?2:0)+(subj.includes(p.subj)?1:0);
  L.sort((a,b)=>score(b)-score(a)||b.ts-a.ts)}
 return L}
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function searchText(p){const pl=p.place&&typeof PM!=='undefined'&&PM[p.place],r=p.subj&&typeof RM!=='undefined'&&RM[p.subj],a=profile(p.author),rd=ref(p);
 return [p.title,p.text,pl&&pl.n,pl&&pl.k,r&&r.n,a&&a.name,a&&a.handle,rd&&rd.t,rd&&rd.a,rd&&rd.theme].filter(Boolean).join(' ')}
const ref=p=>p.read?READS[p.read]:p.book||null;

/* ---------- Like ---------- */
const likeCount=id=>DEMO_LIKES.filter(l=>l[0]===id&&!D.blocked.includes(l[1])).length+(D.likes.includes(id)?1:0);
const liked=id=>D.likes.includes(id);
function toggleLike(id){const i=D.likes.indexOf(id);if(i>=0)D.likes.splice(i,1);else D.likes.push(id);save();return i<0}

/* ---------- Comment ---------- */
function comments(id){return [...DEMO_CMTS.filter(c=>c.post===id&&!D.blocked.includes(c.by)).map(c=>Object.assign({},c,{ts:D.seed-c.age,demo:true})),
 ...D.cmts.filter(c=>c.post===id).map(c=>Object.assign({by:ME},c))].sort((a,b)=>a.ts-b.ts)}
function addComment(id,text){const t=String(text||'').trim().slice(0,300);if(!t)return null;const c={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),post:id,text:t,ts:Date.now()};D.cmts.push(c);save();return c}
function delComment(cid){const n=D.cmts.length;D.cmts=D.cmts.filter(c=>c.id!==cid);save();return D.cmts.length<n}

/* ---------- Bookmark ---------- */
const marked=id=>D.marks.includes(id);
function toggleMark(id){const i=D.marks.indexOf(id);if(i>=0)D.marks.splice(i,1);else D.marks.unshift(id);save();return i<0}
const saved=()=>D.marks.map(post).filter(p=>p&&visible(p));

/* ---------- Follow ---------- */
const following=id=>D.follows.includes(id);
function toggleFollow(id){if(id===ME||!profile(id))return false;const i=D.follows.indexOf(id);if(i>=0)D.follows.splice(i,1);else D.follows.push(id);save();return i<0}

/* ---------- segurança: denunciar, bloquear, ocultar ---------- */
function report(id,reason){D.reports.push({post:id,reason:String(reason||'').slice(0,60),ts:Date.now()});if(!D.hidden.includes(id))D.hidden.push(id);save()}
function block(pid){if(pid===ME)return;if(!D.blocked.includes(pid))D.blocked.push(pid);D.follows=D.follows.filter(f=>f!==pid);save()}
function unblock(pid){D.blocked=D.blocked.filter(b=>b!==pid);save()}

/* ---------- Notification: só eventos locais reais ---------- */
function notif(t,go){D.notifs.unshift({id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),t,ts:Date.now(),seen:false,go:go||null});D.notifs=D.notifs.slice(0,30);save()}
const unseen=()=>D.notifs.filter(n=>!n.seen).length;
function seeAll(){D.notifs.forEach(n=>n.seen=true);save()}

/* ---------- imagens no IndexedDB ---------- */
let dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise((res,rej)=>{if(!('indexedDB' in window))return rej(new Error('sem IndexedDB'));
 const r=indexedDB.open('sapolis-cv',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 dbp.catch(()=>{dbp=null});return dbp}
function tx(mode,fn){return db().then(d=>new Promise((res,rej)=>{const t=d.transaction('img',mode),st=t.objectStore('img'),r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}))}
const img={put:(k,b)=>tx('readwrite',s=>s.put(b,k)),get:k=>tx('readonly',s=>s.get(k)),del:k=>tx('readwrite',s=>s.delete(k)),clear:()=>tx('readwrite',s=>s.clear())};

/* ---------- criar e apagar a própria publicação ---------- */
async function create(p,blob){const id='u'+Date.now().toString(36);let key=null,imgErr=false;
 if(blob){key='img_'+id;try{await img.put(key,blob)}catch(e){key=null;imgErr=true}}
 const P={id,type:p.type,author:ME,ts:Date.now(),place:p.place||null,subj:p.subj||null,title:p.title||'',text:String(p.text||'').slice(0,600),
  book:p.type==='leitura'?{t:String(p.book&&p.book.t||'').slice(0,90),a:String(p.book&&p.book.a||'').slice(0,70),theme:p.book&&p.book.theme||''}:null,
  img:key,local:true,demo:false};
 D.posts.unshift(P);if(!save()){D.posts.shift();if(key)img.del(key).catch(()=>{});throw new Error('Sem espaço no navegador')}
 return {post:P,imgErr}}
async function remove(id){const P=D.posts.find(p=>p.id===id);if(!P)return false;D.posts=D.posts.filter(p=>p.id!==id);
 D.cmts=D.cmts.filter(c=>c.post!==id);D.likes=D.likes.filter(l=>l!==id);D.marks=D.marks.filter(m=>m!==id);save();
 if(P.img)try{await img.del(P.img)}catch(e){}return true}

/* ---------- progresso pedagógico (para as conquistas) ---------- */
function seen(kind,id){const L=D.seen[kind];if(!L.includes(id)){L.push(id);save()}return L.length}

/* ---------- LGPD: apagar tudo o que a Comunidade Vision guardou neste navegador ---------- */
async function clearAll(){try{await img.clear()}catch(e){}D=fresh();save();return true}

window.CVData={ME,PROFILES,READS,KEY,load,save,get state(){return D},profile,post,posts,ref,searchText,norm,
 likeCount,liked,toggleLike,comments,addComment,delComment,marked,toggleMark,saved,following,toggleFollow,
 report,block,unblock,notif,unseen,seeAll,img,create,remove,seen,clearAll};
})();
