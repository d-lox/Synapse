'use strict';
/* Synapse core: storage, progress, navigation, onboarding, home, chapters, hub */

const $ = id => document.getElementById(id);
const KEY = 'synapse.save';
const SCHEMA = 6;
let BUILD = '1.0.0';
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const ACCENTS = ['teal','blue','purple','green','coral','yellow','pink'];
const ACCENT_HEX = {teal:'#63EEDB',blue:'#7DA7FF',purple:'#C39BFF',green:'#7CF3A6',coral:'#FF9A7A',yellow:'#FFD66B',pink:'#FF8FC7'};

const I = {
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/></svg>',
play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M7 11v2M6 12h2M15 11h.01M18 13h.01"/></svg>',
sparkle:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z"/><path d="M19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14Z"/></svg>',
sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h7M15 7h5"/><circle cx="13" cy="7" r="2"/><path d="M4 12h2M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 17h12"/><circle cx="18" cy="17" r="2"/></svg>',
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.8 6 6.2.6-4.7 4.2 1.4 6.2L12 16.8 6.3 20l1.4-6.2L3 9.6 9.2 9z"/></svg>',
starFill:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.8 6 6.2.6-4.7 4.2 1.4 6.2L12 16.8 6.3 20l1.4-6.2L3 9.6 9.2 9z"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4V4z"/><path d="M4 16a4 4 0 0 1 4-4h10"/></svg>',
topics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 14l9 5 9-5"/><path d="M3 10l9 5 9-5"/></svg>',
cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="13" height="14" rx="2"/><path d="M7 7V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-3"/></svg>',
formula:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20c-2 0-3-1-3-3V8a3 3 0 0 1 3-3h1"/><path d="M6 12h9"/></svg>',
test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/></svg>',
lab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a3 3 0 0 0 3 5h8a3 3 0 0 0 3-5l-5-9V3"/></svg>',
bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 1 4 10.5c-1 1-1.5 2-1.5 3.5h-5c0-1.5-.5-2.5-1.5-3.5A6 6 0 0 1 12 3z"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 7-2.7 7-6.5 0-3.5-2.5-5.5-3.5-8.5-.4-1.2-1.5-2-2.5-2 0 3-1 4.5-2.5 6C9 12.5 8 11 8 9c-1.3 1.6-3 3.6-3 6.5C5 19.3 8 22 12 22z"/></svg>',
chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>',
refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.5-5.8L20 9"/><path d="M20 4v5h-5"/></svg>',
info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>',
trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/></svg>',
download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></svg>',
upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M4 4h16"/></svg>',
target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5"/><path d="M21 3l-6.8 18-3.7-7.5L3 9.8 21 3Z"/></svg>',
rotate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
};

const SUBJ_ICON = {
physics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
chemistry:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a3 3 0 0 0 3 5h8a3 3 0 0 0 3-5l-5-9V3"/></svg>',
biology:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c6-2 10-6 16-16"/><path d="M4 20c0-6 2-10 8-12"/><path d="M12 8c6 0 8 2 8 8"/></svg>',
maths:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8l4-4 4 4M4 8v12M12 4h8M20 4v16h-8"/></svg>'
};
const SUBJ_TINT = {physics:'125,167,255',chemistry:'255,170,96',biology:'94,226,160',maths:'195,155,255'};

let INDEX=null, CACHE={}, S=null;
let V='home', stack=[{v:'home'}];
let cur={sub:'physics',cls:'12',ch:null,topic:null,mode:''};
let quiz=null, tick=null, flash=null, to={count:10,limit:0,pyq:false};
let modeReq=0;
let sheetOpen=false, menuOpen=false, lastBack=0, pending=null;
let ob={step:1,name:'',goal:'',cls:'12',stream:'pcb',exam:''};
let builder={list:[],sel:null,count:10,limit:0};

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function clone(o){return JSON.parse(JSON.stringify(o));}
function today(){const d=new Date();return fmtDate(d);}
function fmtDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function pretty(s){if(!s)return 'Not set';const p=String(s).split('-');if(p.length!==3)return s;return parseInt(p[2],10)+' '+MONTHS[parseInt(p[1],10)-1]+' '+p[0];}
function plusMonths(n){const d=new Date();d.setMonth(d.getMonth()+n);return fmtDate(d);}
function greet(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening';}
function mmss(s){s=Math.max(0,s|0);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}

function blank(){return {
 schema:SCHEMA, done:false,
 profile:{name:'',goal:'',cls:'12',stream:'pcb',exam:''},
 prefs:{theme:'dark',accent:'teal',glass:'on',glassOp:65,font:16,motion:'on',haptics:'on',sound:'on'},
 daily:{type:'chapters',target:3},
 today:{date:'',chapters:0,questions:0,cards:0,minutes:0,opened:[]},
 history:[],
 streak:{last:'',count:0,best:0},
 progress:{chapters:{},answers:{},bookmarks:{}},
 tests:[], revisit:[], meta:{}, mentor:[], ai:{enabled:false,downloaded:false,installed:false,model:'Qwen 3.5 2B (Q4_K_M)'}, last:{sub:'physics',cls:'12',chapter:''}
};}
function fixCP(p){
 const b={opened:'',visits:0,summary:0,formula:0,topics:{},cards:{},topicTotal:0,cardTotal:0,test:{attempts:0,best:0,last:0,correct:0,total:0}};
 if(!p||typeof p!=='object')return b;
 return Object.assign(b,p,{topics:Object.assign({},p.topics||{}),cards:Object.assign({},p.cards||{}),test:Object.assign(b.test,p.test||{})});
}
function migrate(o){
 const n=blank();
 if(!o||typeof o!=='object')return n;
 n.done=!!o.done;
 if(o.profile)n.profile=Object.assign(n.profile,o.profile);
 if(o.prefs){
  const p=o.prefs;
  n.prefs.theme=p.theme||p.bright||n.prefs.theme;
  ['accent','glass','motion','haptics','sound'].forEach(k=>{if(p[k]!=null)n.prefs[k]=p[k];});
  if(p.glassOp!=null)n.prefs.glassOp=Math.max(0,Math.min(100,+p.glassOp||0));
  if(p.font)n.prefs.font=Math.max(14,Math.min(20,+p.font||16));
 }
 if(!['dark','light'].includes(n.prefs.theme))n.prefs.theme='dark';
 if(!ACCENTS.includes(n.prefs.accent))n.prefs.accent='teal';
 if((o.schema||0)<5&&n.prefs.glassOp<=12)n.prefs.glassOp=40;
 if((o.schema||0)<6&&o.prefs){
  const oldGlass=o.prefs.glassOp!=null?+o.prefs.glassOp:40;
  n.prefs.glassOp=Math.max(0,Math.min(100,100-oldGlass));
 }
 if(o.daily)n.daily=Object.assign(n.daily,o.daily);
 if(o.today)n.today=Object.assign(n.today,o.today);
 if(o.streak)n.streak=Object.assign(n.streak,o.streak);
 if(o.progress){
  n.progress.answers=Object.assign({},o.progress.answers||{});
  n.progress.bookmarks=Object.assign({},o.progress.bookmarks||{});
  const ch=o.progress.chapters||{};
  Object.keys(ch).forEach(k=>{n.progress.chapters[k]=fixCP(ch[k]);});
 }
 n.tests=Array.isArray(o.tests)?o.tests.slice(0,40):[];
 n.revisit=Array.isArray(o.revisit)?o.revisit:[];
 n.history=Array.isArray(o.history)?o.history.slice(-30):[];
 n.meta=Object.assign({},o.meta||{});
 n.mentor=Array.isArray(o.mentor)?o.mentor.slice(-40):[];
 n.ai=Object.assign({enabled:false,downloaded:false,installed:false,model:'Qwen 3.5 2B (Q4_K_M)'}, (o.ai&&typeof o.ai==='object')?o.ai:{});
 n.last=Object.assign(n.last,o.last||{});
 n.schema=SCHEMA;
 return n;
}
function load(){try{const raw=localStorage.getItem(KEY);return raw?migrate(JSON.parse(raw)):blank();}catch(e){return blank();}}
S=load();
function store(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

function paint(){
 const h=document.documentElement;
 h.setAttribute('data-theme',S.prefs.theme);
 h.setAttribute('data-accent',S.prefs.accent);
 h.setAttribute('data-glass',S.prefs.glass);
 h.setAttribute('data-motion',S.prefs.motion);
 h.style.setProperty('--font',S.prefs.font+'px');
 const t=Math.max(0,Math.min(100,+S.prefs.glassOp||0));
 const strength=(100-t)/100; // 0 = clear, 1 = frosted
 h.style.setProperty('--glass-alpha',(strength*.72).toFixed(3));
 h.style.setProperty('--glass-blur',(4+strength*28).toFixed(0)+'px');
 h.style.setProperty('--glass-hi',strength.toFixed(3));
 const m=document.querySelector('meta[name="theme-color"]');
 if(m)m.setAttribute('content',S.prefs.theme==='light'?'#F7F3EA':'#070A10');
}
function bootDay(){
 const t=today();
 if(S.today.date && S.today.date!==t){
  S.history=Array.isArray(S.history)?S.history:[];
  const prev={date:S.today.date,questions:S.today.questions||0,minutes:S.today.minutes||0,chapters:S.today.chapters||0};
  if(prev.questions||prev.minutes||prev.chapters){
   S.history=S.history.filter(x=>x.date!==prev.date);
   S.history.push(prev);
   S.history=S.history.slice(-14);
  }
 }
 if(S.today.date!==t)S.today={date:t,chapters:0,questions:0,cards:0,minutes:0,opened:[]};
 if(S.streak.last!==t){
  const y=new Date();y.setDate(y.getDate()-1);
  S.streak.count=(S.streak.last===fmtDate(y)?(S.streak.count||0)+1:1);
  S.streak.last=t;
  S.streak.best=Math.max(S.streak.best||0,S.streak.count);
 }
 // ensure today in history snapshot
 S.history=Array.isArray(S.history)?S.history:[];
 store();
}
function activitySeries(days){
 days=days||7;
 const out=[];
 for(let i=days-1;i>=0;i--){
  const d=new Date();d.setDate(d.getDate()-i);
  const key=fmtDate(d);
  const h=(S.history||[]).find(x=>x.date===key);
  const isToday=key===S.today.date;
  const q=isToday?(S.today.questions||0):(h?h.questions||0:0);
  out.push({date:key,label:MONTHS[d.getMonth()]+' '+d.getDate(),short:String(d.getDate()),q:q});
 }
 return out;
}
function activityGraph(){
 const data=activitySeries(7);
 const max=Math.max(5, ...data.map(x=>x.q));
 const W=320,H=140,PX=18,PY=18,IW=W-PX*2,IH=H-PY*2;
 const pts=data.map((d,i)=>{
  const x=PX + (IW*(data.length===1?0:i/(data.length-1)));
  const y=PY + IH - (IH*(d.q/max));
  return {x,y,q:d.q,label:d.short};
 });
 let line='';
 pts.forEach((p,i)=>{ line += (i===0?('M'+p.x.toFixed(1)+' '+p.y.toFixed(1)):(' L'+p.x.toFixed(1)+' '+p.y.toFixed(1))); });
 // smooth curve
 let smooth='';
 pts.forEach((p,i)=>{
  if(i===0){ smooth='M'+p.x.toFixed(1)+' '+p.y.toFixed(1); return; }
  const prev=pts[i-1];
  const cx=((prev.x+p.x)/2).toFixed(1);
  smooth += ' C'+cx+' '+prev.y.toFixed(1)+', '+cx+' '+p.y.toFixed(1)+', '+p.x.toFixed(1)+' '+p.y.toFixed(1);
 });
 const area=smooth + ' L'+pts[pts.length-1].x.toFixed(1)+' '+(PY+IH).toFixed(1)+' L'+pts[0].x.toFixed(1)+' '+(PY+IH).toFixed(1)+' Z';
 const dots=pts.map(p=>'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="3.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"></circle>').join('');
 const labels=pts.map(p=>'<text x="'+p.x.toFixed(1)+'" y="'+(H-2)+'" text-anchor="middle" font-size="9" fill="var(--dim)">'+esc(p.label)+'</text>').join('');
 const grid=[0,.5,1].map(t=>{const y=PY+IH-(IH*t);return '<line x1="'+PX+'" y1="'+y.toFixed(1)+'" x2="'+(W-PX)+'" y2="'+y.toFixed(1)+'" stroke="var(--line)" stroke-dasharray="4 4"/>';}).join('');
 const total=data.reduce((a,b)=>a+b.q,0);
 return '<div class="card activityCard"><div class="rowBetween" style="margin-bottom:8px"><div><p class="eyebrow">Daily activity</p><b style="font-size:1rem">Questions solved</b><p class="muted small" style="margin:2px 0 0">Last 7 days · '+total+' total</p></div><span class="badge">7 days</span></div>'
 + '<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="160" aria-label="Daily activity graph">'
 + '<defs><linearGradient id="agFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>'
 + grid + '<path d="'+area+'" fill="url(#agFill)"></path><path d="'+smooth+'" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>' + dots + labels
 + '</svg></div>';
}
function daysLeft(){
 if(!S.profile.exam)return 0;
 const a=new Date(today()+'T00:00:00'),b=new Date(S.profile.exam+'T00:00:00');
 return Math.round((b-a)/86400000);
}
function mdText(n){if(n<0)return 'Target date has passed';if(n===0)return 'Exam is today';return Math.floor(n/30)+' mo '+(n%30)+' d left';}

function goalName(){const g=S.profile.goal;return g==='neet'?'NEET':g==='jee'?'JEE':g==='boards'?'Boards':g==='iat'?'IAT':'Set your goal';}
function goalLine(){
 if(S.profile.goal==='boards')return 'Boards · Class '+S.profile.cls+' · '+S.profile.stream.toUpperCase();
 if(S.profile.goal==='iat')return 'IAT · PCMB';
 return goalName()+(S.profile.goal?' · Class 12':'');
}
function subjects(){
 const g=S.profile.goal;
 if(g==='jee')return ['physics','chemistry','maths'];
 if(g==='neet')return ['physics','chemistry','biology'];
 if(g==='iat')return ['physics','chemistry','biology','maths'];
 if(g==='boards'){
  if(S.profile.stream==='pcm')return ['physics','chemistry','maths'];
  if(S.profile.stream==='pcb')return ['physics','chemistry','biology'];
  return ['physics','chemistry','biology','maths'];
 }
 return ['physics','chemistry','biology'];
}
function classList(){return S.profile.goal==='boards'?[S.profile.cls]:['11','12'];}
function getSubject(k){return ((INDEX&&INDEX.subjects)||[]).find(s=>s.key===k)||null;}
function subjectName(k){const s=getSubject(k);return s?s.name:(k.charAt(0).toUpperCase()+k.slice(1));}
function chapters(sub,cls){const s=getSubject(sub);return s&&s.classes&&s.classes[cls]?s.classes[cls]:[];}
function chapterKey(sub,cls,ch){return sub+'|'+cls+'|'+(typeof ch==='string'?ch:ch.id);}
function byKey(k){const p=String(k).split('|');return {sub:p[0],cls:p[1],id:p[2],ch:chapters(p[0],p[1]).find(c=>c.id===p[2])||null};}
function contentChapters(){
 const out=[];
 subjects().forEach(sub=>classList().forEach(cls=>chapters(sub,cls).forEach(ch=>{if(ch.path)out.push({sub,cls,ch,key:chapterKey(sub,cls,ch)});})));
 return out;
}
function ensure(k){
 let p=S.progress.chapters[k];
 if(!p){p=S.progress.chapters[k]=fixCP(null);p.opened=today();}
 else S.progress.chapters[k]=p=fixCP(p);
 return p;
}
function touch(k){const p=ensure(k);p.visits++;return p;}
function chapterPct(k){
 const p=S.progress.chapters[k];if(!p)return 0;
 const test=(p.test&&p.test.best?p.test.best:0)*0.4;
 const sum=p.summary?20:0;
 const frm=p.formula?10:0;
 const tp=p.topicTotal?Math.min(1,Object.keys(p.topics||{}).length/p.topicTotal)*10:0;
 const cd=p.cardTotal?Math.min(1,Object.keys(p.cards||{}).length/p.cardTotal)*20:0;
 return Math.round(Math.max(0,Math.min(100,test+sum+frm+tp+cd)));
}
function subjectPct(sub){
 let total=0,n=0;
 classList().forEach(cls=>chapters(sub,cls).forEach(ch=>{total+=chapterPct(chapterKey(sub,cls,ch));n++;}));
 return n?Math.round(total/n):0;
}
function overallPct(){
 const list=subjects().filter(k=>{let n=0;classList().forEach(c=>{n+=chapters(k,c).length;});return n>0;});
 if(!list.length)return 0;
 return Math.round(list.reduce((a,s)=>a+subjectPct(s),0)/list.length);
}
function openedCount(){return Object.keys(S.progress.chapters).length;}

function show(v){
 document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===v));
 document.body.classList.toggle('hideDock',v==='onboard'||v==='hub'||v==='mode');
 document.querySelectorAll('#dock button').forEach(b=>b.classList.toggle('active',b.getAttribute('data-tab')===v));
 if(typeof syncDock==='function')syncDock();
 window.scrollTo(0,0);
}
function goTab(t){
 if(menuOpen)closeMenu();
 if(sheetOpen)closeSheet();
 stack=[{v:t}];V=t;
 if(t==='home')drawHome();
 else if(t==='chapters')drawChapters();
 else if(t==='practice')drawPractice();
 else if(t==='mentor')drawMentor();
 else if(t==='settings'){if(typeof resetSettings==='function')resetSettings();drawSettings();}
 show(t);buzz();
}
function back(){
 if(sheetOpen){closeSheet();return;}
 if(menuOpen){closeMenu();return;}
 if(quiz&&!quiz.done){quitQuiz();return;}
 if(stack.length>1){
  stack.pop();
  const d=stack[stack.length-1];V=d.v;
  if(V==='home')drawHome();
  else if(V==='chapters')drawChapters();
  else if(V==='practice')drawPractice();
  else if(V==='mentor')drawMentor();
  else if(V==='settings')drawSettings();
  else if(V==='hub')drawHub();
  show(V);return;
 }
 if(V!=='home'){goTab('home');return;}
 const now=Date.now();
 if(now-lastBack<2000){exitApp();return;}
 lastBack=now;toast('Press back again to exit');
}
function exitApp(){
 try{const A=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;if(A&&A.exitApp){A.exitApp();return;}}catch(e){}
 try{if(navigator.app&&navigator.app.exitApp)navigator.app.exitApp();}catch(e){}
}

function topBar(backBtn,title,sub,right){
 return '<div class="topBar">'+
  (backBtn?'<button class="iconBtn" onclick="back()">'+I.back+'</button>':'')+
  '<div class="headTitle"><h1>'+esc(title)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'+
  (right||'')+
 '</div>';
}
function pageHead(title,sub,right){return topBar(false,title,sub,right);}
function homeHead(name,right){
 return '<div class="topBar homeHead">'+
  '<button class="brandBtn" onclick="openMenu()" aria-label="Open menu"><img src="img/logo.png" alt="" onerror="this.style.display=\'none\'"></button>'+
  '<div class="headTitle"><p class="greetLine">'+esc(greet())+'</p><h1>'+esc(name)+'</h1></div>'+
  (right||'')+
 '</div>';
}
function loadingCard(){return '<div class="card"><p class="muted">Loading...</p></div>';}
function emptyCard(h,p){return '<div class="empty"><div class="ic">'+I.info+'</div><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></div>';}

async function loadIndex(){
 try{const r=await fetch('data/chapters.json');INDEX=await r.json();}
 catch(e){INDEX={subjects:[]};toast('Chapter data missing');}
}
async function loadTopic(ch){
 if(!ch||!ch.path)return null;
 if(CACHE[ch.path])return CACHE[ch.path];
 try{const r=await fetch(ch.path);const t=await r.json();CACHE[ch.path]=t;return t;}
 catch(e){return null;}
}

/* ---------- onboarding ---------- */
function obTotal(){return ob.goal==='boards'?5:4;}
function obPos(){
 if(ob.goal==='boards')return ob.step;
 if(ob.step<=2)return ob.step;
 if(ob.step===4)return 3;
 return 4;
}
function obDots(){
 let h='<div class="dots">';
 for(let i=1;i<=obTotal();i++)h+='<i class="'+(i<=obPos()?'on':'')+'"></i>';
 return h+'</div>';
}
function drawOnboard(){
 const total=obTotal(),pos=obPos();
 let html='<div class="obStep">';
 html+='<div class="obBrand"><img src="img/logo.png" alt="Synapse" onerror="this.style.display=\'none\'"></div>';
 html+=obDots();
 if(ob.step===1){
  html+='<h1>Welcome to Synapse</h1><p class="sub">Your offline revision cockpit for NEET, JEE, Boards and IAT.</p>';
  html+='<div class="card"><p class="eyebrow">What should I call you?</p><input id="obName" value="'+esc(ob.name)+'" placeholder="Your name" maxlength="24" autocomplete="off"></div>';
  html+='<button class="primary big" onclick="obNext()">Continue</button><p class="footer">Everything stays on this phone.</p>';
 }else if(ob.step===2){
  html+='<h1>What are you preparing for?</h1><p class="sub">This decides which subjects appear.</p>';
  const opts=[['neet','NEET','Physics, Chemistry, Biology','target'],['jee','JEE','Physics, Chemistry, Maths','target'],['boards','Boards','Choose PCM, PCB or PCMB','book'],['iat','IAT','PCMB for IISER aptitude test','bulb']];
  opts.forEach(o=>{
   html+='<button class="choice" onclick="obPickGoal(\''+o[0]+'\')"><div class="choiceIcon">'+I[o[3]]+'</div><div class="grow"><b>'+o[1]+'</b><span>'+o[2]+'</span></div><div class="chev">'+I.arrow+'</div></button>';
  });
  html+='<button class="ghost" style="width:100%" onclick="obBack()">Back</button>';
 }else if(ob.step===3&&ob.goal==='boards'){
  html+='<h1>Choose your stream</h1><p class="sub">Pick the subjects you actually study.</p>';
  html+='<div class="card"><p class="eyebrow">Class</p><div class="chipRow">'+[['11','Class 11'],['12','Class 12']].map(x=>'<button class="chipBtn '+(ob.cls===x[0]?'active':'')+'" onclick="obSetClass(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
  html+='<div class="card"><p class="eyebrow">Stream</p><div class="chipRow">'+[['pcm','PCM'],['pcb','PCB'],['pcmb','PCMB']].map(x=>'<button class="chipBtn '+(ob.stream===x[0]?'active':'')+'" onclick="obSetStream(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
  html+='<button class="primary big" onclick="obNext()">Continue</button><button class="ghost" style="width:100%;margin-top:8px" onclick="obBack()">Back</button>';
 }else if(ob.step===4){
  html+='<h1>When is your exam?</h1><p class="sub">Used for the countdown on your home screen.</p>';
  html+='<div class="chipRow" style="margin-bottom:12px">'+examPresets().map(x=>'<button class="chipBtn '+(ob.exam===x[1]?'active':'')+'" onclick="obDate(\''+x[1]+'\')">'+x[0]+'</button>').join('')+'</div>';
  html+='<div class="card"><p class="eyebrow">Exact date</p><input type="date" id="obDate" value="'+(ob.exam||today())+'" onchange="obDate(this.value)"></div>';
  html+='<button class="primary big" onclick="obNext()">Continue</button><button class="ghost" style="width:100%;margin-top:8px" onclick="obBack()">Back</button>';
 }else{
  const n=ob.exam?Math.round((new Date(ob.exam+'T00:00:00')-new Date(today()+'T00:00:00'))/86400000):0;
  html+='<h1>You are set</h1><p class="sub">A calm, offline place to revise every day.</p>';
  html+='<div class="card"><div class="rowBetween"><div><p class="eyebrow">Student</p><b>'+esc(ob.name||'Student')+'</b></div><div style="text-align:right"><p class="eyebrow">Target</p><b>'+goalNameOf(ob.goal)+'</b></div></div>';
  html+='<div class="bar" style="margin-top:14px"><i style="width:'+Math.max(4,Math.min(100,100-n/365*100))+'%"></i></div>';
  html+='<p class="muted small" style="margin-top:10px">'+pretty(ob.exam)+' · '+Math.max(0,n)+' days left</p></div>';
  html+='<div class="card"><p class="eyebrow">You can change all of this later</p><p class="muted small">Goal, date, theme and glass effects live in Settings.</p></div>';
  html+='<button class="primary big" onclick="obFinish()">Enter Synapse</button>';
 }
 html+='</div>';
 $('onboardBody').innerHTML=html;
}
function goalNameOf(g){return g==='neet'?'NEET':g==='jee'?'JEE':g==='boards'?'Boards':g==='iat'?'IAT':'Not set';}
function obNext(){
 if(ob.step===1){
  const el=$('obName');const v=el?el.value.trim():'';
  if(!v){toast('Enter your name');return;}
  ob.name=v;ob.step=2;
 }else if(ob.step===2){
  if(!ob.goal){toast('Pick a target');return;}
  ob.step=ob.goal==='boards'?3:4;
 }else if(ob.step===3){
  ob.step=4;
 }else if(ob.step===4){
  const el=$('obDate');if(el&&el.value)ob.exam=el.value;
  if(!ob.exam){toast('Choose an exam date');return;}
  ob.step=5;
 }else{obFinish();return;}
 drawOnboard();buzz();
}
function obBack(){
 if(ob.step===1)return;
 if(ob.step===2)ob.step=1;
 else if(ob.step===3)ob.step=2;
 else if(ob.step===4)ob.step=ob.goal==='boards'?3:2;
 else ob.step=4;
 drawOnboard();
}
function obPickGoal(g){ob.goal=g;ob.step=g==='boards'?3:4;drawOnboard();buzz();}
function obSetClass(c){ob.cls=c;drawOnboard();}
function obSetStream(s){ob.stream=s;drawOnboard();}
function obDate(d){ob.exam=d;drawOnboard();}
function examPresets(goal){
 const y=new Date().getFullYear(),g=goal||ob.goal;
 const next=(m,d)=>{const dt=new Date(y,m-1,d);return dt<new Date(today()+'T00:00:00')?y+1:y;};
 const arr=[];
 if(g==='neet'){const yy=next(5,3);arr.push(['NEET '+yy,yy+'-05-03']);}
 if(g==='jee'){const yy=next(1,24);arr.push(['JEE Jan '+yy,yy+'-01-24'],['JEE Apr '+yy,yy+'-04-04']);}
 if(g==='boards'){const yy=next(2,17);arr.push(['Boards '+yy,yy+'-02-17']);}
 if(g==='iat'){const yy=next(5,10);arr.push(['IAT '+yy,yy+'-05-10']);}
 arr.push(['In 3 months',plusMonths(3)],['In 6 months',plusMonths(6)]);
 return arr;
}
function obFinish(){
 S.profile={name:ob.name.trim()||'Student',goal:ob.goal,cls:ob.cls,stream:ob.stream,exam:ob.exam};
 S.done=true;store();bootDay();
 goTab('home');toast('Welcome to Synapse');
}

/* ---------- home ---------- */
function drawHome(){
 const n=daysLeft(),name=S.profile.name||'Student';
 $('homeTop').innerHTML=homeHead(name,
  '<button class="streakChip" onclick="openMenu()">'+I.flame+' '+(S.streak.count||1)+'</button>');
 let html='';
 html+='<div class="card countdown">';
 html+='<div class="countRow"><div><p class="eyebrow">'+esc(goalLine())+'</p><div class="bigNum">'+(n>=0?n:0)+'</div><p class="muted small">'+(n===1?'day':'days')+' to go</p></div>';
 html+='<button class="dateChip" onclick="openDateSheet()">'+I.cal+' '+esc(pretty(S.profile.exam))+'</button></div>';
 html+='<div class="bar"><i style="width:'+Math.max(3,Math.min(100,100-n/365*100))+'%"></i></div>';
 html+='<div class="rowBetween" style="margin-top:10px"><span class="small muted">'+esc(mdText(n))+'</span><button class="textBtn" onclick="openDateSheet()">Edit date</button></div>';
 html+='</div>';

 const last=S.last&&S.last.chapter?byKey(chapterKey(S.last.sub,S.last.cls,S.last.chapter)):null;
 html+='<div class="quickGrid">';
 html+=quickCard('play','Continue',last&&last.ch?last.ch.title:'Start a chapter','continueLast()');
 html+=quickCard('test','Practice','Shuffled questions','goTab(\'practice\')');
 html+=quickCard('sparkle','Mentor','Ask AI · offline','goTab(\'mentor\')');
 html+=quickCard('formula','Formulas','Quick formula vault','openVault()');
 html+='</div>';

 html+='<div class="sectionHead"><h2>Subjects</h2><button class="textBtn" onclick="goTab(\'chapters\')">All chapters</button></div>';
 subjects().forEach(k=>{
  const s=getSubject(k);
  let total=0;
  classList().forEach(c=>{total+=chapters(k,c).length;});
  const pct=subjectPct(k);
  const tint=SUBJ_TINT[k]||'var(--accent-rgb)';
  html+='<button class="subjectRow" onclick="pickSubject(\''+k+'\')"><div class="subjIcon" style="background:linear-gradient(145deg,rgba('+tint+',.34),rgba('+tint+',.08));border-color:rgba('+tint+',.34);color:rgb('+tint+')">'+(SUBJ_ICON[k]||'')+'</div>';
  html+='<div class="grow"><b>'+esc(subjectName(k))+'</b><span>'+(total?total+' chapters · '+pct+'% complete':'Coming soon')+'</span><div class="bar"><i style="width:'+pct+'%"></i></div></div>';
  html+='<div class="chev">'+I.arrow+'</div></button>';
 });

 html+='<div class="sectionHead"><h2>Practice</h2><button class="textBtn" onclick="goTab(\'practice\')">Open</button></div>';
 html+='<div class="card testLaunch"><div class="rowBetween"><div style="display:flex;gap:11px;align-items:center"><div class="testIcon">'+I.test+'</div><div><b>Start a test</b><p class="muted small" style="margin:2px 0 0">Questions are shuffled every attempt.</p></div></div><button class="primary small" onclick="goTab(\'practice\')">Practice</button></div>';
 html+='<div class="chipRow" style="margin-top:12px"><button class="chipBtn" onclick="quickPractice(10,0)">Quick 10</button><button class="chipBtn accent" onclick="quickPractice(20,0)">20 Q</button><button class="chipBtn" onclick="openBuilder()">Custom</button></div></div>';
 $('homeBody').innerHTML=html;
}
function quickCard(icon,title,sub,fn){
 return '<button class="quickCard" onclick="'+fn+'"><span class="mi">'+I[icon]+'</span><b>'+esc(title)+'</b><span>'+esc(sub)+'</span></button>';
}
function pickSubject(k){
 let total=0;classList().forEach(c=>{total+=chapters(k,c).length;});
 if(!total){toast(subjectName(k)+' comes later');return;}
 cur.sub=k;cur.cls=classList()[0];goTab('chapters');
}
function continueLast(){
 const l=S.last;
 if(!l||!l.chapter||!subjects().includes(l.sub)){goTab('chapters');return;}
 const x=byKey(chapterKey(l.sub,l.cls,l.chapter));
 if(x.ch)openHub(x.sub,x.cls,x.ch.id);
 else goTab('chapters');
}

/* ---------- chapters ---------- */
function drawChapters(){
 if(!subjects().includes(cur.sub))cur.sub=subjects()[0];
 if(!classList().includes(cur.cls))cur.cls=classList()[0];
 $('chaptersTop').innerHTML=pageHead('Chapters',goalLine(),'<button class="iconBtn" onclick="goTab(\'practice\')">'+I.play+'</button>');
 let html='';
 html+='<div class="segmented">'+subjects().map(k=>'<button class="'+(cur.sub===k?'active':'')+'" onclick="setSub(\''+k+'\')">'+esc(subjectName(k))+'</button>').join('')+'</div>';
 if(classList().length>1)html+='<div class="segmented tight">'+classList().map(c=>'<button class="'+(cur.cls===c?'active':'')+'" onclick="setClass(\''+c+'\')">Class '+c+'</button>').join('')+'</div>';
 html+='<div class="search">'+I.search+'<input id="chapterSearch" placeholder="Search chapters" oninput="filterChapters(this.value)" autocomplete="off"></div>';
 html+='<div id="chapterListBox">'+chapterRows('')+'</div>';
 $('chaptersBody').innerHTML=html;
}
function setSub(k){cur.sub=k;drawChapters();buzz();}
function setClass(c){cur.cls=c;drawChapters();buzz();}
function filterChapters(q){
 const box=$('chapterListBox');if(box)box.innerHTML=chapterRows(q);
}
function chapterRows(q){
 const list=chapters(cur.sub,cur.cls).filter(c=>!q||c.title.toLowerCase().includes(q.toLowerCase()));
 if(!list.length)return emptyCard('No chapters','Try another subject or clear the search.');
 let h='<div class="listCard">';
 list.forEach((c,i)=>{
  const k=chapterKey(cur.sub,cur.cls,c);
  const pct=chapterPct(k);
  const ready=!!c.path;
  h+='<button class="chapterRow" onclick="openHub(\''+cur.sub+'\',\''+cur.cls+'\',\''+c.id+'\')">';
  h+='<div class="num">'+String(i+1).padStart(2,'0')+'</div>';
  h+='<div class="grow"><b>'+esc(c.title)+'</b><span>'+(ready?pct+'% complete':'Content coming')+'</span>'+(ready?'<div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div>':'')+'</div>';
  h+='<div class="chev">'+I.arrow+'</div></button>';
 });
 return h+'</div>';
}

/* ---------- chapter hub ---------- */
function openHub(sub,cls,id){
 const ch=chapters(sub,cls).find(c=>c.id===id);
 if(!ch)return;
 cur.sub=sub;cur.cls=cls;cur.ch=ch;cur.topic=null;cur.mode='';
 const ck=chapterKey(sub,cls,ch);
 S.today.opened=S.today.opened||[];
 if(!S.today.opened.includes(ck)){S.today.opened.push(ck);S.today.chapters=(S.today.chapters||0)+1;}
 touch(ck);
 S.last={sub:sub,cls:cls,chapter:id};store();
 stack.push({v:'hub'});V='hub';drawHub();show('hub');buzz();
}
function drawHub(){
 if(!cur.ch){back();return;}
 const k=chapterKey(cur.sub,cur.cls,cur.ch);
 const p=ensure(k);
 const pct=chapterPct(k);
 const bm=!!S.progress.bookmarks[k];
 $('hubTop').innerHTML=topBar(true,cur.ch.title,subjectName(cur.sub)+' · Class '+cur.cls,'<button class="iconBtn" onclick="toggleBookmark()">'+(bm?I.starFill:I.star)+'</button>');
 let html='';
 html+='<div class="card hubHero">';
 html+='<div class="rowBetween"><div><p class="eyebrow">Chapter progress</p><h2>'+esc(cur.ch.title)+'</h2></div><div style="text-align:right"><div class="bigNum" style="font-size:2rem">'+pct+'%</div><span class="small muted">complete</span></div></div>';
 html+='<div class="bar"><i style="width:'+pct+'%"></i></div>';
 html+='<div class="breakdown" style="margin-top:14px">';
 html+=bdRow('Test',(p.test.best||0)+'%',(p.test.best||0));
 html+=bdRow('Summary',p.summary?'Read':'Not read',p.summary?100:0);
 html+=bdRow('Cards',Object.keys(p.cards||{}).length+'/'+(p.cardTotal||0),p.cardTotal?Math.min(100,Object.keys(p.cards).length/p.cardTotal*100):0);
 html+=bdRow('Formula',p.formula?'Read':'Not read',p.formula?100:0);
 html+=bdRow('Topics',Object.keys(p.topics||{}).length+'/'+(p.topicTotal||0),p.topicTotal?Math.min(100,Object.keys(p.topics).length/p.topicTotal*100):0);
 html+='</div></div>';

 if(!cur.ch.path){
  html+=emptyCard('Content coming','This chapter file is not in the app yet.');
 }else{
  html+='<div class="modeGrid">';
  html+=modeCard('summary','book','Summary','Quick revision',p.summary);
  html+=modeCard('topics','topics','Topics','Concept by concept',false);
  html+=modeCard('flashcards','cards','Flashcards','Active recall',false);
  html+=modeCard('formula','formula','Formulas','Every key result',p.formula);
  html+=modeCard('test','test','Test','Shuffled MCQs',false);
  html+=modeCard('play','play','Play','Interactive sim',isHeroChapter()?false:'soon');
  html+=modeCard('lab','lab','Lab','Guided experiment',isHeroChapter()?false:'soon');
  html+=modeCard('links','bulb','Analogies','Connect chapters',false);
  html+='</div>';
  html+='<div class="card testLaunch"><div class="rowBetween"><div style="display:flex;gap:11px;align-items:center"><div class="testIcon">'+I.test+'</div><div><b>Chapter test</b><p class="muted small" style="margin:2px 0 0">Shuffled MCQs from this chapter</p></div></div></div><div class="chipRow" style="margin-top:12px"><button class="chipBtn" onclick="quickChapterTest(10)">10 Q</button><button class="chipBtn accent" onclick="quickChapterTest(20)">20 Q</button>'+(isHeroChapter()?'<button class="chipBtn" onclick="quickPyq()">PYQ 10</button>':'')+'</div></div>';
 }
 $('hubBody').innerHTML=html;
}
function bdRow(label,val,pct){
 return '<div class="bdRow"><span>'+esc(label)+'</span><span class="barTrack"><i class="barFill" style="width:'+Math.max(0,Math.min(100,pct))+'%"></i></span><b>'+esc(val)+'</b></div>';
}
function modeCard(mode,icon,title,sub,badge){
 return '<button class="modeCard" onclick="openMode(\''+mode+'\')"><span class="mi">'+I[icon]+'</span><b>'+esc(title)+'</b><span>'+esc(sub)+(badge==='soon'?' · Soon':'')+'</span></button>';
}
function toggleBookmark(){
 const k=chapterKey(cur.sub,cur.cls,cur.ch);
 if(S.progress.bookmarks[k]){delete S.progress.bookmarks[k];toast('Bookmark removed');}
 else{S.progress.bookmarks[k]={title:cur.ch.title,date:today()};toast('Bookmarked');}
 store();drawHub();buzz();
}

function pushView(entry){
 if(stack.length&&stack[stack.length-1].v===entry.v&&entry.v==='mode')stack[stack.length-1]=entry;
 else stack.push(entry);
}
async function openMode(mode){
 cur.mode=mode;cur.topic=null;
 pushView({v:'mode'});V='mode';show('mode');
 $('modeTop').innerHTML=topBar(true,modeTitle(mode),cur.ch?cur.ch.title:'');
 $('modeBody').innerHTML=loadingCard();
 if(mode==='play'){if(isHeroChapter()){drawPlay();return;}drawComing(mode);return;}
 if(mode==='lab'){if(isHeroChapter()){drawLab();return;}drawComing(mode);return;}
 if(mode==='test'){drawTestSetup();return;}
 const req=++modeReq;
 const t=await loadTopic(cur.ch);
 if(req!==modeReq||V!=='mode')return;
 cur.topic=t;
 if(!t){$('modeBody').innerHTML=emptyCard('Content coming','This chapter file is not in the app yet.');return;}
 const k=chapterKey(cur.sub,cur.cls,cur.ch);
 const p=ensure(k);
 p.topicTotal=(t.topics||[]).length;
 p.cardTotal=(t.flashcards||[]).length;
 if(mode==='summary'){if(!p.summary){p.summary=1;toast('Summary marked read');}drawSummary(t);}
 else if(mode==='topics'){drawTopics(t);}
 else if(mode==='formula'){if(!p.formula){p.formula=1;toast('Formulas marked read');}drawFormulas(t);}
 else if(mode==='flashcards'){startFlash(t);}
 else if(mode==='links'){drawLinks(t);}
 store();
}
function modeTitle(m){return m==='summary'?'Summary':m==='topics'?'Topics':m==='flashcards'?'Flashcards':m==='formula'?'Formulas':m==='test'?'Test':m==='play'?'Play':m==='lab'?'Lab':m==='links'?'Analogies':'Chapter';}
function drawComing(m){
 const play=m==='play';
 $('modeBody').innerHTML='<div class="card" style="text-align:center;padding:30px 18px"><div class="orb" style="margin:0 auto 12px">'+I[play?'play':'lab']+'</div><h2>'+(play?'Play engine':'Lab engine')+'</h2><p class="muted">This is being built for Wave Optics first, then every other chapter.</p></div><div class="card"><p class="eyebrow">Planned</p><p class="muted small">'+(play?'A live Young\'s double slit simulator with wavelength, slit separation and screen distance sliders, plus a polarisation and Malus law playground.':'A guided experiment that walks you through the same steps as a real lab, then checks your reading.')+'</p></div>';
}
function quickChapterTest(n){to.count=n;to.pyq=false;openMode('test');}
function quickPyq(){to.count=10;to.pyq=true;openMode('test');}
'use strict';
/* Synapse study modes and the test engine */

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- summary ---------- */
function drawSummary(t){
 let h='<div class="card"><p class="eyebrow">Summary</p><h2>'+esc(t.chapter)+'</h2><p>'+esc(t.summary&&t.summary.short||'')+'</p></div>';
 (t.summary&&t.summary.points||[]).forEach((x,i)=>{
  h+='<div class="card"><div class="point" style="margin:0"><div class="pointNo">'+(i+1)+'</div><div><b>'+esc(x.title)+'</b><p class="muted small" style="margin:4px 0 0">'+esc(x.text)+'</p></div></div></div>';
 });
 h+='<button class="primary big" onclick="back()">Back to chapter</button>';
 $('modeBody').innerHTML=h;
}

/* ---------- topics ---------- */
function drawTopics(t){
 const list=t.topics||[];
 if(!list.length){$('modeBody').innerHTML=emptyCard('No topics','This chapter has no topic notes yet.');return;}
 let h='<div class="card"><p class="eyebrow">Topics</p><h2>'+esc(t.chapter)+'</h2><p class="muted small">Open each topic to mark it read.</p></div>';
 list.forEach((x,i)=>{
  h+='<details class="card" ontoggle="readTopic(\''+esc(x.id||('t'+i))+'\',this.open)"><summary style="cursor:pointer;font-weight:700;font-size:.95rem;list-style:none">'+esc(x.title)+'</summary><p class="muted small" style="margin:10px 0 0">'+esc(x.body)+'</p></details>';
 });
 h+='<button class="primary big" onclick="back()">Back to chapter</button>';
 $('modeBody').innerHTML=h;
}
function readTopic(id,open){
 if(!open||!cur.ch)return;
 const k=chapterKey(cur.sub,cur.cls,cur.ch);
 const p=ensure(k);
 if(!p.topics[id]){p.topics[id]=1;store();buzz(6);}
}

/* ---------- formulas ---------- */
function drawFormulas(t){
 const list=t.formulas||[];
 if(!list.length){$('modeBody').innerHTML=emptyCard('No formulas','This chapter has no formula sheet yet.');return;}
 let h='<div class="card"><p class="eyebrow">Formula sheet</p><h2>'+esc(t.chapter)+'</h2><p class="muted small">'+list.length+' key results.</p></div>';
 list.forEach(f=>{
  h+='<div class="card"><p class="eyebrow">'+esc(f.name)+'</p><div class="formula">'+esc(f.expression)+'</div><p>'+esc(f.meaning)+'</p><p class="muted small" style="margin:0">Units: '+esc(f.units||'-')+'</p></div>';
 });
 h+='<button class="primary big" onclick="back()">Back to chapter</button>';
 $('modeBody').innerHTML=h;
}

/* ---------- analogies ---------- */
function drawLinks(t){
 const list=t.synapseLinks||[];
 if(!list.length){$('modeBody').innerHTML=emptyCard('No links yet','This chapter has no cross-chapter links.');return;}
 let h='<div class="card"><p class="eyebrow">Analogies</p><h2>'+esc(t.chapter)+'</h2><p class="muted small">The same physics, in a different chapter.</p></div>';
 list.forEach(x=>{
  h+='<div class="card"><p class="eyebrow">'+esc(x.withChapter)+'</p><h2>'+esc(x.idea)+'</h2><p><b>Same:</b> '+esc(x.same)+'</p><p style="margin:0"><b>Different:</b> '+esc(x.different)+'</p></div>';
 });
 h+='<button class="primary big" onclick="back()">Back to chapter</button>';
 $('modeBody').innerHTML=h;
}

/* ---------- flashcards ---------- */
function startFlash(t){
 const cards=shuffle((t.flashcards||[]).slice());
 flash={cards:cards,i:0,show:false,done:!cards.length,key:cur.ch?chapterKey(cur.sub,cur.cls,cur.ch):''};
 if(!cards.length){$('modeBody').innerHTML=emptyCard('No flashcards','This chapter has no cards yet.');return;}
 drawFlash();
}
function drawFlash(){
 if(!flash){return;}
 if(flash.done){
  $('modeBody').innerHTML='<div class="card scoreHero"><div class="orb" style="margin:0 auto 12px">'+I.check+'</div><h2>Deck complete</h2><p class="muted">You reviewed all '+flash.cards.length+' cards.</p></div><div class="grid2"><button class="ghost" onclick="startFlash(cur.topic)">Shuffle again</button><button class="primary" onclick="back()">Done</button></div>';
  return;
 }
 const c=flash.cards[flash.i];
 const p=ensure(flash.key);
 if(!p.cards[c.id]){p.cards[c.id]=1;store();}
 const seen=Object.keys(p.cards||{}).length;
 const total=p.cardTotal||flash.cards.length;
 $('modeBody').innerHTML=
  '<div class="flashTop"><span class="chip">'+(flash.i+1)+' / '+flash.cards.length+'</span><span class="chip">'+seen+' / '+total+' seen</span></div>'+
  '<div class="card flash" onclick="flipCard()"><p class="eyebrow">Tap to reveal</p><h2>'+esc(c.front)+'</h2><div class="flashAnswer '+(flash.show?'show':'')+'">'+esc(c.back)+'</div></div>'+
  '<div class="grid2"><button class="ghost" onclick="rateCard(0)">Again</button><button class="primary" onclick="rateCard(1)">Got it</button></div>';
}
function flipCard(){if(!flash)return;flash.show=true;drawFlash();buzz(6);}
function rateCard(ok){
 if(!flash)return;
 S.today.cards=(S.today.cards||0)+1;
 flash.i++;flash.show=false;
 if(flash.i>=flash.cards.length)flash.done=true;
 store();drawFlash();buzz(ok?8:20);
}

/* ---------- chapter test setup ---------- */
function drawTestSetup(){
 const t=cur.ch?cur.ch.title:'Chapter';
 $('modeBody').innerHTML=
  '<div class="card"><p class="eyebrow">Chapter test</p><h2>'+esc(t)+'</h2><p class="muted small">Questions are shuffled on every attempt.</p>'+
  '<p class="eyebrow" style="margin-top:14px">Questions</p><div class="segmented tight">'+[10,20].map(n=>'<button class="'+(to.count===n?'active':'')+'" onclick="setTestCount('+n+')">'+n+'</button>').join('')+'</div>'+
  '<p class="eyebrow">Time</p><div class="segmented tight">'+[[0,'No timer'],[10,'10 min'],[20,'20 min'],[30,'30 min']].map(x=>'<button class="'+(to.limit===x[0]?'active':'')+'" onclick="setTestLimit('+x[0]+')">'+x[1]+'</button>').join('')+'</div>'+
  '<p class="eyebrow">Question set</p><div class="segmented tight"><button class="'+(to.pyq?'':'active')+'" onclick="setTestScope(false)">All</button><button class="'+(to.pyq?'active':'')+'" onclick="setTestScope(true)">Previous year</button></div>'+
  '<button class="primary big" style="margin-top:14px" onclick="launchChapterTest()">Start test</button></div>';
}
function setTestCount(n){to.count=n;drawTestSetup();buzz(6);}
function setTestLimit(m){to.limit=m;drawTestSetup();buzz(6);}
function setTestScope(pyq){to.pyq=!!pyq;drawTestSetup();buzz(6);}
async function launchChapterTest(){
 if(!cur.ch||!cur.ch.path){toast('Content coming for this chapter');return;}
 const t=await loadTopic(cur.ch);
 if(!t||!t.questions||!t.questions.length){toast('No questions in this chapter yet');return;}
 let qs=t.questions;
 if(to.pyq){
  qs=qs.filter(q=>q.tag==='pyq');
  if(!qs.length){toast('No previous year questions here yet');return;}
 }
 startQuiz(qs,{count:to.count,limit:to.limit,title:cur.ch.title+(to.pyq?' · PYQ':''),key:chapterKey(cur.sub,cur.cls,cur.ch),sub:cur.sub,chapter:cur.ch.title});
}

/* ---------- quiz engine ---------- */
function startQuiz(qs,opts){
 opts=opts||{};
 const pool=shuffle((qs||[]).filter(q=>q&&q.type==='mcq'&&q.options&&q.options.length));
 if(!pool.length){toast('No objective questions available yet');return;}
 const n=Math.min(opts.count||10,pool.length);
 quiz={list:pool.slice(0,n),i:0,picked:-1,answered:false,correct:0,res:[],wrong:[],done:false,start:Date.now(),limit:opts.limit||0,left:(opts.limit||0)*60,title:opts.title||'Test',key:opts.key||'',sub:opts.sub||'',chapter:opts.chapter||''};
 clearInterval(tick);tick=null;
 if(quiz.limit)tick=setInterval(tickDown,1000);
 drawQuiz();
}
function tickDown(){
 if(!quiz||quiz.done){clearInterval(tick);tick=null;return;}
 quiz.left--;
 const el=$('quizClock');
 if(el)el.textContent=mmss(quiz.left);
 if(quiz.left<=0)finishQuiz();
}
function drawQuiz(){
 if(!quiz)return;
 if(quiz.done){drawResults();return;}
 const q=quiz.list[quiz.i];
 $('modeTop').innerHTML='<div class="topBar"><button class="iconBtn" onclick="quitQuiz()">'+I.close+'</button><div class="headTitle"><h1>'+esc(quiz.title)+'</h1><p>Question '+(quiz.i+1)+' of '+quiz.list.length+'</p></div>'+(quiz.limit?'<span class="timer" id="quizClock">'+mmss(quiz.left)+'</span>':'')+'</div>';
 let h='<div class="card"><div class="rowBetween"><span class="chip">'+esc(q.difficulty||'practice')+'</span><span class="small muted">'+quiz.correct+' correct</span></div>';
 h+='<h2 style="margin-top:10px">'+esc(q.question)+'</h2>';
 (q.options||[]).forEach((o,i)=>{
  let cls='option';
  if(quiz.answered){if(i===q.answer)cls+=' correct';else if(i===quiz.picked)cls+=' wrong';}
  h+='<button class="'+cls+'" '+(quiz.answered?'disabled':'')+' onclick="answerQ('+i+')"><b>'+String.fromCharCode(65+i)+'.</b> '+esc(o)+'</button>';
 });
 h+='</div>';
 if(quiz.answered){
  const ok=quiz.picked===q.answer;
  h+='<div class="card feedback '+(ok?'ok':'bad')+'"><p class="eyebrow">'+(ok?'Correct':'Not quite')+'</p><p>'+esc(q.explanation||'')+'</p><button class="primary small" onclick="nextQ()">'+(quiz.i+1>=quiz.list.length?'See results':'Next question')+'</button></div>';
 }
 $('modeBody').innerHTML=h;
}
function answerQ(i){
 if(!quiz||quiz.answered)return;
 const q=quiz.list[quiz.i];
 quiz.picked=i;quiz.answered=true;
 const ok=i===q.answer;
 if(ok)quiz.correct++;else quiz.wrong.push(q);
 quiz.res.push({q:q,pick:i,ok:ok});
 S.today.questions=(S.today.questions||0)+1;
 S.progress.answers[q.id]={last:today(),correct:ok};
 store();buzz(ok?8:24);drawQuiz();
}
function nextQ(){
 if(!quiz)return;
 quiz.i++;quiz.picked=-1;quiz.answered=false;
 if(quiz.i>=quiz.list.length)finishQuiz();
 else drawQuiz();
}
function finishQuiz(){
 if(!quiz||quiz.done)return;
 quiz.done=true;clearInterval(tick);tick=null;
 const n=quiz.list.length,correct=quiz.correct,pct=n?Math.round(correct/n*100):0;
 const mins=Math.max(1,Math.round((Date.now()-quiz.start)/60000));
 S.today.minutes=(S.today.minutes||0)+mins;
 if(quiz.key){
  const p=ensure(quiz.key);
  p.test.attempts=(p.test.attempts||0)+1;
  p.test.last=pct;
  p.test.best=Math.max(p.test.best||0,pct);
  p.test.correct=(p.test.correct||0)+correct;
  p.test.total=(p.test.total||0)+n;
 }
 S.tests.unshift({id:'t'+Date.now(),date:today(),title:quiz.title,subject:quiz.sub,chapter:quiz.chapter,score:correct,total:n,pct:pct,minutes:mins});
 S.tests=S.tests.slice(0,30);
 quiz.wrong.forEach(q=>addRevisit(q,quiz));
 store();
 drawResults();
}
function drawResults(){
 if(!quiz)return;
 const n=quiz.list.length,correct=quiz.correct,pct=n?Math.round(correct/n*100):0;
 const mins=Math.max(1,Math.round((Date.now()-quiz.start)/60000));
 $('modeTop').innerHTML=topBar(true,'Test complete',quiz.title);
 let h='<div class="card scoreHero"><p class="eyebrow">Score</p><div class="big">'+correct+'<span>/'+n+'</span></div><p class="muted">'+pct+'% accuracy · '+mins+' min</p></div>';
 h+='<div class="grid2"><button class="ghost" onclick="retryWrong()">Retry wrong</button><button class="primary" onclick="back()">Done</button></div>';
 h+='<div class="card"><p class="eyebrow">Review</p>';
 quiz.res.forEach((r,i)=>{
  h+='<div class="reviewRow"><span class="dot '+(r.ok?'ok':'bad')+'"></span><div><b>'+(i+1)+'.</b> '+esc(r.q.question)+'</div></div>';
 });
 h+='</div>';
 $('modeBody').innerHTML=h;
}
function retryWrong(){
 if(!quiz||!quiz.wrong.length){toast('Nothing wrong to retry');return;}
 startQuiz(quiz.wrong,{count:quiz.wrong.length,limit:0,title:quiz.title+' · retry',key:quiz.key,sub:quiz.sub,chapter:quiz.chapter});
}
function quitQuiz(){
 if(!quiz)return;
 if(quiz.done){back();return;}
 confirmSheet('Leave this test?','Your answers in this attempt will not be saved.',function(){
  clearInterval(tick);tick=null;quiz=null;back();
 });
}
function addRevisit(q,ctx){
 if(!q||!q.id)return;
 S.revisit=S.revisit.filter(x=>x.id!==q.id);
 const d=new Date();d.setDate(d.getDate()+1);
 S.revisit.push({id:q.id,question:q.question,due:fmtDate(d),chapter:ctx&&ctx.chapter?ctx.chapter:(cur.ch?cur.ch.title:''),key:ctx&&ctx.key?ctx.key:''});
 S.revisit=S.revisit.slice(-100);
}
'use strict';
/* Synapse practice, settings, mentor, drawer, sheets and boot */

function resetSettings(){}

/* ---------- practice ---------- */
function drawPractice(){
 const tests=S.tests||[];
 const avg=tests.length?Math.round(tests.reduce((a,t)=>a+(t.pct||0),0)/tests.length):0;
 const best=tests.length?Math.max.apply(null,tests.map(t=>t.pct||0)):0;
 $('practiceTop').innerHTML=pageHead('Practice','Build tests from any chapter');
 let h='';
 h+='<div class="statGrid"><div class="stat"><p class="eyebrow">Tests</p><b>'+tests.length+'</b><span>attempts</span></div><div class="stat"><p class="eyebrow">Average</p><b>'+avg+'%</b><span>accuracy</span></div><div class="stat"><p class="eyebrow">Best</p><b>'+best+'%</b><span>score</span></div></div>';
 h+='<div class="card testLaunch"><div class="rowBetween"><div style="display:flex;gap:11px;align-items:center"><div class="testIcon">'+I.test+'</div><div><b>Build a test</b><p class="muted small" style="margin:2px 0 0">Pick chapters, count and time.</p></div></div><button class="primary small" onclick="openBuilder()">Build</button></div>';
 h+='<p class="eyebrow" style="margin:14px 0 8px">Quick start</p><div class="chipRow"><button class="chipBtn" onclick="quickPractice(10,0)">Quick 10</button><button class="chipBtn accent" onclick="quickPractice(20,0)">20 Q</button><button class="chipBtn" onclick="quickPractice(30,30)">30 Q · 30 min</button>'+(S.profile.goal==='neet'?'<button class="chipBtn" onclick="neetMix()">NEET mix</button>':'')+'</div></div>';

 const due=(S.revisit||[]).filter(x=>!x.due||x.due<=today()).length;
 h+='<div class="sectionHead"><h2>Revisit</h2><button class="textBtn" onclick="openRevisit()">Open</button></div>';
 h+='<div class="card"><div class="rowBetween"><div><b>'+(due?due+' due now':'Nothing due')+'</b><p class="muted small" style="margin:2px 0 0">Wrong answers return here the next day.</p></div><div class="testIcon" style="background:rgba(var(--accent-rgb),.1);color:var(--accent)">'+I.refresh+'</div></div></div>';

 h+='<div class="sectionHead"><h2>History</h2><span class="small muted">Last '+Math.min(tests.length,10)+'</span></div>';
 if(!tests.length)h+=emptyCard('No tests yet','Your finished attempts will appear here.');
 else{
  h+='<div class="listCard">';
  tests.slice(0,10).forEach(t=>{
   h+='<button class="chapterRow" onclick="testInfo(\''+esc(t.id)+'\')"><div class="num">'+esc(String(t.pct||0))+'</div><div class="grow"><b>'+esc(t.title||'Test')+'</b><span>'+esc(pretty(t.date))+' · '+t.score+'/'+t.total+' correct</span></div><div class="chev">'+I.arrow+'</div></button>';
  });
  h+='</div>';
 }
 $('practiceBody').innerHTML=h;
}
async function quickPractice(n,limit){
 const list=contentChapters();
 if(!list.length){toast('No chapter content yet');return;}
 let qs=[];
 for(const x of list){const t=await loadTopic(x.ch);if(t&&t.questions)qs=qs.concat(t.questions);}
 if(!qs.length){toast('No questions available yet');return;}
 stack.push({v:'mode'});V='mode';show('mode');
 startQuiz(qs,{count:n,limit:limit||0,title:'Practice test'});
}
async function neetMix(){
 toast('Building test...');
 const buckets={biology:[],chemistry:[],physics:[],maths:[]};
 for(const x of contentChapters()){
  const t=await loadTopic(x.ch);
  if(t&&t.questions)buckets[x.sub]=(buckets[x.sub]||[]).concat(t.questions.filter(q=>q&&q.type==='mcq'&&q.options&&q.options.length));
 }
 const want={biology:10,chemistry:6,physics:4,maths:0};
 const seen={},picks=[];
 ['biology','chemistry','physics','maths'].forEach(sub=>{
  shuffle(buckets[sub]||[]).slice(0,want[sub]||0).forEach(q=>{if(!seen[q.id]){seen[q.id]=1;picks.push(q);}});
 });
 if(picks.length<20){
  const rest=[];
  Object.keys(buckets).forEach(sub=>buckets[sub].forEach(q=>{if(!seen[q.id]){seen[q.id]=1;rest.push(q);}}));
  shuffle(rest).slice(0,20-picks.length).forEach(q=>picks.push(q));
 }
 if(!picks.length){toast('No questions available yet');return;}
 stack.push({v:'mode'});V='mode';show('mode');
 startQuiz(picks,{count:20,limit:24,title:'NEET mix'});
}
function testInfo(id){
 const t=(S.tests||[]).find(x=>x.id===id);if(!t)return;
 openSheet('<h2>'+esc(t.title||'Test')+'</h2><p class="muted small">'+esc(pretty(t.date))+' · '+t.minutes+' min</p><div class="card" style="text-align:center;padding:22px"><div class="bigNum" style="font-size:2.4rem">'+t.score+'<span style="font-size:1.1rem;color:var(--dim)">/'+t.total+'</span></div><p class="muted" style="margin:6px 0 0">'+t.pct+'% accuracy</p></div><button class="primary big" onclick="closeSheet()">Close</button>');
}

/* ---------- test builder ---------- */
function openBuilder(){
 const list=contentChapters();
 if(!list.length){toast('No chapter content yet');return;}
 builder.list=list;
 if(!builder.sel){builder.sel={};list.forEach(x=>builder.sel[x.key]=true);}
 else{const next={};list.forEach(x=>{if(builder.sel[x.key])next[x.key]=true;});builder.sel=next;}
 drawBuilderSheet();
}
function drawBuilderSheet(){
 const groups={};
 builder.list.forEach(x=>{(groups[x.sub]=groups[x.sub]||[]).push(x);});
 let h='<h2>Build a test</h2><p class="muted small">Pick chapters, question count and time.</p><div class="pickList">';
 Object.keys(groups).forEach(sub=>{
  h+='<div class="pickGroup"><div class="pickHead"><b>'+esc(subjectName(sub))+'</b><button class="textBtn" onclick="pickAll(\''+sub+'\')">Toggle all</button></div>';
  groups[sub].forEach(x=>{
   h+='<label class="checkRow"><input type="checkbox" '+(builder.sel[x.key]?'checked':'')+' onchange="togglePick(\''+x.key+'\',this.checked)"><span>Class '+x.cls+' · '+esc(x.ch.title)+'</span></label>';
  });
  h+='</div>';
 });
 h+='</div><p class="eyebrow">Questions</p><div class="chipRow" style="margin-bottom:10px">'+[10,20,30].map(n=>'<button class="chipBtn '+(builder.count===n?'active':'')+'" onclick="setBuildCount('+n+')">'+n+'</button>').join('')+'</div>';
 h+='<p class="eyebrow">Time</p><div class="chipRow" style="margin-bottom:14px">'+[[0,'No timer'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'60 min']].map(x=>'<button class="chipBtn '+(builder.limit===x[0]?'active':'')+'" onclick="setBuildLimit('+x[0]+')">'+x[1]+'</button>').join('')+'</div>';
 h+='<button class="primary big" onclick="startBuilder()">Start test</button>';
 openSheet(h);
}
function togglePick(key,on){builder.sel[key]=on;}
function pickAll(sub){
 const list=builder.list.filter(x=>x.sub===sub);
 const all=list.every(x=>builder.sel[x.key]);
 list.forEach(x=>{if(all)delete builder.sel[x.key];else builder.sel[x.key]=true;});
 drawBuilderSheet();buzz(6);
}
function setBuildCount(n){builder.count=n;drawBuilderSheet();buzz(6);}
function setBuildLimit(m){builder.limit=m;drawBuilderSheet();buzz(6);}
async function startBuilder(){
 const picked=builder.list.filter(x=>builder.sel[x.key]);
 if(!picked.length){toast('Pick at least one chapter');return;}
 closeSheet();toast('Building test...');
 let qs=[];
 for(const x of picked){const t=await loadTopic(x.ch);if(t&&t.questions)qs=qs.concat(t.questions);}
 if(!qs.length){toast('No questions in those chapters');return;}
 stack.push({v:'mode'});V='mode';show('mode');
 startQuiz(qs,{count:builder.count,limit:builder.limit,title:'Practice test'});
}

/* ---------- formula vault and revisit ---------- */
function openPanel(title,sub,html){
 if(menuOpen)closeMenu();
 pushView({v:'mode'});V='mode';
 $('modeTop').innerHTML=topBar(true,title,sub||'');
 $('modeBody').innerHTML=html;
 show('mode');
}
async function openVault(){
 openPanel('Formula vault','Loading...',loadingCard());
 const list=contentChapters();
 let fs=[];
 for(const x of list){const t=await loadTopic(x.ch);if(t&&t.formulas)fs=fs.concat(t.formulas);}
 let h='';
 fs.forEach(f=>{h+='<div class="card"><p class="eyebrow">'+esc(f.name)+'</p><div class="formula">'+esc(f.expression)+'</div><p>'+esc(f.meaning)+'</p><p class="muted small" style="margin:0">Units: '+esc(f.units||'-')+'</p></div>';});
 if(!fs.length)h=emptyCard('No formulas','Open a chapter with content first.');
 if(V!=='mode')return;
 $('modeTop').innerHTML=topBar(true,'Formula vault',fs.length+' formulas');
 $('modeBody').innerHTML=h;
}
function openRevisit(){
 const list=(S.revisit||[]).slice().sort((a,b)=>String(a.due).localeCompare(String(b.due)));
 let h='';
 if(!list.length)h=emptyCard('Nothing to revisit','Wrong answers from tests will appear here.');
 else{
  list.forEach(x=>{
   h+='<div class="card"><p class="eyebrow">'+esc(x.due<=today()?'Due now':'Due '+pretty(x.due))+'</p><h2>'+esc(x.chapter||'Question')+'</h2><p class="muted small">'+esc(x.question)+'</p></div>';
  });
  h+='<button class="ghost" style="width:100%" onclick="clearRevisit()">Clear revisit list</button>';
 }
 openPanel('Revisit',list.length+' saved',h);
}
function clearRevisit(){
 confirmSheet('Clear revisit list?','Saved wrong answers will be removed.',function(){S.revisit=[];store();openRevisit();});
}

/* ---------- settings ---------- */
function switchRow(key,label,desc){
 return '<div class="rowItem"><div class="grow"><b>'+esc(label)+'</b><small>'+esc(desc)+'</small></div><button class="switch" data-on="'+(S.prefs[key]==='on'?'1':'0')+'" onclick="togglePref(\''+key+'\')"></button></div>';
}
function togglePref(key){
 S.prefs[key]=S.prefs[key]==='on'?'off':'on';
 store();paint();drawSettings();
 if(key==='sound'&&S.prefs[key]==='on')tickSound();
 buzz();
}
function drawSettings(){
 $('settingsTop').innerHTML=pageHead('Settings',goalLine());
 let h='';
 let b='';

 b+='<div class="rowItem column"><b>Name</b><input id="setName" value="'+esc(S.profile.name)+'" maxlength="24" style="margin-top:8px"><button class="primary small" style="margin-top:10px" onclick="saveName()">Save name</button></div>';
 b+='<div class="rowItem"><div class="grow"><b>Current goal</b><small>'+esc(goalName())+' · '+esc(pretty(S.profile.exam))+'</small></div><span class="badge">'+esc(mdText(daysLeft()))+'</span></div>';
 h+=groupBlock('profile','Profile',b);

 b='';
 b+='<div class="rowItem"><div class="grow"><b>Daily target</b><small>Chapters per day</small></div><div class="stepper"><button onclick="stepTarget(-1)">-</button><b>'+S.daily.target+'</b><button onclick="stepTarget(1)">+</button></div></div>';
 b+='<div class="rowItem"><div class="grow"><b>Exam date</b><small>'+esc(pretty(S.profile.exam))+' · '+esc(mdText(daysLeft()))+'</small></div><button class="dateChip" onclick="openDateSheet()">'+I.cal+' Edit</button></div>';
 b+='<div class="rowItem column"><b>Target exam</b><div class="segmented tight" style="margin-top:8px">'+[['neet','NEET'],['jee','JEE'],['boards','Boards'],['iat','IAT']].map(x=>'<button class="'+(S.profile.goal===x[0]?'active':'')+'" onclick="setGoal(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
 if(S.profile.goal==='boards'){
  b+='<div class="rowItem column"><b>Class</b><div class="segmented tight" style="margin-top:8px">'+[['11','Class 11'],['12','Class 12']].map(x=>'<button class="'+(S.profile.cls===x[0]?'active':'')+'" onclick="setBoardClass(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
  b+='<div class="rowItem column"><b>Stream</b><div class="segmented tight" style="margin-top:8px">'+[['pcm','PCM'],['pcb','PCB'],['pcmb','PCMB']].map(x=>'<button class="'+(S.profile.stream===x[0]?'active':'')+'" onclick="setStream(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
 }
 h+=groupBlock('study','Study',b);

 b='';
 b+='<div class="rowItem column"><b>Theme</b><div class="segmented tight" style="margin-top:8px">'+[['dark','Dark'],['light','Light']].map(x=>'<button class="'+(S.prefs.theme===x[0]?'active':'')+'" onclick="setTheme(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div></div>';
 b+='<div class="rowItem column"><b>Accent</b><div class="swatches" style="margin-top:10px">'+ACCENTS.map(a=>'<button class="swatch '+(S.prefs.accent===a?'active':'')+'" style="--sw:'+ACCENT_HEX[a]+'" onclick="setAccent(\''+a+'\')"></button>').join('')+'</div></div>';
 b+=switchRow('glass','Liquid glass','Frosted dock, drawer and sheets');
 b+='<div class="rowItem column"><b>Glass transparency</b><small>0% frosted · 100% crystal clear</small><div class="rangeWrap"><input type="range" min="0" max="100" value="'+S.prefs.glassOp+'" '+(S.prefs.glass==='on'?'':'disabled')+' oninput="setGlassOp(this.value)"><span id="glassVal">'+S.prefs.glassOp+'%</span></div></div>';
 b+='<div class="rowItem column"><b>Font size</b><small>Comfortable reading</small><div class="rangeWrap"><input type="range" min="14" max="20" value="'+S.prefs.font+'" oninput="setFont(this.value)"><span id="fontVal">'+S.prefs.font+'px</span></div></div>';
 b+=switchRow('motion','Reduce motion','Turn off transitions and animations');
 h+=groupBlock('appearance','Appearance',b);

 b='';
 b+=switchRow('haptics','Haptics','A small vibration on taps');
 b+=switchRow('sound','Touch sound','A quiet click on buttons');
 h+=groupBlock('feedback','Feedback',b);

 b='';
 b+='<div class="rowItem"><div class="grow"><b>Backup progress</b><small>Copy a text backup</small></div><button class="iconBtn" onclick="openBackup()">'+I.download+'</button></div>';
 b+='<div class="rowItem"><div class="grow"><b>Restore backup</b><small>Paste a previous backup</small></div><button class="iconBtn" onclick="openRestore()">'+I.upload+'</button></div>';
 b+='<div class="rowItem danger"><div class="grow"><b>Reset everything</b><small>Delete all progress on this phone</small></div><button class="iconBtn" onclick="askReset()">'+I.trash+'</button></div>';
 h+=groupBlock('data','Data',b);

 b='';
 b+='<div class="rowItem"><div class="grow"><b>Synapse</b><small>Offline revision for NEET, JEE, Boards and IAT</small></div><span class="badge">v'+esc(BUILD)+'</span></div>';
 b+='<div class="rowItem" onclick="openAbout()"><div class="grow"><b>About this build</b><small>Version, storage and credits</small></div><div class="chev">'+I.arrow+'</div></div>';
 h+=groupBlock('about','About',b);

 h+='<p class="footer">Made for focused, offline study.</p>';
 $('settingsBody').innerHTML=h;
}
function groupBlock(key,title,body){
 return '<div class="group" data-key="'+key+'">'+
  '<div class="groupHead static"><span class="groupTitle">'+esc(title)+'</span></div>'+
  '<div class="groupCard">'+body+'</div></div>';
}
function setTheme(t){S.prefs.theme=t;store();paint();drawSettings();buzz();}
function setAccent(a){S.prefs.accent=a;store();paint();drawSettings();buzz();}
function setGlassOp(v){S.prefs.glassOp=+v;store();paint();const el=$('glassVal');if(el)el.textContent=v+'%';}
function setFont(v){S.prefs.font=+v;store();paint();const el=$('fontVal');if(el)el.textContent=v+'px';}
function stepTarget(n){S.daily.target=Math.max(1,Math.min(20,(S.daily.target||3)+n));store();drawSettings();buzz(6);}
function setGoal(g){
 S.profile.goal=g;store();
 if(!subjects().includes(cur.sub))cur.sub=subjects()[0];
 drawSettings();toast('Target set to '+goalNameOf(g));buzz();
}
function setBoardClass(c){S.profile.cls=c;store();drawSettings();buzz();}
function setStream(s){S.profile.stream=s;store();drawSettings();buzz();}
function saveName(){const el=$('setName');const v=el?el.value.trim():'';if(!v){toast('Enter a name');return;}S.profile.name=v;store();drawSettings();toast('Name saved');}

/* ---------- date, backup, restore ---------- */
function openDateSheet(){
 if(menuOpen)closeMenu();
 const presets=examPresets(S.profile.goal);
 let h='<h2>Exam date</h2><p class="muted small">The home screen counts down to this date.</p>';
 h+='<div class="chipRow" style="margin-bottom:12px">'+presets.map(x=>'<button class="chipBtn" onclick="setDateField(\''+x[1]+'\')">'+esc(x[0])+'</button>').join('')+'</div>';
 h+='<div class="card"><p class="eyebrow">Exact date</p><input type="date" id="dateInput" value="'+(S.profile.exam||today())+'"></div>';
 h+='<button class="primary big" onclick="saveDate()">Save date</button>';
 openSheet(h);
}
function setDateField(d){const el=$('dateInput');if(el)el.value=d;buzz(6);}
function saveDate(){
 const el=$('dateInput');const v=el?el.value:'';
 if(!v){toast('Choose a date');return;}
 S.profile.exam=v;store();closeSheet();drawHome();toast('Exam date saved');
}
function openBackup(){
 openSheet('<h2>Backup</h2><p class="muted small">Copy this text somewhere safe. It contains all progress on this phone.</p><textarea class="backupText" id="backupText" readonly onclick="this.select()">'+esc(JSON.stringify(S))+'</textarea><button class="primary big" onclick="copyBackup()">Copy backup</button>');
}
function copyBackup(){
 const t=$('backupText');if(!t)return;t.select();
 try{document.execCommand('copy');}catch(e){}
 if(navigator.clipboard)navigator.clipboard.writeText(t.value).catch(function(){});
 toast('Backup copied');
}
function openRestore(){
 openSheet('<h2>Restore</h2><p class="muted small">Paste a backup text below. This replaces current progress.</p><textarea class="backupText" id="restoreText" placeholder="Paste backup text here"></textarea><button class="primary big" onclick="doRestore()">Restore backup</button>');
}
function doRestore(){
 const el=$('restoreText');if(!el)return;
 try{
  const n=migrate(JSON.parse(el.value));
  S=n;store();paint();bootDay();closeSheet();goTab('home');toast('Backup restored');
 }catch(e){toast('That backup text is not valid');}
}
function askReset(){
 confirmSheet('Reset everything?','All progress, tests and settings on this phone will be deleted. This cannot be undone.',function(){
  try{localStorage.removeItem(KEY);}catch(e){}
  location.reload();
 });
}
function openAbout(){
 if(menuOpen)closeMenu();
 openSheet('<h2>About Synapse</h2><p class="muted small">Version '+esc(BUILD)+' · save schema '+SCHEMA+'</p><div class="card"><p>Synapse is an offline revision app for Class 11 and 12 Physics, Chemistry, Biology and Maths, built around NEET, JEE, Boards and IAT.</p><p class="muted small">Your progress is stored only on this phone. The app works without internet once installed.</p></div><button class="primary big" onclick="closeSheet()">Close</button>');
}

/* ---------- drawer ---------- */
function openMenu(){
 drawMenu();
 $('menu').classList.add('open');$('shade').classList.add('open');
 $('menu').setAttribute('aria-hidden','false');menuOpen=true;buzz();
}
function closeMenu(){
 $('menu').classList.remove('open');$('shade').classList.remove('open');
 $('menu').setAttribute('aria-hidden','true');menuOpen=false;
}
function donut(pct,size){
 const r=26,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(100,pct))/100);
 return '<svg width="'+(size||72)+'" height="'+(size||72)+'" viewBox="0 0 64 64"><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--surface2)" stroke-width="8"/><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text)">'+pct+'%</text></svg>';
}
function drawMenu(){
 const n=daysLeft(),pct=overallPct();
 let h='<div class="drawerTop"><img class="brandLogo" src="img/logo.png" alt="Synapse" onerror="this.style.display=\'none\'"><button class="iconBtn" onclick="closeMenu()">'+I.close+'</button></div>';
 h+='<div class="profileCard"><div class="avatar">'+esc((S.profile.name||'S').charAt(0).toUpperCase())+'</div><div><h2>'+esc(S.profile.name||'Student')+'</h2><p>'+esc(goalLine())+'</p></div></div>';
 h+='<div class="card countdown"><div class="countRow"><div><p class="eyebrow">Countdown</p><div class="bigNum" style="font-size:2.2rem">'+(n>=0?n:0)+'</div><p class="muted small">days left</p></div><button class="dateChip" onclick="openDateSheet()">'+I.cal+' '+esc(pretty(S.profile.exam))+'</button></div><div class="bar"><i style="width:'+Math.max(3,Math.min(100,100-n/365*100))+'%"></i></div><p class="muted small" style="margin:8px 0 0">'+esc(mdText(n))+'</p></div>';
 h+='<div class="statGrid"><div class="stat"><p class="eyebrow">Streak</p><b>'+(S.streak.count||1)+'</b><span>days</span></div><div class="stat"><p class="eyebrow">Opened</p><b>'+openedCount()+'</b><span>chapters</span></div><div class="stat"><p class="eyebrow">Overall</p><b>'+pct+'%</b><span>progress</span></div></div>';
 const done=S.today.chapters||0,target=S.daily.target||3;
 h+='<div class="card"><div class="rowBetween"><div><p class="eyebrow">Today</p><b>'+done+' / '+target+' chapters</b></div><span class="chip">'+(S.today.questions||0)+' Qs</span></div><div class="bar"><i style="width:'+Math.min(100,done/target*100)+'%"></i></div></div>';
 h+=activityGraph();
 h+='<div class="donutWrap">'+donut(pct,78)+'<div class="bars">';
 subjects().forEach(k=>{const p=subjectPct(k);h+='<div class="barRow"><b>'+esc(subjectName(k))+'</b><span class="barTrack"><i class="barFill" style="width:'+p+'%"></i></span><span>'+p+'%</span></div>';});
 h+='</div></div>';
 h+='<div class="drawerLinks">';
 h+=menuLink('sparkle','Mentor','Offline AI study partner','goTab(\'mentor\')');
 h+=menuLink('refresh','Revisit','Wrong answers, next day','openRevisit()');
 h+=menuLink('formula','Formula vault','Every formula in one place','openVault()');
 h+=menuLink('test','Practice','Build a mixed test','goTab(\'practice\')');
 h+=menuLink('chart','Chapters','Browse the syllabus','goTab(\'chapters\')');
 h+='</div>';
 h+='<p class="footer">Synapse v'+esc(BUILD)+'</p>';
 $('menuBody').innerHTML=h;
}
function menuLink(icon,title,sub,fn){
 return '<button onclick="'+fn+'">'+I[icon]+'<span><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></span></button>';
}

/* ---------- sheet, toast, feedback ---------- */
function openSheet(html){
 $('sheetBody').innerHTML=html;
 const sh=document.querySelector('#sheetWrap .sheet');
 if(sh)sh.scrollTop=0;
 $('sheetWrap').classList.add('open');
 sheetOpen=true;
}
function closeSheet(){$('sheetWrap').classList.remove('open');sheetOpen=false;pending=null;}
function confirmSheet(title,body,fn){
 pending=fn;
 openSheet('<h2>'+esc(title)+'</h2><p class="muted">'+esc(body)+'</p><div class="grid2"><button class="ghost" onclick="closeSheet()">Cancel</button><button class="primary" onclick="runConfirm()">Confirm</button></div>');
}
function runConfirm(){const fn=pending;pending=null;closeSheet();if(fn)fn();}
function toast(t){const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('show');clearTimeout(window._tt);window._tt=setTimeout(()=>el.classList.remove('show'),2200);}
function buzz(ms){
 if(!S||S.prefs.haptics!=='on')return;
 try{const h=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;if(h&&h.impact){h.impact({style:(ms||8)>=24?'MEDIUM':'LIGHT'});return;}}catch(e){}
 try{if(navigator.vibrate)navigator.vibrate(ms||8);}catch(e){}
}
let AC=null;
function tickSound(){
 if(!S||S.prefs.sound!=='on')return;
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const o=AC.createOscillator(),g=AC.createGain();
  o.type='sine';o.frequency.value=1046;
  g.gain.setValueAtTime(.03,AC.currentTime);
  g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.05);
  o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.06);
 }catch(e){}
}
function fillIcons(root){
 (root||document).querySelectorAll('[data-ic],[data-icon]').forEach(el=>{
  const k=el.getAttribute('data-ic')||el.getAttribute('data-icon');
  if(I[k])el.innerHTML=I[k];
 });
}

/* ---------- dock ---------- */
let dockState={active:false,index:0,moved:false,startX:0,justDragged:false};
function initDock(){
 const dock=$('dock');
 if(!dock||dock.dataset.ready==='1')return;
 dock.dataset.ready='1';
 let pill=dock.querySelector('.dockPill');
 if(!pill){pill=document.createElement('span');pill.className='dockPill';pill.id='dockPill';dock.insertBefore(pill,dock.firstChild);}
 const buttons=Array.prototype.slice.call(dock.querySelectorAll('button[data-tab]'));
 function points(){
  const dr=dock.getBoundingClientRect();
  return buttons.map(function(b){
   const r=b.getBoundingClientRect();
   return {b:b,left:r.left-dr.left,width:r.width,cx:r.left+r.width/2-dr.left};
  });
 }
 function paint(x){
  const pts=points();
  let nearest=0,best=1e9;
  pts.forEach(function(o,i){const d=Math.abs(o.cx-x);if(d<best){best=d;nearest=i;}});
  const target=pts[nearest];
  if(target&&target.width){pill.style.width=target.width+'px';pill.style.transform='translateX('+(target.left-6)+'px)';}
  pts.forEach(function(o,i){
   const d=Math.abs(o.cx-x)/(o.width*1.15||1);
   const k=Math.max(0,1-d);
   const lift=(-7*k).toFixed(2);
   const sc=(1+.18*k).toFixed(3);
   o.b.style.transform='translateY('+lift+'px) scale('+sc+')';
   o.b.classList.toggle('near',i===nearest);
  });
  return nearest;
 }
 function reset(){
  buttons.forEach(function(b){b.style.transform='';b.classList.remove('near');});
  const btn=dock.querySelector('button.active')||buttons[0];
  if(btn){
   const pts=points();
   const i=buttons.indexOf(btn);
   if(pts[i]){pill.style.width=pts[i].width+'px';pill.style.transform='translateX('+(pts[i].left-6)+'px)';}
  }
 }
 dock.addEventListener('pointerdown',function(e){
  if(e.isPrimary===false)return;
  dockState.active=true;dockState.moved=false;dockState.startX=e.clientX;
  dock.classList.add('dragging');
  try{dock.setPointerCapture(e.pointerId);}catch(err){}
  dockState.index=paint(e.clientX-dock.getBoundingClientRect().left);
 });
 dock.addEventListener('pointermove',function(e){
  if(!dockState.active)return;
  if(Math.abs(e.clientX-dockState.startX)>6)dockState.moved=true;
  dockState.index=paint(e.clientX-dock.getBoundingClientRect().left);
  e.preventDefault();
 },{passive:false});
 function end(e){
  if(!dockState.active)return;
  dockState.active=false;dock.classList.remove('dragging');
  const i=dockState.index;reset();
  if(dockState.moved&&buttons[i]){
   dockState.justDragged=true;
   setTimeout(function(){dockState.justDragged=false;},350);
   const tab=buttons[i].getAttribute('data-tab');
   if(tab)goTab(tab);
  }
 }
 dock.addEventListener('pointerup',end);
 dock.addEventListener('pointercancel',end);
 dock.addEventListener('click',function(e){
  if(dockState.justDragged){dockState.justDragged=false;e.preventDefault();e.stopPropagation();}
 },true);
 window.addEventListener('resize',function(){setTimeout(reset,60);});
 setTimeout(reset,80);
}
function syncDock(){
 const dock=$('dock');if(!dock)return;
 const pill=dock.querySelector('.dockPill');if(!pill)return;
 const btn=dock.querySelector('button.active')||dock.querySelector('button[data-tab]');if(!btn)return;
 const dr=dock.getBoundingClientRect(),br=btn.getBoundingClientRect();
 if(!br.width)return;
 pill.style.width=br.width+'px';
 pill.style.transform='translateX('+(br.left-dr.left-6)+'px)';
}

/* ---------- boot ---------- */
function initBack(){
 let native=false;
 try{native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());}catch(e){}
 if(native){
  try{
   const A=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
   if(A&&A.addListener)A.addListener('backButton',()=>back());
  }catch(e){}
  return;
 }
 document.addEventListener('backbutton',e=>{e.preventDefault();back();},false);
 try{
  history.pushState({synapse:1},'');
  window.addEventListener('popstate',()=>{history.pushState({synapse:1},'');back();});
 }catch(e){}
}
async function init(){
 fillIcons(document);
 paint();bootDay();
 initDock();
 await loadIndex();
 fetch('build.txt').then(r=>r.ok?r.text():'').then(t=>{if(t)BUILD=t.trim();}).catch(()=>{});
 initBack();
 const sp0=$('splash');
 if(sp0){const im=sp0.querySelector('img');if(im)im.onerror=()=>{im.style.display='none';};}
 document.addEventListener('pointerdown',e=>{
  const t=e.target.closest('button,.tap,.option,.calDay,.chipBtn,.swatch,.groupHead');
  if(t&&!t.disabled){buzz(6);tickSound();}
 },{passive:true});
 setTimeout(()=>{
  const sp=$('splash');
  if(sp){sp.classList.add('gone');setTimeout(()=>{if(sp)sp.remove();},400);}
  if(S.done&&S.profile.goal){goTab('home');}
  else{show('onboard');ob.step=1;drawOnboard();}
 },900);
}
init();
'use strict';
/* Synapse Wave Optics hero modes and the on-device mentor */

let sim={tab:'ydse',lam:589,d:.50,D:1.00,theta:30};
let lab=null;
let mentorBusy=false;

function isHeroChapter(){
 return !!(cur&&cur.sub==='physics'&&cur.cls==='12'&&cur.ch&&cur.ch.id==='wave-optics');
}

/* ---------- play: interactive simulations ---------- */
function drawPlay(){
 if(!isHeroChapter()){drawComing('play');return;}
 $('modeTop').innerHTML=topBar(true,'Play','Wave Optics · live simulation');
 let h='<div class="segmented"><button class="'+(sim.tab==='ydse'?'active':'')+'" onclick="simTab(\'ydse\')">Double slit</button><button class="'+(sim.tab==='malus'?'active':'')+'" onclick="simTab(\'malus\')">Polarisation</button></div>';
 h+='<div id="simBox"></div>';
 $('modeBody').innerHTML=h;
 simFrame();
}
function simTab(t){sim.tab=t;simFrame();buzz(6);}
function simFrame(){
 const box=$('simBox');if(!box)return;
 if(sim.tab==='ydse'){
  box.innerHTML=
   '<div class="card simPanel"><p class="eyebrow">Young\'s double slit</p><h2>Fringe pattern</h2>'+
   '<div id="ydseArt"></div>'+
   '<div class="simSliders">'+
    simSlider('Wavelength','lam',400,700,5,'nm')+
    simSlider('Slit separation','d',0.10,1.00,0.01,'mm')+
    simSlider('Screen distance','D',0.50,2.50,0.05,'m')+
   '</div>'+
   '<div id="ydseOut"></div></div>'+
   '<div class="card"><p class="eyebrow">What to notice</p><p class="muted small" style="margin:0">Wider slits make fringes narrower. A longer screen spreads them out. Red light gives wider fringes than violet. The pattern stays centred, so the middle is always bright.</p></div>';
  simPaint();
 }else{
  box.innerHTML=
   '<div class="card simPanel"><p class="eyebrow">Malus\'s law</p><h2>Polaroid analyser</h2>'+
   '<div id="malusArt"></div>'+
   '<div class="simSliders">'+
    simSlider('Analyser angle','theta',0,90,1,'deg')+
   '</div>'+
   '<div id="malusOut"></div></div>'+
   '<div class="card"><p class="eyebrow">What to notice</p><p class="muted small" style="margin:0">Unpolarised light loses half its intensity at the first polaroid. Turning the analyser by 90 degrees blocks the rest. The transmitted intensity follows cos squared of the angle between the two axes.</p></div>';
  simPaint();
 }
}
function simSlider(label,key,min,max,step,unit){
 return '<label class="simSlider"><span><b>'+esc(label)+'</b><em id="simv-'+key+'">'+sim[key]+' '+unit+'</em></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+sim[key]+'" oninput="simSet(\''+key+'\',this.value)"></label>';
}
function simSet(key,v){
 sim[key]=+v;
 const el=$('simv-'+key);
 if(el){
  const unit=key==='lam'?'nm':key==='d'?'mm':key==='D'?'m':'deg';
  el.textContent=(key==='theta'?Math.round(sim[key]):sim[key])+' '+unit;
 }
 simPaint();
}
function betaMm(){return sim.lam*sim.D/sim.d/1000;}
function simPaint(){
 if(sim.tab==='ydse'){const a=$('ydseArt'),o=$('ydseOut');if(a)a.innerHTML=ydseArt();if(o)o.innerHTML=ydseOut();}
 else{const a=$('malusArt'),o=$('malusOut');if(a)a.innerHTML=malusArt();if(o)o.innerHTML=malusOut();}
}
function ydseArt(){
 const b=betaMm(),n=500,w=320,span=20;
 let rects='';
 for(let i=0;i<n;i++){
  const x=(i/(n-1)-.5)*span;
  const inten=Math.pow(Math.cos(Math.PI*x/b),2);
  rects+='<rect x="'+(i*w/n).toFixed(2)+'" y="0" width="'+(w/n+.7).toFixed(2)+'" height="68" fill="var(--accent)" opacity="'+(.06+.94*inten).toFixed(2)+'"/>';
 }
 let path='';
 for(let i=0;i<=160;i++){
  const x=(i/160-.5)*span;
  const inten=Math.pow(Math.cos(Math.PI*x/b),2);
  path+=(i?'L':'M')+(i*w/160).toFixed(1)+' '+(124-38*inten).toFixed(1);
 }
 return '<svg class="simSvg" viewBox="0 0 320 132" preserveAspectRatio="none" aria-label="Double slit fringe pattern">'+
  '<rect x="0" y="0" width="320" height="132" rx="10" fill="#05080E"/>'+rects+
  '<path d="'+path+'" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity=".8"/>'+
  '<line x1="0" y1="69" x2="320" y2="69" stroke="#FFFFFF" stroke-opacity=".12"/>'+
  '</svg><div class="simScale"><span>-10 mm</span><span>centre</span><span>+10 mm</span></div>';
}
function ydseOut(){
 const b=betaMm();
 const deg=sim.lam/sim.d*1e-6*180/Math.PI;
 return '<div class="simReadout">'+
  '<div><p class="eyebrow">Fringe width</p><b>'+fmtNum(b,3)+' mm</b></div>'+
  '<div><p class="eyebrow">Angular width</p><b>'+fmtNum(deg,4)+' deg</b></div>'+
  '<div><p class="eyebrow">5th bright</p><b>'+fmtNum(5*b,2)+' mm</b></div>'+
  '</div><p class="muted small" style="margin:10px 0 0">Fringe width uses beta = lambda D / d. This screen shows about 20 mm across.</p>';
}
function malusArt(){
 const t=sim.theta*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 const pass=Math.pow(c,2);
 let waves='';
 for(let k=0;k<3;k++){
  let p='';
  const y=34+k*18;
  for(let i=0;i<=60;i++){p+=(i?'L':'M')+(i*1.1+8).toFixed(1)+' '+(y+Math.sin(i/3.4)*4).toFixed(1);}
  waves+='<path d="'+p+'" fill="none" stroke="var(--accent)" stroke-width="1.4" opacity=".75"/>';
 }
 const ax=190,ay=58,len=30;
 return '<svg class="simSvg" viewBox="0 0 320 132" preserveAspectRatio="none" aria-label="Malus law polaroids">'+
  '<rect x="0" y="0" width="320" height="132" rx="10" fill="#05080E"/>'+waves+
  '<rect x="78" y="20" width="9" height="78" rx="4" fill="#9FB3D9" opacity=".7"/>'+
  '<rect x="'+(ax-4)+'" y="20" width="8" height="78" rx="4" fill="#9FB3D9" opacity=".7"/>'+
  '<line x1="'+(ax-len*c)+'" y1="'+(ay-len*s)+'" x2="'+(ax+len*c)+'" y2="'+(ay+len*s)+'" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>'+
  '<circle cx="'+ax+'" cy="'+ay+'" r="4" fill="var(--accent)"/>'+
  '<path d="M236 58h56M284 52l8 6-8 6" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" opacity="'+(0.2+0.8*pass).toFixed(2)+'"/>'+
  '<text x="82" y="116" fill="#9FB3D9" font-size="8">first polaroid</text>'+
  '<text x="182" y="116" fill="#9FB3D9" font-size="8">analyser</text>'+
  '<text x="250" y="116" fill="#9FB3D9" font-size="8">out</text>'+
  '</svg>';
}
function malusOut(){
 const c=Math.pow(Math.cos(sim.theta*Math.PI/180),2);
 return '<div class="simReadout">'+
  '<div><p class="eyebrow">After first</p><b>'+fmtNum(50,1)+'%</b></div>'+
  '<div><p class="eyebrow">cos squared</p><b>'+fmtNum(c,3)+'</b></div>'+
  '<div><p class="eyebrow">Transmitted</p><b>'+fmtNum(50*c,1)+'%</b></div>'+
  '</div><div class="bar" style="margin-top:12px"><i style="width:'+(50*c).toFixed(1)+'%"></i></div>'+
  '<p class="muted small" style="margin:10px 0 0">With unpolarised light of intensity I0: I = (I0 / 2) cos squared theta. At 60 degrees only one eighth gets through.</p>';
}
function fmtNum(v,d){
 d=d==null?2:d;
 if(!isFinite(v))return '-';
 return (Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace(/\.?0+$/,'');
}

/* ---------- lab: guided experiment ---------- */
const LAB_STEPS=[
 {q:'In a double slit experiment, lambda = 600 nm, d = 0.40 mm and D = 1.20 m. What is the fringe width?',
  opts:['0.90 mm','1.80 mm','2.40 mm','3.60 mm'],a:1,
  why:'beta = lambda D / d = (600 x 10^-9 x 1.20) / (0.40 x 10^-3) = 1.8 x 10^-3 m = 1.80 mm.'},
 {q:'The screen distance D is doubled and everything else stays the same. What happens to the fringe width?',
  opts:['It doubles','It halves','It stays the same','It becomes four times larger'],a:0,
  why:'beta is directly proportional to D. Doubling D doubles the spacing between fringes. The pattern spreads out but the central fringe stays bright.'},
 {q:'You measure a fringe width of 1.20 mm with d = 0.50 mm and D = 1.00 m. What is the wavelength?',
  opts:['480 nm','600 nm','720 nm','750 nm'],a:1,
  why:'lambda = beta d / D = (1.20 x 10^-3 x 0.50 x 10^-3) / 1.00 = 6.0 x 10^-7 m = 600 nm.'},
 {q:'Unpolarised light of intensity I0 passes through a polaroid and then an analyser at 60 degrees. What intensity emerges?',
  opts:['I0 / 2','I0 / 4','I0 / 8','Zero'],a:2,
  why:'The first polaroid transmits I0/2. Malus\'s law then gives (I0/2) cos squared 60 = (I0/2)(1/4) = I0/8.'}
];
function drawLab(){
 if(!isHeroChapter()){drawComing('lab');return;}
 if(!lab)lab={i:0,state:'ask',pick:-1};
 $('modeTop').innerHTML=topBar(true,'Lab','Wave Optics · guided experiment');
 if(lab.i>=LAB_STEPS.length){drawLabDone();return;}
 const s=LAB_STEPS[lab.i];
 let h='<div class="card labHead"><div class="rowBetween"><div><p class="eyebrow">Step '+(lab.i+1)+' of '+LAB_STEPS.length+'</p><h2>Measurement bench</h2></div><span class="badge">'+(lab.i<3?'optics':'polarisation')+'</span></div><div class="bar" style="margin-top:10px"><i style="width:'+(lab.i/LAB_STEPS.length*100)+'%"></i></div></div>';
 if(lab.i<3)h+='<div class="card">'+labBench()+'</div>';
 h+='<div class="card"><h2 style="margin-bottom:12px">'+esc(s.q)+'</h2><div class="labOpts">';
 s.opts.forEach((o,i)=>{
  let cls='option';
  if(lab.state!=='ask'){if(i===s.a)cls+=' correct';else if(i===lab.pick&&i!==s.a)cls+=' wrong';}
  h+='<button class="'+cls+'" '+(lab.state!=='ask'?'disabled':'')+' onclick="labPick('+i+')"><b>'+String.fromCharCode(65+i)+'.</b> '+esc(o)+'</button>';
 });
 h+='</div></div>';
 if(lab.state==='right')h+='<div class="card feedback ok"><p class="eyebrow">Correct</p><p>'+esc(s.why)+'</p><button class="primary small" onclick="labNext()">'+(lab.i+1>=LAB_STEPS.length?'Finish lab':'Next step')+'</button></div>';
 else if(lab.state==='wrong')h+='<div class="card feedback bad"><p class="eyebrow">Not yet</p><p>Check the relation beta = lambda D / d. Rearrange it for the quantity you need, then try again.</p><button class="ghost small" onclick="labRetry()">Try again</button></div>';
 $('modeBody').innerHTML=h;
}
function labBench(){
 return '<svg class="simSvg" viewBox="0 0 320 96" preserveAspectRatio="none" aria-label="Double slit bench">'+
  '<rect x="0" y="0" width="320" height="96" rx="10" fill="#05080E"/>'+
  '<circle cx="24" cy="48" r="9" fill="var(--accent)" opacity=".8"/>'+
  '<path d="M33 48h62" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 4"/>'+
  '<rect x="98" y="14" width="7" height="68" rx="3" fill="#9FB3D9" opacity=".8"/>'+
  '<rect x="96" y="36" width="11" height="5" rx="2" fill="#05080E"/>'+
  '<rect x="96" y="55" width="11" height="5" rx="2" fill="#05080E"/>'+
  '<path d="M108 40l54 8M108 58l54-8M108 48h62" stroke="var(--accent)" stroke-width="1.1" opacity=".65"/>'+
  '<rect x="196" y="10" width="8" height="76" rx="3" fill="#9FB3D9" opacity=".8"/>'+
  '<path d="M206 22h96M206 38h96M206 54h96M206 70h96" stroke="var(--accent)" stroke-width="2" opacity=".45"/>'+
  '<text x="92" y="8" fill="#9FB3D9" font-size="8">slits</text>'+
  '<text x="186" y="8" fill="#9FB3D9" font-size="8">screen</text>'+
  '</svg>';
}
function labPick(i){
 if(!lab||lab.state!=='ask')return;
 const s=LAB_STEPS[lab.i];
 lab.pick=i;
 lab.state=i===s.a?'right':'wrong';
 buzz(i===s.a?10:22);
 drawLab();
}
function labRetry(){lab.state='ask';lab.pick=-1;drawLab();buzz(6);}
function labNext(){
 if(!lab)return;
 lab.i++;lab.state='ask';lab.pick=-1;
 if(lab.i>=LAB_STEPS.length){
  const k=chapterKey(cur.sub,cur.cls,cur.ch);
  const p=ensure(k);
  p.lab={done:true,date:today()};
  store();toast('Lab complete');
 }
 drawLab();buzz(8);
}
function labRestart(){lab={i:0,state:'ask',pick:-1};drawLab();buzz(6);}
function drawLabDone(){
 const k=chapterKey(cur.sub,cur.cls,cur.ch);
 const p=ensure(k);
 const when=p.lab&&p.lab.date?pretty(p.lab.date):'today';
 $('modeBody').innerHTML='<div class="card scoreHero"><div class="orb">'+I.check+'</div><h2>Lab complete</h2><p class="muted">Four checks done on '+esc(when)+'.</p><span class="badge">Finished</span></div>'+
  '<div class="card"><p class="eyebrow">What you practised</p><div class="feature">'+I.check+'<span>Using beta = lambda D / d in both directions</span></div><div class="feature">'+I.check+'<span>Predicting how the pattern changes with D</span></div><div class="feature">'+I.check+'<span>Recovering wavelength from a measured fringe width</span></div><div class="feature">'+I.check+'<span>Applying Malus\'s law after a polariser</span></div></div>'+
  '<div class="grid2"><button class="ghost" onclick="labRestart()">Run again</button><button class="primary" onclick="back()">Done</button></div>';
}

/* ---------- mentor ---------- */
const AI_MODEL = {
 name:'Qwen 3.5 2B (Q4_K_M)',
 file:'Qwen3.5-2B-Instruct-Q4_K_M.gguf',
 // Official model page/download source (user can pick the exact Q4_K_M file)
 page:'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-Instruct-GGUF',
 url:'https://huggingface.co/bartowski/Qwen_Qwen3.5-2B-Instruct-GGUF/resolve/main/Qwen_Qwen3.5-2B-Instruct-Q4_K_M.gguf',
 size:'~1.6 GB',
 note:'Optional on-device AI model for Mentor.'
};
function ensureAi(){ if(!S.ai||typeof S.ai!=='object') S.ai={enabled:false,downloaded:false,installed:false,model:AI_MODEL.name}; return S.ai; }
function drawMentor(){
 if(!S.mentor)S.mentor=[];
 const ai=ensureAi();
 $('mentorTop').innerHTML=pageHead('Mentor','On-device study partner');
 let h='';
 h+='<div class="card mentorHero"><div class="orb">'+I.sparkle+'</div><p class="eyebrow">Synapse Mentor</p><h2>Ask your study mentor</h2><p class="muted small">Works offline from your chapter notes and progress. You can also download an optional on-device AI model for smarter answers, study advice, and question practice.</p><span class="badge">'+(ai.downloaded?'AI model saved':'Offline notes')+'</span></div>';
 h+='<div class="card"><div class="rowBetween" style="gap:12px"><div style="min-width:0"><p class="eyebrow">Offline AI model (optional)</p><b>'+esc(AI_MODEL.name)+'</b><p class="muted small" style="margin:4px 0 0">'+esc(AI_MODEL.size)+' · Q4_K_M · runs on phone (no account). '+(ai.downloaded?'Marked as downloaded.':'Not downloaded.')+'</p></div><button class="primary small" onclick="openAiModelSheet()">'+(ai.downloaded?'Manage':'Download')+'</button></div>';
 h+='<div class="rowItem" style="padding:12px 0 0;margin-top:10px;border-top:1px solid var(--line);border-bottom:0"><div class="grow"><b>Use AI model when available</b><small>Mentor uses your notes now; this enables AI mode when the model is installed.</small></div><button class="switch" data-on="'+(ai.enabled?'1':'0')+'" onclick="toggleAiEnabled()"></button></div>';
 h+='<p class="muted small" style="margin:10px 0 0">The mentor can use your app data (goal, exam date, progress, weak chapters, chapter notes) to give study advice and create practice questions.</p></div>';
 h+='<div class="promptChips">'+['Explain wave optics','What should I revise?','Show formulas','Quiz me'].map(x=>'<button class="chipBtn" onclick="mentorPrompt(\''+esc(x)+'\')">'+esc(x)+'</button>').join('')+'</div>';
 h+='<div class="chatList" id="chatList">'+mentorMessages()+'</div>';
 h+='<div class="mentorBar"><input id="mentorInput" placeholder="Ask about any chapter..." maxlength="220" autocomplete="off" onkeydown="if(event.key===\'Enter\')askMentor()"><button class="sendBtn" aria-label="Send" onclick="askMentor()">'+I.send+'</button></div>';
 h+='<p class="footer">Mentor works offline from your notes. Optional AI model: '+esc(AI_MODEL.name)+'.</p>';
 $('mentorBody').innerHTML=h;
 scrollChat();
}
function mentorMessages(){
 const list=S.mentor||[];
 let h='';
 if(!list.length)h+=bubbleHtml({r:'m',t:'Hello '+(S.profile.name||'there')+'. Ask me to explain a topic, list formulas, suggest what to revise, or start a test. I work from the notes already on this phone.'});
 list.forEach(m=>{h+=bubbleHtml(m);});
 if(mentorBusy)h+=bubbleHtml({r:'m',t:'Checking your notes...'});
 return h;
}
function bubbleHtml(m){
 let h='<div class="bubbleRow '+(m.r==='u'?'me':'ai')+'"><div class="bubble">'+esc(m.t).replace(/\n/g,'<br>');
 if(m.a&&m.a.fn)h+='<button class="ghost small bubbleBtn" onclick="'+m.a.fn+'">'+esc(m.a.label)+'</button>';
 return h+'</div></div>';
}
function scrollChat(){const c=$('chatList');if(c)c.scrollTop=c.scrollHeight;}
function paintChat(){const c=$('chatList');if(!c)return;c.innerHTML=mentorMessages();scrollChat();}
function pushMentor(role,text,action){
 S.mentor=S.mentor||[];
 S.mentor.push({r:role,t:text,a:action||null});
 S.mentor=S.mentor.slice(-40);
 store();
}
function mentorPrompt(text){
 const inp=$('mentorInput');
 if(inp)inp.value=text;
 askMentor();
}

function toggleAiEnabled(){
 const ai=ensureAi();
 ai.enabled=!ai.enabled;
 store();
 drawMentor();
 toast(ai.enabled?'AI model mode enabled':'AI model mode turned off');
}
function downloadAiModel(){ openAiModelSheet(); }
function openAiModelSheet(){
 const ai=ensureAi();
 let h='<h2>'+esc(AI_MODEL.name)+'</h2>';
 h+='<p class="muted small">Optional offline model for Mentor. It is not required for Synapse to work.</p>';
 h+='<div class="card" style="margin-top:10px"><p class="eyebrow">Model</p><b>'+esc(AI_MODEL.name)+'</b><p class="muted small" style="margin:6px 0 0">Format: GGUF (Q4_K_M) · Size: '+esc(AI_MODEL.size)+'</p><p class="muted small" style="margin:6px 0 0">Use: study answers, question generation, revision advice using your Synapse progress.</p></div>';
 h+='<div class="card"><p class="eyebrow">How to use</p><p class="muted small" style="margin:0">1. Download the model file (Q4_K_M).<br>2. Keep it on your phone.<br>3. Mark as downloaded here. Full in-app AI chat needs an on-device AI engine build (coming when we add the native AI runtime). For now Mentor works offline from your notes.</p></div>';
 h+='<div class="grid2" style="margin-top:12px"><button class="ghost" onclick="copyAiLink()">Copy link</button><button class="primary" onclick="startAiDownload()">Download</button></div>';
 h+='<div class="grid2" style="margin-top:10px"><button class="ghost" onclick="markAiDownloaded('+(ai.downloaded?'false':'true')+')">'+(ai.downloaded?'Mark not downloaded':'Mark downloaded')+'</button><button class="ghost" onclick="closeSheet()">Close</button></div>';
 h+='<p class="muted small" style="margin-top:12px">Download source: Hugging Face (bartowski GGUF). You can choose the Q4_K_M file from the model page.</p>';
 openSheet(h);
}
function copyAiLink(){
 const txt=AI_MODEL.url;
 try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(()=>toast('Model link copied')); return; } }catch(e){}
 const ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy'); toast('Model link copied');}catch(e){toast('Could not copy');} ta.remove();
}
function startAiDownload(){
 const ai=ensureAi();
 // Open the official model download URL in browser/downloader (works on Android)
 try{
  window.open(AI_MODEL.url,'_blank');
  toast('Download started/opened');
 }catch(e){
  location.href=AI_MODEL.url;
 }
 // leave as not downloaded until user confirms
}
function markAiDownloaded(v){
 const ai=ensureAi();
 ai.downloaded=!!v;
 if(ai.downloaded) ai.enabled=true;
 store();
 closeSheet();
 drawMentor();
 toast(ai.downloaded?'Model marked as downloaded':'Model marked as not downloaded');
}
function mentorContext(){
 const subs=subjects().map(k=>subjectName(k)+': '+subjectPct(k)+'%').join(', ');
 const weak=contentChapters().map(x=>{
  const p=S.progress.chapters[chapterKey(x.sub,x.cls,x.ch)]||{};
  return {title:x.ch.title,sub:subjectName(x.sub),pct:chapterPct(chapterKey(x.sub,x.cls,x.ch)),visits:(p.visits||0)};
 }).filter(x=>x.visits>0).sort((a,b)=>a.pct-b.pct).slice(0,3);
 return {
  name:S.profile.name||'Student', goal:goalName(), exam:pretty(S.profile.exam), days:daysLeft(),
  overall:overallPct(), subjects:subs,
  weak:weak.map(x=>x.title+' ('+x.pct+'%)').join(', ')||'No weak chapter data yet',
  today:(S.today.questions||0)+' questions today'
 };
}
async function askMentor(){
 if(mentorBusy)return;
 const inp=$('mentorInput');
 if(!inp)return;
 const q=(inp.value||'').trim();
 if(!q){toast('Type a question first');return;}
 inp.value='';
 pushMentor('u',q);
 mentorBusy=true;paintChat();
 let res;
 try{res=await mentorRespond(q);}
 catch(e){res={t:'I could not read that from the notes. Try naming a chapter, topic or formula.'};}
 if(typeof res==='string')res={t:res};
 mentorBusy=false;
 pushMentor('m',res.t,res.a||null);
 paintChat();buzz(6);
}
async function mentorRespond(q){
 const raw=q.toLowerCase().trim();
 if(!raw)return {t:'Ask me anything about the chapters in the app.'};
 if(/^(hi|hello|hey|good morning|good evening)\b/.test(raw)){
  const ctx=mentorContext();
  return {t:'Hello '+(S.profile.name||'there')+'. I can help with study advice, chapter explanations, formulas, and quick tests. Goal: '+ctx.goal+' · '+ctx.days+' days left. Weak area: '+ctx.weak+'.'};
 }
 if(/what can you do|how do you work|help me|who are you/.test(raw))return {t:'I am the Synapse Mentor. I use your offline chapter notes and your progress (goal, exam date, weak chapters, questions done) to guide you. I can also prepare a practice test. Optional on-device AI model: '+AI_MODEL.name+' (download from Mentor).'};
 if(/how many days|exam date|countdown|when is my exam/.test(raw)){
  const n=daysLeft();
  return {t:(n>=0?n+' days are left':'The target date has passed')+' before '+goalName()+' on '+pretty(S.profile.exam)+'. '+(n>0?'A steady chapter a day still leaves room for revision.':'Update the date in Settings or the menu if it has changed.'),a:{label:'Open date settings',fn:'openDateSheet()'}};
 }
 if(/what should i (revise|study)|what next|next chapter|study plan|weakest|advice|plan/.test(raw))return mentorNext();
 if(/make|create|generate/.test(raw) && /question|mcq|quiz|test/.test(raw)){
  return {t:'I can make a practice test from the chapters you have. Pick a quick test now, or build a custom one. (When the on-device AI model is connected, Mentor will also generate fresh questions.)',a:{label:'Build a test',fn:'goTab(\'practice\')'}};
 }
 if(/formula|equation|expression/.test(raw)&&!/explain/.test(raw)){
  const f=await mentorFormulas(q);
  if(f)return f;
 }
 const all=contentChapters();
 const titleHit=all.find(x=>raw.includes(x.ch.title.toLowerCase()));
 if(titleHit){
  const t=await loadTopic(titleHit.ch);
  if(t)return chapterOverview(t,titleHit);
 }
 const found=await mentorFind(q);
 if(found)return found;
 if(/quiz|test me|practice|questions/.test(raw))return {t:'A shuffled test is the fastest way to find gaps. Ten questions takes about ten minutes.',a:{label:'Start a 10 question test',fn:'quickPractice(10,0)'}};
 const ctx=mentorContext();
 return {t:'I could not match that to a specific note. You can ask me to explain a chapter, show formulas, suggest what to revise, or make a test.\n\nYour status: '+ctx.goal+' · '+ctx.days+' days left · '+ctx.overall+'% overall · '+ctx.today+'.',a:{label:'Browse chapters',fn:"goTab('chapters')"}};
}
function chapterOverview(t,x){
 const pts=(t.summary&&t.summary.points||[]).slice(0,3);
 let txt=(t.summary&&t.summary.short||'')+'\n\n';
 if(pts.length)txt+=pts.map(p=>p.title+': '+p.text).join('\n\n');
 return {t:txt+'\n\nFrom '+t.chapter+'. Open the chapter for topics, cards and a test.',a:{label:'Open '+t.chapter,fn:"openHub('"+x.sub+"','"+x.cls+"','"+x.ch.id+"')"}};
}
async function mentorFind(q){
 const words=q.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w.length>2&&!MENTOR_STOP.includes(w));
 if(!words.length)return null;
 let best=null;
 for(const x of contentChapters()){
  const t=await loadTopic(x.ch);
  if(!t)continue;
  const check=(title,text,kind)=>{
   const hay=(title+' '+text).toLowerCase();
   let score=0;
   words.forEach(w=>{if(hay.includes(w))score++;if(title.toLowerCase().includes(w))score+=2;});
   if(score>0&&(!best||score>best.score))best={score:score,title:title,text:text,kind:kind,chapter:t.chapter,sub:x.sub,cls:x.cls,ch:x.ch};
  };
  (t.summary&&t.summary.points||[]).forEach(p=>check(p.title,p.text,'summary'));
  (t.topics||[]).forEach(p=>check(p.title,p.body,'topic'));
  (t.formulas||[]).forEach(f=>check(f.name,f.expression+'. '+f.meaning,'formula'));
 }
 if(!best||best.score<2)return null;
 let body=String(best.text||'');
 if(body.length>700)body=body.slice(0,700).replace(/\s+\S*$/,'')+'.';
 return {t:best.title+'\n\n'+body+'\n\nFrom '+best.chapter+' · '+best.kind+'.',a:{label:'Open chapter',fn:"openHub('"+best.sub+"','"+best.cls+"','"+best.ch.id+"')"}};
}
async function mentorFormulas(q){
 const words=q.toLowerCase().replace(/formula|equation|expression|all|the|show|list|of|for|and/g,' ').replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w.length>2);
 let hits=[];
 for(const x of contentChapters()){
  const t=await loadTopic(x.ch);
  if(!t||!t.formulas)continue;
  t.formulas.forEach(f=>{
   const hay=(f.name+' '+f.expression+' '+f.meaning).toLowerCase();
   let score=words.length?words.reduce((a,w)=>a+(hay.includes(w)?1:0),0):1;
   if(score>0)hits.push({f:f,score:score,chapter:t.chapter});
  });
 }
 if(!hits.length)return null;
 hits.sort((a,b)=>b.score-a.score);
 const list=hits.slice(0,6);
 return {t:'Key formulas from the offline notes:\n\n'+list.map(x=>x.f.name+'\n'+x.f.expression+'\n'+x.f.meaning).join('\n\n')+'\n\nFrom '+list[0].chapter+'.',a:{label:'Open formula vault',fn:'openVault()'}};
}
function mentorNext(){
 const list=contentChapters();
 if(!list.length)return {t:'No chapter content is installed yet.'};
 const rows=list.map(x=>{
  const k=chapterKey(x.sub,x.cls,x.ch);
  const p=S.progress.chapters[k];
  return {x:x,pct:chapterPct(k),visits:p?p.visits||0:0};
 });
 const started=rows.filter(r=>r.visits>0&&r.pct<80).sort((a,b)=>a.pct-b.pct);
 const unopened=rows.filter(r=>!r.visits);
 const pick=started[0]||unopened[0]||rows.slice().sort((a,b)=>a.pct-b.pct)[0];
 const reason=started.length?'It is your weakest started chapter.':pick.visits?'It is not finished yet.':'You have not opened it yet.';
 return {t:'Revise '+pick.x.ch.title+' next.\n\n'+subjectName(pick.x.sub)+' · Class '+pick.x.cls+' · '+pick.pct+'% complete.\n'+reason+' A short test will show what is still missing.',a:{label:'Open '+pick.x.ch.title,fn:"openHub('"+pick.x.sub+"','"+pick.x.cls+"','"+pick.x.ch.id+"')"}};
}
const MENTOR_STOP=['the','and','for','are','can','you','should','next','what','which','when','where','why','how','does','with','from','that','this','your','about','explain','tell','give','show','please','study','learn','chapter','topic','prepare','revise','starting','start'];
