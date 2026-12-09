var $=function(id){return document.getElementById(id)};

var SAVE_KEY="synapse.save";
var SCHEMA=4;

var ICONS={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  arrowRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h7M15 7h5"/><circle cx="13" cy="7" r="2"/><path d="M4 12h2M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 17h12M20 17h0"/><circle cx="18" cy="17" r="2"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  sparkle:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.8 6 6.2.6-4.7 4.2 1.4 6.2L12 16.8 6.3 20l1.4-6.2L3 9.6 9.2 9z"/></svg>',
  starFill:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.8 6 6.2.6-4.7 4.2 1.4 6.2L12 16.8 6.3 20l1.4-6.2L3 9.6 9.2 9z"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>',
  refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.5-5.8L20 9"/><path d="M20 4v5h-5"/></svg>',
  formula:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20c-2 0-3-1-3-3V8a3 3 0 0 1 3-3h1"/><path d="M6 12h9"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4V4z"/><path d="M4 16a4 4 0 0 1 4-4h10"/></svg>',
  topics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 14l9 5 9-5"/><path d="M3 10l9 5 9-5"/></svg>',
  cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="13" height="14" rx="2"/><path d="M7 7V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-3"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M7 11v2M6 12h2M15 11h.01M18 13h.01"/></svg>',
  lab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a3 3 0 0 0 3 5h8a3 3 0 0 0 3-5l-5-9V3"/></svg>',
  test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12l3 3 5-6"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 1 4 10.5c-1 1-1.5 2-1.5 3.5h-5c0-1.5-.5-2.5-1.5-3.5A6 6 0 0 1 12 3z"/></svg>'
};

var SUBJ_ICON={
  physics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
  chemistry:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a3 3 0 0 0 3 5h8a3 3 0 0 0 3-5l-5-9V3"/></svg>',
  biology:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c6-2 10-6 16-16"/><path d="M4 20c0-6 2-10 8-12"/><path d="M12 8c6 0 8 2 8 8"/></svg>',
  maths:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8l4-4 4 4M4 8v12M12 4h8M20 4v16h-8"/></svg>'
};

var ACCENTS=["coral","orange","yellow","green","teal","blue","purple"];
var ACCENT_HEX={coral:"#FF8A65",orange:"#FFB454",yellow:"#FFD54F",green:"#7CF3A6",teal:"#7CF3E3",blue:"#7DA7FF",purple:"#B388FF"};

var blankSave={
  schema:SCHEMA, done:false,
  profile:{name:"",goal:"",cls:"12",stream:"pcb",exam:""},
  prefs:{bright:"dark",accent:"teal",glass:"on",glassOp:8,font:16,motion:"on",haptics:"on"},
  daily:{type:"chapters",target:3},
  today:{date:"",chapters:0,questions:0,cards:0,minutes:0},
  streak:{last:"",count:0},
  progress:{chapters:{},answers:{},bookmarks:{}},
  revisit:[],
  meta:{aboutRead:false, accOpen:{profile:true}}
};

function clone(o){return JSON.parse(JSON.stringify(o))}

function migrate(old){
  var n=clone(blankSave);
  if(!old||typeof old!=="object")return n;
  n.done=!!old.done;
  n.profile=Object.assign(n.profile,old.profile||{});
  if(old.prefs){
    n.prefs.bright=old.prefs.bright||n.prefs.bright;
    n.prefs.motion=old.prefs.motion||n.prefs.motion;
    n.prefs.haptics=old.prefs.haptics||n.prefs.haptics;
    if(old.prefs.accent)n.prefs.accent=old.prefs.accent;
    if(old.prefs.glass)n.prefs.glass=old.prefs.glass;
    if(old.prefs.glassOp)n.prefs.glassOp=old.prefs.glassOp;
    if(old.prefs.font){var f=parseInt(old.prefs.font,10);if(f>=13&&f<=22)n.prefs.font=f;}
  }
  n.daily=Object.assign(n.daily,old.daily||{});
  n.today=Object.assign(n.today,old.today||{});
  n.streak=Object.assign(n.streak,old.streak||{});
  n.progress=Object.assign(n.progress,old.progress||{});
  n.progress.chapters=n.progress.chapters||{};
  n.progress.answers=n.progress.answers||{};
  n.progress.bookmarks=n.progress.bookmarks||{};
  n.revisit=old.revisit||[];
  n.meta=Object.assign(n.meta,old.meta||{});
  n.meta.accOpen=n.meta.accOpen||{profile:true};
  n.schema=SCHEMA;
  return n;
}

function loadSave(){
  try{var raw=localStorage.getItem(SAVE_KEY);if(!raw)return clone(blankSave);return migrate(JSON.parse(raw));}
  catch(e){return clone(blankSave);}
}
var S=loadSave();
function store(){localStorage.setItem(SAVE_KEY,JSON.stringify(S));}

var INDEX=null, topicCache={}, current={subject:"",classNo:"",chapter:null,topic:null,mode:""}, testState={questions:[],i:0,score:0}, cardState={cards:[],i:0,show:false};
var navStack=["home"], lastExit=0;

function go(id){
  if(navStack[navStack.length-1]!==id)navStack.push(id);
  show(id);
}
function pushNav(id){ go(id); }
function replaceNav(id){ navStack[navStack.length-1]=id; show(id); }
function back(){
  if($("menu").classList.contains("open")){closeMenu();return;}
  if(document.querySelector(".sheet.open")){document.querySelectorAll(".sheet.open").forEach(function(s){s.classList.remove("open");});return;}
  if(navStack.length>1){navStack.pop();show(navStack[navStack.length-1]);return;}
  if(navStack[0]!=="home"){navStack=["home"];show("home");return;}
  var now=Date.now();
  if(now-lastExit<2000){try{if(window.Capacitor&&window.Capacitor.Plugins.App)window.Capacitor.Plugins.App.exitApp();}catch(e){}return;}
  lastExit=now;
  toast("Press back again to exit");
}
function show(id){
  document.querySelectorAll(".page").forEach(function(p){p.classList.remove("active");});
  var el=$(id);if(el)el.classList.add("active");
  window.scrollTo(0,0);
  if(id==="home")drawHome();
  if(id==="settings")drawSettings();
  if(id==="chapters")drawChapters();
}

function buzz(ms){
  if(!S.prefs||S.prefs.haptics!=="on")return;
  try{var h=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;if(h&&h.impact){h.impact({style:(ms||8)>=24?"MEDIUM":"LIGHT"});return;}}catch(e){}
  if(navigator.vibrate)navigator.vibrate(ms||10);
}
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");clearTimeout(window._tt);window._tt=setTimeout(function(){$("toast").classList.remove("show");},2200);}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function esc(s){return String(s||"").replace(/[<>&]/g,function(c){return{"<":"&lt;",">":"&gt;","&":"&amp;"}[c];});}
function pretty(d){if(!d)return "-";var p=d.split("-");if(p.length!==3)return d;var m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return parseInt(p[2],10)+" "+m[parseInt(p[1],10)-1]+" "+p[0];}

function paint(){
  var h=document.documentElement;
  h.setAttribute("data-bright",S.prefs.bright);
  h.setAttribute("data-accent",S.prefs.accent);
  h.setAttribute("data-glass",S.prefs.glass);
  h.setAttribute("data-motion",S.prefs.motion);
  h.style.setProperty("--font",S.prefs.font+"px");
  h.style.setProperty("--glass-fill",(S.prefs.glassOp/100).toFixed(3));
}

function fillIcons(root){
  (root||document).querySelectorAll("[data-icon]").forEach(function(el){
    var k=el.getAttribute("data-icon");if(ICONS[k])el.innerHTML=ICONS[k];
  });
}

function bootDay(){
  var t=today();
  if(S.today.date!==t)S.today={date:t,chapters:0,questions:0,cards:0,minutes:0};
  if(S.streak.last!==t){
    var y=new Date();y.setDate(y.getDate()-1);
    var yt=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
    S.streak.count=(S.streak.last===yt?(S.streak.count||0)+1:1);
    S.streak.last=t;
  }
  store();
}

function openMenu(){drawMenu();$("menu").classList.add("open");$("shade").classList.add("open");$("menu").setAttribute("aria-hidden","false");buzz();}
function closeMenu(){$("menu").classList.remove("open");$("shade").classList.remove("open");$("menu").setAttribute("aria-hidden","true");}

function step(n){[1,2,3,4].forEach(function(i){$("ob"+i).classList.toggle("hidden",i!==n);$("dot"+i).className=i<=n?"on":"";});}
function pickGoal(g){S.profile.goal=g;if(g==="boards"){drawClassStream();step(2);}else{S.profile.cls="12";step(3);}store();buzz();}
function drawClassStream(){
  pills("classPick",[["11","Class 11"],["12","Class 12"]],S.profile.cls,function(v){S.profile.cls=v;store();drawClassStream();});
  pills("streamPick",[["pcm","PCM"],["pcb","PCB"],["pcmb","PCMB"]],S.profile.stream,function(v){S.profile.stream=v;store();drawClassStream();});
}
function backFromName(){return S.profile.goal==="boards"?2:1;}
function saveName(){var v=$("nameInput").value.trim();if(!v){toast("Enter your name");return;}S.profile.name=v;store();drawPresets();step(4);}
function presetYear(){var d=new Date();return d.getMonth()>=5?d.getFullYear()+1:d.getFullYear();}
function plusMonths(n){var d=new Date();d.setMonth(d.getMonth()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function drawPresets(){
  var y=presetYear(),g=S.profile.goal,arr=[];
  if(g==="neet")arr.push(["NEET "+y,y+"-05-03"]);
  if(g==="jee"){arr.push(["JEE Jan "+y,y+"-01-24"],["JEE Apr "+y,y+"-04-04"],["JEE Adv "+y,y+"-05-24"]);}
  arr.push(["Boards "+y,y+"-02-17"],["In 3 months",plusMonths(3)],["In 6 months",plusMonths(6)]);
  var w=$("presetDates");w.innerHTML="";
  arr.forEach(function(a){var b=document.createElement("button");b.textContent=a[0];if(S.profile.exam===a[1])b.className="on";b.onclick=function(){setExamDate(a[1]);};w.appendChild(b);});
}
function setExamDate(d){
  S.profile.exam=d;
  $("examDateField").textContent=pretty(d);
  var n=daysLeft();
  $("datePreview").textContent=pretty(d)+" · "+(n>=0?n+" days left":"date passed");
  store();drawPresets();buzz();
}
function finishOnboarding(){if(!S.profile.exam){toast("Choose a target date");return;}S.done=true;store();navStack=["home"];show("home");}
function daysLeft(){if(!S.profile.exam)return 0;var a=new Date(today()+"T00:00:00"),b=new Date(S.profile.exam+"T00:00:00");return Math.round((b-a)/86400000);}
function pills(id,list,current,fn){
  var w=$(id);if(!w)return;w.innerHTML="";
  list.forEach(function(x){var b=document.createElement("button");b.textContent=x[1];if(String(current)===String(x[0]))b.className="on";b.onclick=function(){fn(x[0]);buzz(8);};w.appendChild(b);});
}

async function loadIndex(){
  try{var r=await fetch("data/chapters.json");INDEX=await r.json();}
  catch(e){INDEX={subjects:[]};toast("Chapter data missing");}
}
function subjectKeys(){var g=S.profile.goal,s=S.profile.stream;if(g==="jee")return ["physics","chemistry"];if(g==="neet")return ["physics","chemistry","biology"];if(s==="pcm")return ["physics","chemistry","maths"];if(s==="pcmb")return ["physics","chemistry","biology","maths"];return ["physics","chemistry","biology"];}
function classList(){return S.profile.goal==="boards"?[S.profile.cls]:["11","12"];}
function getSubject(k){return (INDEX.subjects||[]).find(function(s){return s.key===k;});}
function getChapters(k,c){var s=getSubject(k);return s&&s.classes&&s.classes[c]?s.classes[c]:[];}
function chapterKey(sub,cls,ch){return sub+"|"+cls+"|"+ch.id;}
function openedCount(){return Object.keys(S.progress.chapters||{}).length;}

function drawHome(){
  var h=new Date().getHours();
  $("greeting").textContent=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
  $("homeName").textContent=S.profile.name||"Student";
  var list=$("subjectList");list.innerHTML="";
  subjectKeys().forEach(function(k){
    var s=getSubject(k);if(!s)return;
    var total=0,opened=0;
    classList().forEach(function(c){var ch=getChapters(k,c);total+=ch.length;ch.forEach(function(x){if(S.progress.chapters[chapterKey(k,c,x)])opened++;});});
    var it=document.createElement("button");it.className="item tap";
    it.innerHTML='<div class="num">'+(SUBJ_ICON[k]||"")+'</div><div style="flex:1"><b>'+esc(s.name)+'</b><span>'+(total?total+" chapters · "+opened+" opened":"Coming later")+'</span></div><span class="chev">'+ICONS.arrowRight+'</span>';
    it.onclick=function(){if(!total)toast("Mathematics comes later");else{current.subject=k;current.classNo=classList()[0];pushNav("chapters");}};
    list.appendChild(it);
  });
  var q=practiceQuestions().length;
  $("practiceText").textContent=q?q+" questions ready":"Open a chapter first.";
  fillIcons($("home"));
}

function drawMenu(){
  $("menuName").textContent=S.profile.name||"Student";
  $("menuGoal").textContent=goalText();
  $("menuDate").textContent=pretty(S.profile.exam);
  var n=daysLeft();
  $("menuDays").textContent=n>0?n:n===0?"Today":"—";
  $("menuBar").style.width=(n>0?Math.max(5,Math.min(100,100-(n/365*100))):100)+"%";
  $("menuStreak").textContent=S.streak.count||1;
  $("menuOpened").textContent=openedCount();
  pills("goalTypeRow",[["chapters","Chapters"],["questions","Qs"],["cards","Cards"],["minutes","Min"]],S.daily.type,function(v){S.daily.type=v;store();drawMenu();});
  $("dailyGoalNum").textContent=S.daily.target;
  var done=S.today[S.daily.type]||0;
  $("dailyGoalText").textContent=done+" / "+S.daily.target+" today";
  $("dailyGoalBar").style.width=Math.min(100,done/S.daily.target*100)+"%";
  fillIcons($("menu"));
}
function goalText(){var g=S.profile.goal||"";if(g==="boards")return "Boards · Class "+S.profile.cls+" · "+S.profile.stream.toUpperCase();return g?g.toUpperCase():"Set your goal";}
function changeDailyGoal(n){S.daily.target=Math.max(1,Math.min(99,(S.daily.target||3)+n));store();drawMenu();buzz(8);}

function drawChapters(){
  var s=getSubject(current.subject);
  var cls=classList();
  $("subjectTitle").textContent=s?s.name:"Subject";
  $("classTabsCard").classList.toggle("hidden",cls.length<2);
  pills("classTabs",cls.map(function(c){return[c,"Class "+c];}),current.classNo,function(v){current.classNo=v;drawChapters();});
  var ch=getChapters(current.subject,current.classNo);
  $("subjectMeta").textContent="Class "+current.classNo+" · "+ch.length+" chapters";
  var w=$("chapterList");w.innerHTML="";
  ch.forEach(function(c,i){
    var k=chapterKey(current.subject,current.classNo,c);
    var opened=!!S.progress.chapters[k];
    var it=document.createElement("button");it.className="item tap";
    it.innerHTML='<div class="num">'+(opened?"✓":(i+1))+'</div><div style="flex:1"><b>'+esc(c.title)+'</b><span>'+(c.path?"Content ready":"Content coming")+'</span></div><span class="chev">'+ICONS.arrowRight+'</span>';
    it.onclick=function(){openChapter(c);};
    w.appendChild(it);
  });
  fillIcons($("chapters"));
}

function openChapter(c){
  current.chapter=c;current.topic=null;
  var k=chapterKey(current.subject,current.classNo,c);
  if(!S.progress.chapters[k]){S.progress.chapters[k]={opened:today(),visits:1};S.today.chapters=(S.today.chapters||0)+1;}
  else S.progress.chapters[k].visits++;
  store();
  $("chapterTitle").textContent=c.title;
  $("chapterMeta").textContent=(getSubject(current.subject)||{}).name+" · Class "+current.classNo;
  drawModes();
  pushNav("hub");
}
function drawModes(){
  var k=current.chapter?chapterKey(current.subject,current.classNo,current.chapter):"";
  $("bmIcon").innerHTML=S.progress.bookmarks[k]?ICONS.starFill:ICONS.star;
  var modes=[["summary","book","Summary","Quick revision"],["topics","topics","Topics","Concept by concept"],["flashcards","cards","Flashcards","Active recall"],["formula","formula","Formulas","All formulas"],["play","play","Play","Game frame"],["lab","lab","Lab","Experiment frame"],["test","test","Test","Objective and subjective"]];
  var w=$("modeList");w.innerHTML="";
  modes.forEach(function(m){
    var b=document.createElement("button");b.className="card modeCard tap";
    b.innerHTML='<div class="mi">'+ICONS[m[1]]+'</div><b>'+m[2]+'</b><span>'+m[3]+'</span>';
    b.onclick=function(){openMode(m[0],m[2]);};
    w.appendChild(b);
  });
}
function toggleBookmark(){
  if(!current.chapter)return;
  var k=chapterKey(current.subject,current.classNo,current.chapter);
  if(S.progress.bookmarks[k]){delete S.progress.bookmarks[k];toast("Bookmark removed");}
  else{S.progress.bookmarks[k]={title:current.chapter.title,date:today()};toast("Bookmarked");}
  $("bmIcon").innerHTML=S.progress.bookmarks[k]?ICONS.starFill:ICONS.star;
  store();buzz();
}

async function loadTopic(ch){
  if(!ch||!ch.path)return null;
  if(topicCache[ch.path])return topicCache[ch.path];
  try{var r=await fetch(ch.path);var t=await r.json();topicCache[ch.path]=t;return t;}
  catch(e){toast("Topic file missing");return null;}
}
async function openMode(mode,title){
  current.mode=mode;
  $("modeTitle").textContent=title;
  $("modeMeta").textContent=current.chapter?current.chapter.title:"";
  $("modeBody").innerHTML='<div class="card"><p class="muted">Loading…</p></div>';
  pushNav("mode");
  var topic=await loadTopic(current.chapter);
  current.topic=topic;
  if(!topic&&["summary","topics","flashcards","formula","test"].indexOf(mode)>=0){
    $("modeBody").innerHTML=empty("Content coming","This chapter JSON is not added yet.");return;
  }
  if(mode==="summary")renderSummary(topic);
  if(mode==="topics")renderTopics(topic);
  if(mode==="flashcards")renderFlashcards(topic);
  if(mode==="formula")renderFormulas(topic);
  if(mode==="test")startTest(topic);
  if(mode==="play")renderComing("play","Play engine","Slider, matching and sequencing games arrive after content packs.");
  if(mode==="lab")renderComing("lab","Lab engine","SHM, waves and chemistry simulators arrive after content packs.");
}
function empty(h,p){return '<div class="card"><h2>'+esc(h)+'</h2><p class="muted">'+esc(p)+'</p></div>';}
function renderComing(i,h,p){$("modeBody").innerHTML='<div class="card" style="text-align:center;padding:36px 20px"><div class="mi" style="margin:0 auto 10px">'+ICONS[i]+'</div><h2>'+esc(h)+'</h2><p class="muted">'+esc(p)+'</p></div>';}

function renderSummary(t){
  var html='<div class="card"><p class="eyebrow">Summary</p><h2>'+esc(t.chapter)+'</h2><p>'+esc(t.summary.short)+'</p></div>';
  html+=(t.summary.points||[]).map(function(x){return '<div class="item"><div class="num">•</div><div><b>'+esc(x.title)+'</b><span>'+esc(x.text)+'</span></div></div>';}).join("");
  $("modeBody").innerHTML=html;
}
function renderTopics(t){
  $("modeBody").innerHTML=(t.topics||[]).map(function(x,i){return '<div class="card"><p class="eyebrow">Topic '+(i+1)+'</p><h2>'+esc(x.title)+'</h2><p>'+esc(x.body)+'</p></div>';}).join("");
}
function renderFormulas(t){
  $("modeBody").innerHTML = (t.formulas || []).map(function(f){
    return (
      '<div class="card">' +
        '<p class="eyebrow">' + esc(f.name) + '</p>' +
        '<div class="formula">' + esc(f.expression) + '</div>' +
        '<p>' + esc(f.meaning) + '</p>' +
        '<p class="muted small">Units: ' + esc(f.units) + '</p>' +
      '</div>'
    );
  }).join("");
}
function renderFlashcards(t){cardState={cards:t.flashcards||[],i:0,show:false};drawFlashcard();}
function drawFlashcard(){
  var c=cardState.cards[cardState.i];
  if(!c){$("modeBody").innerHTML=empty("No flashcards","Add flashcards in the topic JSON.");return;}
  $("modeBody").innerHTML='<div class="card flash tap" onclick="revealCard()"><div><p class="eyebrow">Card '+(cardState.i+1)+' / '+cardState.cards.length+'</p><h2>'+esc(c.front)+'</h2><div class="answerBox '+(cardState.show?"show":"")+'">'+esc(c.back)+'</div><p class="muted small">Tap to reveal.</p></div></div><div class="grid2"><button onclick="rateCard(false)">Shaky</button><button class="primary small" onclick="rateCard(true)">Got it</button></div>';
}
function revealCard(){cardState.show=true;drawFlashcard();}
function rateCard(ok){S.today.cards=(S.today.cards||0)+1;store();cardState.i=(cardState.i+1)%cardState.cards.length;cardState.show=false;drawFlashcard();buzz(8);}

function startTest(t){testState={questions:t.questions||[],i:0,score:0};drawQuestion();}
function drawQuestion(){
  var q=testState.questions[testState.i];
  if(!q){$("modeBody").innerHTML=empty("No questions","Add questions in the topic JSON.");return;}
  var html='<div class="card"><p class="eyebrow">Question '+(testState.i+1)+' / '+testState.questions.length+'</p><h2>'+esc(q.question)+'</h2>';
  if(q.type==="mcq"){html+=(q.options||[]).map(function(o,i){return '<button class="option" onclick="answerMcq('+i+')">'+esc(o)+'</button>';}).join("");}
  else{html+='<textarea id="subjAns" placeholder="Write your answer here"></textarea><button class="primary small" onclick="showSubjective()">Show model answer</button>';}
  html+='</div>';
  $("modeBody").innerHTML=html;
}
function answerMcq(i){
  var q=testState.questions[testState.i];
  document.querySelectorAll(".option").forEach(function(b,k){b.disabled=true;if(k===q.answer)b.classList.add("correct");if(k===i&&k!==q.answer)b.classList.add("wrong");});
  var ok=i===q.answer;
  if(ok)testState.score++;else addRevisit(q);
  S.today.questions=(S.today.questions||0)+1;
  S.progress.answers[q.id]={last:today(),correct:ok};
  store();buzz(ok?8:24);
  $("modeBody").innerHTML+='<div class="card"><p class="eyebrow">'+(ok?"Correct":"Revisit later")+'</p><p>'+esc(q.explanation)+'</p><button class="primary small" onclick="nextQuestion()">Next</button></div>';
}
function showSubjective(){
  var q=testState.questions[testState.i];
  $("modeBody").innerHTML='<div class="card"><p class="eyebrow">Model answer</p><p>'+esc(q.modelAnswer)+'</p></div><div class="card"><p class="eyebrow">Marking checklist</p>'+(q.checklist||[]).map(function(x){return '<label class="item"><input type="checkbox" class="mark" style="width:auto;margin:0"> <span>'+esc(x)+'</span></label>';}).join("")+'<button class="primary small" onclick="gradeSubjective()">Save self-score</button></div>';
}
function gradeSubjective(){
  var marks=document.querySelectorAll(".mark"),total=marks.length;
  var got=[].slice.call(marks).filter(function(x){return x.checked;}).length;
  if(total&&got<Math.ceil(total*.6))addRevisit(testState.questions[testState.i]);
  testState.score+=total?got/total:0;
  S.today.questions=(S.today.questions||0)+1;store();
  toast("Saved "+got+" / "+total);nextQuestion();
}
function nextQuestion(){
  testState.i++;
  if(testState.i>=testState.questions.length){
    $("modeBody").innerHTML='<div class="card" style="text-align:center;padding:30px 20px"><p class="eyebrow">Test complete</p><h1>'+Math.round(testState.score)+' / '+testState.questions.length+'</h1><p class="muted">Weak questions went to Revisit.</p></div>';
  }else drawQuestion();
}
function addRevisit(q){
  var id=q.id||("q"+Date.now());
  S.revisit=S.revisit.filter(function(x){return x.id!==id;});
  var d=new Date();d.setDate(d.getDate()+1);
  S.revisit.push({id:id,question:q.question,due:d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),chapter:current.chapter?current.chapter.title:""});
}

function practiceQuestions(){
  var arr=[];
  Object.keys(S.progress.chapters).forEach(function(k){
    var p=k.split("|"),ch=getChapters(p[0],p[1]).find(function(c){return c.id===p[2];});
    if(ch&&ch.path&&topicCache[ch.path]&&topicCache[ch.path].questions)topicCache[ch.path].questions.forEach(function(q){arr.push(q);});
  });
  return arr;
}
async function startPracticeMix(){
  var opened=Object.keys(S.progress.chapters);
  for(var i=0;i<opened.length;i++){var p=opened[i].split("|"),ch=getChapters(p[0],p[1]).find(function(c){return c.id===p[2];});if(ch&&ch.path)await loadTopic(ch);}
  var qs=practiceQuestions();
  if(!qs.length){toast("Open a chapter first");return;}
  current.chapter={title:"Practice Mix"};
  $("modeTitle").textContent="Practice Mix";$("modeMeta").textContent=qs.length+" questions";
  testState={questions:qs.slice(0,10),i:0,score:0};
  pushNav("mode");drawQuestion();
}
function openRevisit(){
  $("modeTitle").textContent="Revisit";$("modeMeta").textContent="Scheduled repair";
  $("modeBody").innerHTML=S.revisit.length?S.revisit.map(function(x){return '<div class="card"><p class="eyebrow">'+(x.due<=today()?"Due now":"Due "+pretty(x.due))+'</p><h2>'+esc(x.chapter||"Question")+'</h2><p>'+esc(x.question)+'</p></div>';}).join(""):empty("Nothing to revisit","Wrong answers appear here.");
  pushNav("mode");
}
async function openFormulaVault(){
  var opened=Object.keys(S.progress.chapters);
  for(var i=0;i<opened.length;i++){var p=opened[i].split("|"),ch=getChapters(p[0],p[1]).find(function(c){return c.id===p[2];});if(ch&&ch.path)await loadTopic(ch);}
  var fs=[];Object.keys(topicCache).forEach(function(k){(topicCache[k].formulas||[]).forEach(function(f){fs.push(f);});});
  $("modeTitle").textContent="Formula Vault";$("modeMeta").textContent=fs.length+" formulas";
  $("modeBody").innerHTML=fs.length?fs.map(function(f){return '<div class="card"><p class="eyebrow">'+esc(f.name)+'</p><div class="formula">'+esc(f.expression)+'</div><p>'+esc(f.meaning)+'</p></div>';}).join(""):empty("No formulas","Open a chapter first.");
  pushNav("mode");
}

function openMentor(){
  $("modeTitle").textContent="Synapse Mentor";$("modeMeta").textContent="Offline AI";
  $("modeBody").innerHTML='<div class="card" style="text-align:center;padding:30px 20px"><div class="orb" style="margin:0 auto 14px;width:64px;height:64px"><span class="orbGlow"></span>'+ICONS.sparkle+'</div><h2>Coming next, not active yet</h2><p class="muted">The offline AI needs a one-time model download. This screen is being built first.</p></div><div class="card"><p class="eyebrow">What it will do</p><p>• Explain any topic in simpler words</p><p>• Generate fresh quizzes every time</p><p>• Check your written answers</p><p>• Suggest what to revise next</p></div>';
  fillIcons($("mode"));
  pushNav("mode");
}
function openAbout(){replaceNav("settings");setTimeout(function(){openAcc("about");var el=$("settings").querySelector('[data-key="about"]');if(el)el.scrollIntoView({behavior:"smooth"});},60);}

function drawSettings(){
  pills("brightRow",[["dark","Dark"],["light","Light"],["amoled","AMOLED"]],S.prefs.bright,function(v){S.prefs.bright=v;paint();store();drawSettings();});
  drawSwatches();
  pills("glassRow",[["on","On"],["off","Off"]],S.prefs.glass,function(v){S.prefs.glass=v;paint();store();drawSettings();});
  $("glassBox").classList.toggle("hidden",S.prefs.glass!=="on");
  $("glassOp").value=S.prefs.glassOp;
  $("glassOpText").textContent="Fill "+S.prefs.glassOp+"%";
  $("glassOp").oninput=function(){S.prefs.glassOp=parseInt(this.value,10);$("glassOpText").textContent="Fill "+S.prefs.glassOp+"%";paint();store();};
  $("fontSlider").value=S.prefs.font;
  $("fontText").textContent=S.prefs.font+" px";
  $("fontSlider").oninput=function(){S.prefs.font=parseInt(this.value,10);$("fontText").textContent=S.prefs.font+" px";paint();store();};
  pills("motionRow",[["on","On"],["off","Reduced"]],S.prefs.motion,function(v){S.prefs.motion=v;paint();store();drawSettings();});
  pills("hapticRow",[["on","On"],["off","Off"]],S.prefs.haptics,function(v){S.prefs.haptics=v;store();drawSettings();buzz();});
  $("setName").value=S.profile.name||"";
  $("setExamField").textContent=S.profile.exam?pretty(S.profile.exam):"Choose date";
  pills("setGoal",[["neet","NEET"],["jee","JEE"],["boards","Boards"]],S.profile.goal,function(v){S.profile.goal=v;store();drawSettings();});
  $("boardSettings").classList.toggle("hidden",S.profile.goal!=="boards");
  pills("setClass",[["11","Class 11"],["12","Class 12"]],S.profile.cls,function(v){S.profile.cls=v;store();drawSettings();});
  pills("setStream",[["pcm","PCM"],["pcb","PCB"],["pcmb","PCMB"]],S.profile.stream,function(v){S.profile.stream=v;store();drawSettings();});
  $("backupText").value=JSON.stringify(S);
  $("aboutBuild").textContent=$("buildNum").textContent;
  applyAccState();
  fillIcons($("settings"));
}
function drawSwatches(){
  var w=$("accentRow");w.innerHTML="";
  ACCENTS.forEach(function(a){var b=document.createElement("button");b.style.background="linear-gradient(135deg,"+ACCENT_HEX[a]+",rgba(0,0,0,.15))";if(S.prefs.accent===a)b.className="on";b.onclick=function(){S.prefs.accent=a;paint();store();drawSwatches();buzz(8);};w.appendChild(b);});
}
function toggleAcc(key){
  var open=!!(S.meta.accOpen&&S.meta.accOpen[key]);
  S.meta.accOpen=S.meta.accOpen||{};
  S.meta.accOpen[key]=!open;
  store();applyAccState();buzz(8);
}
function openAcc(key){S.meta.accOpen=S.meta.accOpen||{};S.meta.accOpen[key]=true;store();applyAccState();}
function applyAccState(){
  document.querySelectorAll(".accordion").forEach(function(a){
    var k=a.getAttribute("data-key");
    a.classList.toggle("open",!!(S.meta.accOpen&&S.meta.accOpen[k]));
  });
}
function saveProfile(){
  if($("setName").value.trim())S.profile.name=$("setName").value.trim();
  store();toast("Profile saved");
}
function copyBackup(){
  var t=$("backupText");t.select();
  try{document.execCommand("copy");}catch(e){}
  if(navigator.clipboard)navigator.clipboard.writeText(t.value).catch(function(){});
  toast("Backup copied");
}
function toggleRestore(){$("restoreBox").classList.toggle("hidden");}
function askRestore(){
  confirmSheet("Restore backup?","This replaces your current progress with the pasted text.",function(){
    try{S=migrate(JSON.parse($("restoreText").value));store();paint();toast("Restored");navStack=["home"];show("home");}
    catch(e){toast("That backup text is not valid");}
  });
}
function askReset(){
  confirmSheet("Reset everything?","All progress on this phone will be deleted. This cannot be undone.",function(){
    localStorage.removeItem(SAVE_KEY);location.reload();
  });
}

function confirmSheet(title,body,onOk){
  $("confirmTitle").textContent=title;
  $("confirmBody").textContent=body;
  $("confirmSheet").classList.add("open");
  $("confirmOk").onclick=function(){closeConfirm();onOk();};
  buzz();
}
function closeConfirm(){$("confirmSheet").classList.remove("open");}

var cal={field:"",kind:"",y:0,m:0,val:""};
function openCalendar(fieldId,kind){
  cal.field=fieldId;cal.kind=kind;
  var base=S.profile.exam?S.profile.exam:today();
  var p=base.split("-");cal.y=parseInt(p[0],10);cal.m=parseInt(p[1],10)-1;cal.val=S.profile.exam||"";
  drawCal();$("calSheet").classList.add("open");
}
function closeCal(){$("calSheet").classList.remove("open");}
function calMove(d){cal.m+=d;if(cal.m<0){cal.m=11;cal.y--;}if(cal.m>11){cal.m=0;cal.y++;}drawCal();buzz(6);}
function calToday(){var t=today();cal.val=t;applyCalDate(t);}
function drawCal(){
  var names=["January","February","March","April","May","June","July","August","September","October","November","December"];
  $("calTitle").textContent=names[cal.m]+" "+cal.y;
  var first=new Date(cal.y,cal.m,1).getDay();
  var dim=new Date(cal.y,cal.m+1,0).getDate();
  var prev=new Date(cal.y,cal.m,0).getDate();
  var g=$("calGrid");g.innerHTML="";
  for(var cell=0;cell<42;cell++){
    var day,off=0;
    if(cell<first){day=prev-first+cell+1;off=-1;}
    else if(cell>=first+dim){day=cell-first-dim+1;off=1;}
    else day=cell-first+1;
    var dt=new Date(cal.y,cal.m+off,day);
    var txt=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0");
    var b=document.createElement("button");b.className="calDay";b.textContent=day;
    if(off!==0)b.className+=" other";
    if(txt===today())b.className+=" today";
    if(txt===cal.val)b.className+=" sel";
    (function(t){b.onclick=function(){cal.val=t;applyCalDate(t);};})(txt);
    g.appendChild(b);
  }
  fillIcons($("calSheet"));
}
function applyCalDate(txt){
  closeCal();buzz();
  if(cal.kind==="exam"){setExamDate(txt);}
  if(cal.kind==="exam2"){S.profile.exam=txt;$("setExamField").textContent=pretty(txt);store();}
}

function initBackButton(){
  try{
    if(window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App){
      window.Capacitor.Plugins.App.addListener("backButton",function(){back();});
    }
  }catch(e){}
  window.addEventListener("popstate",function(){});
}

async function init(){
  fillIcons(document);
  paint();bootDay();
  await loadIndex();
  fetch("build.txt").then(function(r){return r.text();}).then(function(t){$("buildNum").textContent=t.trim();}).catch(function(){});
  $("splashLogo").onerror=function(){this.style.display="none";};
  initBackButton();
  document.addEventListener("pointerdown",function(e){var t=e.target.closest("button,.tap,.item,.calDay,.swatches button");if(t&&!t.disabled)buzz(8);},{passive:true});
  setTimeout(function(){
    $("splash").classList.add("gone");
    setTimeout(function(){if($("splash"))$("splash").remove();},300);
    if(S.done&&S.profile.goal){navStack=["home"];show("home");}
    else{show("onboard");step(1);}
  },1200);
}
init();
