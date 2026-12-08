var $=function(id){return document.getElementById(id)};
var SAVE_KEY="synapse.save";
var SCHEMA=3;
var INDEX=null;
var topicCache={};
var lastPage="home";
var current={subject:"physics",classNo:"11",chapter:null,topic:null,mode:null};
var testState={questions:[],i:0,score:0,done:false};
var cardState={cards:[],i:0,show:false};

var blankSave={
  schema:SCHEMA,
  done:false,
  profile:{name:"",goal:"",cls:"12",stream:"pcb",exam:""},
  prefs:{theme:"liquid",bright:"dark",font:"16",motion:"on",perf:"off",haptics:"on"},
  daily:{type:"chapters",target:3},
  today:{date:"",chapters:0,questions:0,cards:0,minutes:0},
  streak:{last:"",count:0},
  planner:[],
  progress:{chapters:{},topics:{},answers:{},bookmarks:{}},
  revisit:[]
};
var S=loadSave();

function copyObj(o){return JSON.parse(JSON.stringify(o));}

function loadSave(){
  try{
    var raw=localStorage.getItem(SAVE_KEY);
    if(!raw)return copyObj(blankSave);
    return migrate(JSON.parse(raw));
  }catch(e){return copyObj(blankSave);}
}

function migrate(old){
  var n=copyObj(blankSave);
  if(!old||typeof old!=="object")return n;

  if(old.schema===1){
    n.prefs.theme=old.theme||n.prefs.theme;
    n.prefs.bright=old.bright||n.prefs.bright;
    n.done=false;
    return n;
  }

  n.profile=Object.assign(n.profile,old.profile||{});
  n.prefs=Object.assign(n.prefs,old.prefs||{});
  n.done=!!old.done;
  n.planner=old.planner||[];
  n.streak=Object.assign(n.streak,old.streak||{});
  n.today=Object.assign(n.today,old.today||{});
  n.daily=Object.assign(n.daily,old.daily||{});
  n.progress=Object.assign(n.progress,old.progress||{});
  n.progress.chapters=n.progress.chapters||{};
  n.progress.topics=n.progress.topics||{};
  n.progress.answers=n.progress.answers||{};
  n.progress.bookmarks=n.progress.bookmarks||{};
  n.revisit=old.revisit||[];
  n.schema=SCHEMA;
  return n;
}

function store(){localStorage.setItem(SAVE_KEY,JSON.stringify(S));}
function buzz(ms){if(S.prefs.haptics==="on"&&navigator.vibrate)navigator.vibrate(ms||12);}
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");clearTimeout(window.toastT);window.toastT=setTimeout(function(){$("toast").classList.remove("show");},2100);}
function today(){return new Date().toISOString().slice(0,10);}
function esc(s){return String(s||"").replace(/[<>&]/g,function(c){return{"<":"&lt;",">":"&gt;","&":"&amp;"}[c];});}

function bootDay(){
  var t=today();
  if(S.today.date!==t)S.today={date:t,chapters:0,questions:0,cards:0,minutes:0};

  if(S.streak.last!==t){
    var y=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(S.streak.last===y)S.streak.count=(S.streak.count||0)+1;
    else if(S.streak.last)S.streak.count=1;
    else S.streak.count=1;
    S.streak.last=t;
  }
  store();
}

function paint(){
  var h=document.documentElement;
  h.setAttribute("data-theme",S.prefs.theme);
  h.setAttribute("data-bright",S.prefs.bright);
  h.setAttribute("data-motion",S.prefs.motion);
  h.setAttribute("data-perf",S.prefs.perf);
  h.style.setProperty("--font",S.prefs.font+"px");
}

function go(id){
  document.querySelectorAll(".page").forEach(function(p){p.classList.remove("active");});
  $(id).classList.add("active");
  if(id!=="settings")lastPage=id;
  window.scrollTo(0,0);
  if(id==="home")drawHome();
  if(id==="settings")drawSettings();
}

function openMenu(){drawMenu();$("menu").classList.add("open");$("shade").classList.add("open");buzz();}
function closeMenu(){$("menu").classList.remove("open");$("shade").classList.remove("open");}

function step(n){
  [1,2,3,4].forEach(function(i){
    $("ob"+i).classList.toggle("hidden",i!==n);
    $("dot"+i).className=i<=n?"on":"";
  });
}
function pickGoal(g){
  S.profile.goal=g;
  if(g==="boards"){drawClassStream();step(2);}
  else{S.profile.cls="12";step(3);}
  store();buzz();
}
function drawClassStream(){
  pills("classPick",[["11","Class 11"],["12","Class 12"]],S.profile.cls,function(v){S.profile.cls=v;store();drawClassStream();});
  pills("streamPick",[["pcm","PCM"],["pcb","PCB"],["pcmb","PCMB"]],S.profile.stream,function(v){S.profile.stream=v;store();drawClassStream();});
}
function backFromName(){return S.profile.goal==="boards"?2:1;}
function saveName(){
  var v=$("nameInput").value.trim();
  if(!v){toast("Enter your name");return;}
  S.profile.name=v;store();drawPresets();step(4);
}
function presetYear(){
  var d=new Date(),y=d.getFullYear();
  return d.getMonth()>=5?y+1:y;
}
function plusMonths(n){var d=new Date();d.setMonth(d.getMonth()+n);return d.toISOString().slice(0,10);}
function drawPresets(){
  var y=presetYear(),g=S.profile.goal;
  var arr=[];
  if(g==="neet")arr.push(["NEET "+y,y+"-05-03"]);
  if(g==="jee"){arr.push(["JEE Jan "+y,y+"-01-24"],["JEE Apr "+y,y+"-04-04"],["JEE Advanced "+y,y+"-05-24"]);}
  arr.push(["Boards "+y,y+"-02-17"],["In 3 months",plusMonths(3)],["In 6 months",plusMonths(6)]);
  var w=$("presetDates");w.innerHTML="";
  arr.forEach(function(a){
    var b=document.createElement("button");b.textContent=a[0];if(S.profile.exam===a[1])b.className="on";
    b.onclick=function(){setExamDate(a[1]);};
    w.appendChild(b);
  });
}
function setExamDate(d){
  S.profile.exam=d;$("examDateInput").value=d;
  var n=daysLeft();
  $("datePreview").textContent=pretty(d)+" · "+(n>=0?n+" days left":"date passed");
  store();drawPresets();buzz();
}
function finishOnboarding(){
  if(!S.profile.exam){toast("Choose your target date");return;}
  S.done=true;store();go("home");
}
$("examDateInput").addEventListener("change",function(){if(this.value)setExamDate(this.value);});

function daysLeft(){
  if(!S.profile.exam)return 0;
  var a=new Date(today()+"T00:00:00"),b=new Date(S.profile.exam+"T00:00:00");
  return Math.round((b-a)/86400000);
}
function pretty(d){
  if(!d)return "-";
  var m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var p=d.split("-");
  return parseInt(p[2],10)+" "+m[parseInt(p[1],10)-1]+" "+p[0];
}

function pills(id,list,current,fn){
  var w=$(id);if(!w)return;w.innerHTML="";
  list.forEach(function(x){
    var b=document.createElement("button");
    b.innerHTML=x[1];
    if(String(current)===String(x[0]))b.className="on";
    b.onclick=function(){fn(x[0]);buzz();};
    w.appendChild(b);
  });
}

async function loadIndex(){
  try{
    var r=await fetch("data/chapters.json");
    INDEX=await r.json();
  }catch(e){
    INDEX={subjects:[]};
    toast("Could not load chapter data");
  }
}

function subjectKeys(){
  var g=S.profile.goal,s=S.profile.stream;
  if(g==="jee")return ["physics","chemistry"];
  if(g==="neet")return ["physics","chemistry","biology"];
  if(s==="pcm")return ["physics","chemistry","maths"];
  if(s==="pcmb")return ["physics","chemistry","biology","maths"];
  return ["physics","chemistry","biology"];
}
function classList(){return S.profile.goal==="boards"?[S.profile.cls]:["11","12"];}
function getSubject(k){return (INDEX.subjects||[]).find(function(s){return s.key===k;});}
function getChapters(k,c){
  var s=getSubject(k);
  return s&&s.classes&&s.classes[c]?s.classes[c]:[];
}
function openedCount(){
  return Object.keys(S.progress.chapters||{}).length;
}
function chapterKey(sub,cls,ch){return sub+"|"+cls+"|"+ch.id;}

function drawHome(){
  var h=new Date().getHours();
  $("greeting").textContent=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
  $("homeName").textContent=S.profile.name||"Student";

  var list=$("subjectList");list.innerHTML="";
  subjectKeys().forEach(function(k){
    var s=getSubject(k);
    if(!s)return;
    var total=0,opened=0;
    classList().forEach(function(c){
      var ch=getChapters(k,c);
      total+=ch.length;
      ch.forEach(function(x){if(S.progress.chapters[chapterKey(k,c,x)])opened++;});
    });
    var div=document.createElement("div");
    div.className="item";
    div.innerHTML='<div class="num">'+s.icon+'</div><div style="flex:1"><b>'+esc(s.name)+'</b><span>'+
      (total?total+" chapters · "+opened+" opened":"Coming later")+'</span></div><span>›</span>';
    div.onclick=function(){if(!total)toast("Mathematics comes later");else openSubject(k);};
    list.appendChild(div);
  });

  var q=practiceQuestions(false).length;
  $("practiceText").textContent=q?q+" questions from chapters you opened":"Open Oscillations first to unlock mixed practice.";
}

function drawMenu(){
  $("menuName").textContent=S.profile.name||"Student";
  $("menuGoal").textContent=goalText();
  $("menuDate").textContent=pretty(S.profile.exam);
  var n=daysLeft();
  $("menuDays").textContent=n>0?n:(n===0?"Today":"Done");
  $("menuDaysText").textContent=n>0?(n===1?"day left":"days left"):n===0?"all the best":"set new target";
  $("menuBar").style.width=(n>0?Math.max(5,Math.min(100,100-(n/365*100))):100)+"%";
  $("menuStreak").textContent=S.streak.count||1;
  $("menuOpened").textContent=openedCount();

  pills("goalTypeRow",[["chapters","Chapters"],["questions","Questions"],["cards","Cards"],["minutes","Minutes"]],S.daily.type,function(v){S.daily.type=v;store();drawMenu();});
  $("dailyGoalNum").textContent=S.daily.target;
  var done=S.today[S.daily.type]||0;
  $("dailyGoalText").textContent=done+" / "+S.daily.target+" today";
  $("dailyGoalBar").style.width=Math.min(100,done/S.daily.target*100)+"%";
  drawPlanner();
}
function goalText(){
  var g=S.profile.goal||"";
  if(g==="boards")return "Boards · Class "+S.profile.cls+" · "+S.profile.stream.toUpperCase();
  return g.toUpperCase();
}
function changeDailyGoal(n){
  S.daily.target=Math.max(1,Math.min(99,(S.daily.target||3)+n));
  store();drawMenu();
}
function drawPlanner(){
  var w=$("plannerList");w.innerHTML="";
  if(!S.planner.length){w.innerHTML='<p class="muted">No plan added yet.</p>';return;}
  S.planner.sort(function(a,b){return a.date>b.date?1:-1;});
  S.planner.forEach(function(p,i){
    var d=document.createElement("div");d.className="item";
    d.innerHTML='<div class="num">📌</div><div style="flex:1"><b>'+esc(p.title)+'</b><span>'+pretty(p.date)+'</span></div><button>×</button>';
    d.querySelector("button").onclick=function(){S.planner.splice(i,1);store();drawPlanner();};
    w.appendChild(d);
  });
}
function addPlan(){
  var t=$("planTitle").value.trim(),d=$("planDate").value;
  if(!t||!d){toast("Add title and date");return;}
  S.planner.push({title:t,date:d});$("planTitle").value="";$("planDate").value="";
  store();drawPlanner();toast("Plan added");
}

function openSubject(k){
  current.subject=k;
  current.classNo=classList()[0];
  drawChapters();
  go("chapters");
}
function drawChapters(){
  var s=getSubject(current.subject),cls=classList();
  $("subjectTitle").textContent=s?s.name:"Subject";
  $("classTabsCard").classList.toggle("hidden",cls.length<2);
  pills("classTabs",cls.map(function(c){return[c,"Class "+c];}),current.classNo,function(v){current.classNo=v;drawChapters();});

  var ch=getChapters(current.subject,current.classNo);
  $("subjectMeta").textContent="Class "+current.classNo+" · "+ch.length+" chapters";
  var w=$("chapterList");w.innerHTML="";
  ch.forEach(function(c,i){
    var key=chapterKey(current.subject,current.classNo,c);
    var opened=!!S.progress.chapters[key];
    var div=document.createElement("div");div.className="item";
    div.innerHTML='<div class="num">'+(opened?"✓":i+1)+'</div><div style="flex:1"><b>'+esc(c.title)+'</b><span>'+
      (c.path?"Content ready":"UI ready, content later")+'</span></div><span>›</span>';
    div.onclick=function(){openChapter(c);};
    w.appendChild(div);
  });
}

function openChapter(c){
  current.chapter=c;current.topic=null;
  var key=chapterKey(current.subject,current.classNo,c);
  if(!S.progress.chapters[key]){
    S.progress.chapters[key]={opened:today(),visits:1};
    S.today.chapters=(S.today.chapters||0)+1;
  }else S.progress.chapters[key].visits++;
  store();
  $("chapterTitle").textContent=c.title;
  $("chapterMeta").textContent=(getSubject(current.subject)||{}).name+" · Class "+current.classNo;
  drawModes();
  go("hub");
}
function drawModes(){
  var modes=[
    ["summary","📘","Summary","Short NCERT-aligned revision"],
    ["topics","🧠","Topics","Concept by concept reading"],
    ["flashcards","🃏","Flashcards","Fast active recall"],
    ["formula","√","Formula Sheet","Formulas, units and meanings"],
    ["play","🎮","Play","2D game frame"],
    ["lab","🔬","Lab","Experiment simulator frame"],
    ["test","📝","Test","Objective and subjective practice"]
  ];
  var w=$("modeList");w.innerHTML="";
  modes.forEach(function(m){
    var b=document.createElement("button");
    b.className="card modeCard";
    b.innerHTML='<em>'+m[1]+'</em><b>'+m[2]+'</b><span>'+m[3]+'</span>';
    b.onclick=function(){openMode(m[0],m[2]);};
    w.appendChild(b);
  });
}
function toggleBookmark(){
  if(!current.chapter)return;
  var k=chapterKey(current.subject,current.classNo,current.chapter);
  if(S.progress.bookmarks[k]){delete S.progress.bookmarks[k];toast("Bookmark removed");}
  else{S.progress.bookmarks[k]={title:current.chapter.title,date:today()};toast("Bookmarked");}
  store();
}

async function loadTopic(ch){
  if(!ch||!ch.path)return null;
  if(topicCache[ch.path])return topicCache[ch.path];
  try{
    var r=await fetch(ch.path);
    var t=await r.json();
    topicCache[ch.path]=t;
    return t;
  }catch(e){
    toast("Topic file could not load");
    return null;
  }
}

async function openMode(mode,title){
  current.mode=mode;
  $("modeTitle").textContent=title;
  $("modeMeta").textContent=current.chapter?current.chapter.title:"";
  $("modeBody").innerHTML='<div class="card"><p class="muted">Loading...</p></div>';
  go("mode");

  var topic=await loadTopic(current.chapter);
  current.topic=topic;
  if(!topic && ["summary","topics","flashcards","formula","test"].indexOf(mode)>=0){
    $("modeBody").innerHTML=empty("Content not added yet","This chapter screen is ready. Add a topic JSON file later.");
    return;
  }

  if(mode==="summary")renderSummary(topic);
  if(mode==="topics")renderTopics(topic);
  if(mode==="flashcards")renderFlashcards(topic);
  if(mode==="formula")renderFormulas(topic);
  if(mode==="test")startTest(topic);
  if(mode==="play")renderComing("🎮","Play engine comes next","This will become slider, drag and sequencing games built from JSON.");
  if(mode==="lab")renderComing("🔬","Lab engine comes next","This will become SHM, field and reaction simulators after the content engine is stable.");
}
function empty(h,p){return '<div class="card"><h2>'+h+'</h2><p class="muted">'+p+'</p></div>';}
function renderComing(icon,h,p){$("modeBody").innerHTML='<div class="card" style="text-align:center;padding:42px 20px"><div style="font-size:54px">'+icon+'</div><h2>'+h+'</h2><p class="muted">'+p+'</p></div>';}

function renderSummary(t){
  $("modeBody").innerHTML='<div class="card"><div class="label">Summary</div><h2>'+esc(t.chapter)+'</h2><p>'+esc(t.summary.short)+'</p></div>'+
    t.summary.points.map(function(x){return '<div class="item"><div class="num">•</div><div><b>'+esc(x.title)+'</b><span>'+esc(x.text)+'</span></div></div>';}).join("");
}
function renderTopics(t){
  $("modeBody").innerHTML=t.topics.map(function(x,i){
    return '<div class="card"><div class="label">Topic '+(i+1)+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.body)+'</p><div class="bar"><i style="width:100%"></i></div></div>';
  }).join("");
}
function renderFormulas(t){
  $("modeBody").innerHTML=t.formulas.map(function(f){
    return '<div class="card"><div class="label">'+esc(f.name)+'</div><div class="formula">'+esc(f.expression)+'</div><p>'+esc(f.meaning)+'</p><p class="muted">Units: '+esc(f.units)+'</p></div>';
  }).join("");
}
function renderFlashcards(t){
  cardState={cards:t.flashcards||[],i:0,show:false};
  drawFlashcard();
}
function drawFlashcard(){
  var c=cardState.cards[cardState.i];
  if(!c){$("modeBody").innerHTML=empty("No flashcards yet","Add cards in the topic JSON.");return;}
  $("modeBody").innerHTML='<div class="card flash" onclick="revealCard()"><div><div class="label">Flashcard '+(cardState.i+1)+' / '+cardState.cards.length+'</div><h2>'+esc(c.front)+'</h2><div id="cardAns" class="answerBox '+(cardState.show?"show":"")+'">'+esc(c.back)+'</div><p class="muted">Tap the card to reveal.</p></div></div>'+
    '<div class="grid2"><button onclick="rateCard(false)">Shaky</button><button class="primary small" onclick="rateCard(true)">Got it</button></div>';
}
function revealCard(){cardState.show=true;drawFlashcard();}
function rateCard(ok){
  S.today.cards=(S.today.cards||0)+1;store();
  cardState.i=(cardState.i+1)%cardState.cards.length;cardState.show=false;drawFlashcard();
}

function startTest(t){
  testState={questions:t.questions||[],i:0,score:0,done:false};
  drawQuestion();
}
function drawQuestion(){
  var q=testState.questions[testState.i];
  if(!q){$("modeBody").innerHTML=empty("No questions yet","Add questions in the topic JSON.");return;}
  var html='<div class="card"><div class="label">Question '+(testState.i+1)+' / '+testState.questions.length+'</div><h2>'+esc(q.question)+'</h2>';
  if(q.type==="mcq"){
    html+=q.options.map(function(o,i){return '<button class="option" onclick="answerMcq('+i+')">'+esc(o)+'</button>';}).join("");
  }else{
    html+='<textarea id="subjectiveAns" placeholder="Write your answer here"></textarea><button class="primary small" onclick="showSubjective()">Show model answer</button>';
  }
  html+='</div>';
  $("modeBody").innerHTML=html;
}
function answerMcq(i){
  var q=testState.questions[testState.i];
  var btns=document.querySelectorAll(".option");
  btns.forEach(function(b,k){b.disabled=true;if(k===q.answer)b.classList.add("correct");if(k===i&&k!==q.answer)b.classList.add("wrong");});
  var ok=i===q.answer;
  if(ok)testState.score++;
  else addRevisit(q);
  S.today.questions=(S.today.questions||0)+1;
  S.progress.answers[q.id]={last:today(),correct:ok};
  store();
  $("modeBody").innerHTML+= '<div class="card"><div class="label">'+(ok?"Correct":"Revisit later")+'</div><p>'+esc(q.explanation)+'</p><button class="primary small" onclick="nextQuestion()">Next</button></div>';
}
function showSubjective(){
  var q=testState.questions[testState.i];
  $("modeBody").innerHTML='<div class="card"><div class="label">Model answer</div><p>'+esc(q.modelAnswer)+'</p></div>'+
    '<div class="card"><div class="label">Marking checklist</div>'+
    q.checklist.map(function(x,i){return '<label class="item"><input type="checkbox" class="mark"> <span>'+esc(x)+'</span></label>';}).join("")+
    '<button class="primary small" onclick="gradeSubjective()">Save self-score</button></div>';
}
function gradeSubjective(){
  var total=document.querySelectorAll(".mark").length;
  var got=[].slice.call(document.querySelectorAll(".mark")).filter(function(x){return x.checked;}).length;
  if(got<Math.ceil(total*.6))addRevisit(testState.questions[testState.i]);
  testState.score+=got/total;
  S.today.questions=(S.today.questions||0)+1;store();
  toast("Saved "+got+" / "+total);
  nextQuestion();
}
function nextQuestion(){
  testState.i++;
  if(testState.i>=testState.questions.length){
    $("modeBody").innerHTML='<div class="card"><div class="label">Test complete</div><h2>Score: '+Math.round(testState.score)+' / '+testState.questions.length+'</h2><p class="muted">Wrong or weak questions were added to Revisit.</p></div>';
  }else drawQuestion();
}
function addRevisit(q){
  var id=q.id||("q"+Date.now());
  S.revisit=S.revisit.filter(function(x){return x.id!==id;});
  var d=new Date();d.setDate(d.getDate()+1);
  S.revisit.push({id:id,question:q.question,due:d.toISOString().slice(0,10),interval:1,chapter:current.chapter?current.chapter.title:"",path:current.chapter?current.chapter.path:""});
}

function practiceQuestions(needLoad){
  var arr=[];
  Object.keys(S.progress.chapters).forEach(function(k){
    var parts=k.split("|"),ch=getChapters(parts[0],parts[1]).find(function(c){return c.id===parts[2];});
    if(ch&&ch.path&&topicCache[ch.path]&&topicCache[ch.path].questions){
      topicCache[ch.path].questions.forEach(function(q){arr.push(q);});
    }
  });
  return arr;
}
async function startPracticeMix(){
  var opened=Object.keys(S.progress.chapters);
  for(var i=0;i<opened.length;i++){
    var p=opened[i].split("|");
    var ch=getChapters(p[0],p[1]).find(function(c){return c.id===p[2];});
    if(ch&&ch.path)await loadTopic(ch);
  }
  var qs=practiceQuestions(true);
  if(!qs.length){toast("Open Oscillations first");return;}
  current.chapter={title:"Practice Mix"};
  $("modeTitle").textContent="Practice Mix";
  $("modeMeta").textContent=qs.length+" available questions";
  testState={questions:qs.slice(0,10),i:0,score:0,done:false};
  go("mode");drawQuestion();
}
function openRevisit(){
  $("modeTitle").textContent="Revisit";
  $("modeMeta").textContent="Questions scheduled for repair";
  var due=S.revisit.filter(function(x){return x.due<=today();});
  var all=S.revisit;
  $("modeBody").innerHTML=(all.length?all.map(function(x){
    return '<div class="card"><div class="label">'+(x.due<=today()?"Due now":"Due "+pretty(x.due))+'</div><h2>'+esc(x.chapter||"Question")+'</h2><p>'+esc(x.question)+'</p></div>';
  }).join(""):empty("Nothing to revisit","Wrong or weak questions will appear here."));
  go("mode");
}
async function openFormulaVault(){
  var opened=Object.keys(S.progress.chapters);
  for(var i=0;i<opened.length;i++){
    var p=opened[i].split("|");
    var ch=getChapters(p[0],p[1]).find(function(c){return c.id===p[2];});
    if(ch&&ch.path)await loadTopic(ch);
  }
  var formulas=[];
  Object.keys(topicCache).forEach(function(k){(topicCache[k].formulas||[]).forEach(function(f){formulas.push(f);});});
  $("modeTitle").textContent="Formula Vault";
  $("modeMeta").textContent=formulas.length+" formulas";
  $("modeBody").innerHTML=formulas.length?formulas.map(function(f){
    return '<div class="card"><div class="label">'+esc(f.name)+'</div><div class="formula">'+esc(f.expression)+'</div><p>'+esc(f.meaning)+'</p></div>';
  }).join(""):empty("No formulas yet","Open Oscillations first.");
  go("mode");
}

function drawSettings(){
  pills("themeRow",[["glass","Glass"],["liquid","Liquid"],["clay","Clay"],["skeuo","Skeuo"],["maxi","Max"],["spatial","Spatial"]],S.prefs.theme,function(v){S.prefs.theme=v;paint();store();drawSettings();});
  pills("brightRow",[["dark","Dark"],["light","Light"],["amoled","AMOLED"]],S.prefs.bright,function(v){S.prefs.bright=v;paint();store();drawSettings();});
  pills("fontRow",[["15","Small"],["16","Normal"],["18","Large"],["20","Extra"]],S.prefs.font,function(v){S.prefs.font=v;paint();store();drawSettings();});
  pills("motionRow",[["on","Animations"],["off","Reduced motion"]],S.prefs.motion,function(v){S.prefs.motion=v;paint();store();drawSettings();});
  pills("perfRow",[["off","Full effects"],["on","Performance"]],S.prefs.perf,function(v){S.prefs.perf=v;paint();store();drawSettings();});
  pills("hapticRow",[["on","Haptics on"],["off","Haptics off"]],S.prefs.haptics,function(v){S.prefs.haptics=v;store();drawSettings();});
  $("setName").value=S.profile.name||"";
  $("setExam").value=S.profile.exam||"";
  pills("setGoal",[["neet","NEET"],["jee","JEE"],["boards","Boards"]],S.profile.goal,function(v){S.profile.goal=v;store();drawSettings();});
  $("boardSettings").classList.toggle("hidden",S.profile.goal!=="boards");
  pills("setClass",[["11","Class 11"],["12","Class 12"]],S.profile.cls,function(v){S.profile.cls=v;store();drawSettings();});
  pills("setStream",[["pcm","PCM"],["pcb","PCB"],["pcmb","PCMB"]],S.profile.stream,function(v){S.profile.stream=v;store();drawSettings();});
  $("backupText").value=JSON.stringify(S);
}
function saveProfile(){
  if($("setName").value.trim())S.profile.name=$("setName").value.trim();
  if($("setExam").value)S.profile.exam=$("setExam").value;
  store();toast("Profile saved");
}
function copyBackup(){
  $("backupText").select();document.execCommand("copy");toast("Backup copied");
}
function toggleRestore(){$("restoreBox").classList.toggle("hidden");}
function restoreBackup(){
  try{S=migrate(JSON.parse($("restoreText").value));store();paint();toast("Restored");go("home");}
  catch(e){toast("Backup text is not valid");}
}
function resetApp(){
  if(!window.confirmReset){window.confirmReset=true;toast("Tap reset again to confirm");setTimeout(function(){window.confirmReset=false;},3500);return;}
  localStorage.removeItem(SAVE_KEY);location.reload();
}

async function init(){
  paint();bootDay();
  await loadIndex();
  fetch("build.txt").then(function(r){return r.text();}).then(function(t){$("buildNum").textContent=t.trim();}).catch(function(){});
  $("splashLogo").onerror=function(){this.style.display="none";};
  setTimeout(function(){
    $("splash").classList.add("gone");
    setTimeout(function(){$("splash").remove();},320);
    if(S.done&&S.profile.goal)go("home");else{go("onboard");step(1);}
  },1200);
}
init();
