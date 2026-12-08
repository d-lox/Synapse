
var $ = function(id){ return document.getElementById(id); };

var SAVE_KEY = "synapse.save";
var SCHEMA = 3;
var INDEX = null;
var topicCache = {};
var lastPage = "home";

var current = {
  subject: "physics",
  classNo: "11",
  chapter: null,
  topic: null,
  mode: null
};

var testState = {
  questions: [],
  i: 0,
  score: 0
};

var cardState = {
  cards: [],
  i: 0,
  show: false
};

var blankSave = {
  schema: SCHEMA,
  done: false,
  profile: {
    name: "",
    goal: "",
    cls: "12",
    stream: "pcb",
    exam: ""
  },
  prefs: {
    theme: "liquid",
    bright: "dark",
    font: "16",
    motion: "on",
    perf: "off",
    haptics: "on"
  },
  daily: {
    type: "chapters",
    target: 3
  },
  today: {
    date: "",
    chapters: 0,
    questions: 0,
    cards: 0,
    minutes: 0
  },
  streak: {
    last: "",
    count: 0
  },
  planner: [],
  progress: {
    chapters: {},
    topics: {},
    answers: {},
    bookmarks: {}
  },
  revisit: [],
  meta: {
    aboutRead: false
  }
};

function copyObj(obj){
  return JSON.parse(JSON.stringify(obj));
}

function migrate(old){
  var n = copyObj(blankSave);

  if(!old || typeof old !== "object"){
    return n;
  }

  if(old.schema === 1){
    n.prefs.theme = old.theme || n.prefs.theme;
    n.prefs.bright = old.bright || n.prefs.bright;
    n.done = false;
    return n;
  }

  n.done = !!old.done;
  n.profile = Object.assign(n.profile, old.profile || {});
  n.prefs = Object.assign(n.prefs, old.prefs || {});
  n.daily = Object.assign(n.daily, old.daily || {});
  n.today = Object.assign(n.today, old.today || {});
  n.streak = Object.assign(n.streak, old.streak || {});
  n.planner = old.planner || [];
  n.progress = Object.assign(n.progress, old.progress || {});
  n.progress.chapters = n.progress.chapters || {};
  n.progress.topics = n.progress.topics || {};
  n.progress.answers = n.progress.answers || {};
  n.progress.bookmarks = n.progress.bookmarks || {};
  n.revisit = old.revisit || [];
  n.meta = Object.assign(n.meta, old.meta || {});
  n.schema = SCHEMA;

  return n;
}

function loadSave(){
  try{
    var raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return copyObj(blankSave);
    return migrate(JSON.parse(raw));
  }catch(e){
    return copyObj(blankSave);
  }
}

var S = loadSave();

function store(){
  localStorage.setItem(SAVE_KEY, JSON.stringify(S));
}

var lastHapticAt = 0;

async function buzz(ms){
  if(!S || !S.prefs || S.prefs.haptics !== "on"){
    return;
  }

  var now = Date.now();

  if(now - lastHapticAt < 70){
    return;
  }

  lastHapticAt = now;

  try{
    var capacitor = window.Capacitor;
    var plugins = capacitor && capacitor.Plugins;
    var haptics = plugins && plugins.Haptics;

    if(haptics && haptics.impact){
      await haptics.impact({
        style: Number(ms || 8) >= 24 ? "MEDIUM" : "LIGHT"
      });
      return;
    }
    
  }catch(error){
    console.log("Native haptic unavailable", error);
  }

  if(navigator.vibrate){
    navigator.vibrate(ms || 12);
  }
}

function toast(text){
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(window.toastT);
  window.toastT = setTimeout(function(){
    $("toast").classList.remove("show");
  }, 2100);
}

function today(){
  var d = new Date();
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function esc(s){
  return String(s || "").replace(/[<>&]/g, function(c){
    return {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;"
    }[c];
  });
}

function pretty(dateText){
  if(!dateText) return "-";
  var p = dateText.split("-");
  if(p.length !== 3) return dateText;
  var m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return parseInt(p[2],10) + " " + m[parseInt(p[1],10)-1] + " " + p[0];
}

function bootDay(){
  var t = today();

  if(S.today.date !== t){
    S.today = {
      date: t,
      chapters: 0,
      questions: 0,
      cards: 0,
      minutes: 0
    };
  }

  if(S.streak.last !== t){
    var y = new Date();
    y.setDate(y.getDate() - 1);
    var yesterday =
      y.getFullYear() + "-" +
      String(y.getMonth() + 1).padStart(2, "0") + "-" +
      String(y.getDate()).padStart(2, "0");

    if(S.streak.last === yesterday){
      S.streak.count = (S.streak.count || 0) + 1;
    }else if(S.streak.last){
      S.streak.count = 1;
    }else{
      S.streak.count = 1;
    }

    S.streak.last = t;
  }

  if(!S.meta) S.meta = { aboutRead:false };

  store();
}

function paint(){
  var h = document.documentElement;
  h.setAttribute("data-theme", S.prefs.theme);
  h.setAttribute("data-bright", S.prefs.bright);
  h.setAttribute("data-motion", S.prefs.motion);
  h.setAttribute("data-perf", S.prefs.perf);
  h.style.setProperty("--font", S.prefs.font + "px");
}

function go(id){
  document.querySelectorAll(".page").forEach(function(p){
    p.classList.remove("active");
  });

  $(id).classList.add("active");

  if(id !== "settings"){
    lastPage = id;
  }

  window.scrollTo(0,0);

  if(id === "home") drawHome();
  if(id === "settings") drawSettings();
}

function openMenu(){
  drawMenu();
  $("menu").classList.add("open");
  $("shade").classList.add("open");
  buzz(10);
}

function closeMenu(){
  $("menu").classList.remove("open");
  $("shade").classList.remove("open");
}

function step(n){
  [1,2,3,4].forEach(function(i){
    $("ob" + i).classList.toggle("hidden", i !== n);
    $("dot" + i).className = i <= n ? "on" : "";
  });
}

function pickGoal(goal){
  S.profile.goal = goal;

  if(goal === "boards"){
    drawClassStream();
    step(2);
  }else{
    S.profile.cls = "12";
    step(3);
  }

  store();
  buzz(10);
}

function drawClassStream(){
  pills("classPick", [
    ["11","Class 11"],
    ["12","Class 12"]
  ], S.profile.cls, function(v){
    S.profile.cls = v;
    store();
    drawClassStream();
  });

  pills("streamPick", [
    ["pcm","PCM"],
    ["pcb","PCB"],
    ["pcmb","PCMB"]
  ], S.profile.stream, function(v){
    S.profile.stream = v;
    store();
    drawClassStream();
  });
}

function backFromName(){
  return S.profile.goal === "boards" ? 2 : 1;
}

function saveName(){
  var v = $("nameInput").value.trim();

  if(!v){
    toast("Enter your name");
    return;
  }

  S.profile.name = v;
  store();
  drawPresets();
  step(4);
}

function presetYear(){
  var d = new Date();
  return d.getMonth() >= 5 ? d.getFullYear() + 1 : d.getFullYear();
}

function plusMonths(n){
  var d = new Date();
  d.setMonth(d.getMonth() + n);
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

function drawPresets(){
  var y = presetYear();
  var g = S.profile.goal;
  var arr = [];

  if(g === "neet"){
    arr.push(["NEET " + y, y + "-05-03"]);
  }

  if(g === "jee"){
    arr.push(["JEE Jan " + y, y + "-01-24"]);
    arr.push(["JEE Apr " + y, y + "-04-04"]);
    arr.push(["JEE Advanced " + y, y + "-05-24"]);
  }

  arr.push(["Boards " + y, y + "-02-17"]);
  arr.push(["In 3 months", plusMonths(3)]);
  arr.push(["In 6 months", plusMonths(6)]);

  var w = $("presetDates");
  w.innerHTML = "";

  arr.forEach(function(a){
    var b = document.createElement("button");
    b.textContent = a[0];
    if(S.profile.exam === a[1]) b.className = "on";
    b.onclick = function(){
      setExamDate(a[1]);
    };
    w.appendChild(b);
  });
}

function setExamDate(d){
  S.profile.exam = d;
  $("examDateInput").value = d;

  var n = daysLeft();
  $("datePreview").textContent = pretty(d) + " · " + (n >= 0 ? n + " days left" : "date passed");

  store();
  drawPresets();
  buzz(10);
}

function finishOnboarding(){
  if(!$("examDateInput").value && !S.profile.exam){
    toast("Choose your target date");
    return;
  }

  if($("examDateInput").value){
    S.profile.exam = $("examDateInput").value;
  }

  S.done = true;
  store();
  go("home");
  maybeShowAbout();
}

function daysLeft(){
  if(!S.profile.exam) return 0;

  var a = new Date(today() + "T00:00:00");
  var b = new Date(S.profile.exam + "T00:00:00");

  return Math.round((b - a) / 86400000);
}

function pills(id, list, current, fn){
  var w = $(id);
  if(!w) return;

  w.innerHTML = "";

  list.forEach(function(x){
    var b = document.createElement("button");
    b.textContent = x[1];

    if(String(current) === String(x[0])){
      b.className = "on";
    }

    b.onclick = function(){
      fn(x[0]);
      buzz(8);
    };

    w.appendChild(b);
  });
}

async function loadIndex(){
  try{
    var r = await fetch("data/chapters.json");
    INDEX = await r.json();
  }catch(e){
    INDEX = { subjects: [] };
    toast("Chapter data could not load");
  }
}

function subjectKeys(){
  var g = S.profile.goal;
  var stream = S.profile.stream;

  if(g === "jee") return ["physics","chemistry"];
  if(g === "neet") return ["physics","chemistry","biology"];

  if(stream === "pcm") return ["physics","chemistry","maths"];
  if(stream === "pcmb") return ["physics","chemistry","biology","maths"];

  return ["physics","chemistry","biology"];
}

function classList(){
  return S.profile.goal === "boards" ? [S.profile.cls] : ["11","12"];
}

function getSubject(key){
  return (INDEX.subjects || []).find(function(s){
    return s.key === key;
  });
}

function getChapters(subject, classNo){
  var s = getSubject(subject);
  if(!s || !s.classes || !s.classes[classNo]) return [];
  return s.classes[classNo];
}

function chapterKey(subject, classNo, chapter){
  return subject + "|" + classNo + "|" + chapter.id;
}

function openedCount(){
  return Object.keys(S.progress.chapters || {}).length;
}

function drawHome(){
  addMentorCard();

  var h = new Date().getHours();
  $("greeting").textContent = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  $("homeName").textContent = S.profile.name || "Student";

  var list = $("subjectList");
  list.innerHTML = "";

  subjectKeys().forEach(function(k){
    var s = getSubject(k);
    if(!s) return;

    var total = 0;
    var opened = 0;

    classList().forEach(function(c){
      var chapters = getChapters(k,c);
      total += chapters.length;

      chapters.forEach(function(ch){
        if(S.progress.chapters[chapterKey(k,c,ch)]) opened++;
      });
    });

    var div = document.createElement("div");
    div.className = "item";
    div.innerHTML =
      '<div class="num">' + esc(s.icon) + '</div>' +
      '<div style="flex:1">' +
        '<b>' + esc(s.name) + '</b>' +
        '<span>' + (total ? total + " chapters · " + opened + " opened" : "Coming later") + '</span>' +
      '</div>' +
      '<span>›</span>';

    div.onclick = function(){
      if(!total){
        toast("Mathematics comes later");
      }else{
        openSubject(k);
      }
    };

    list.appendChild(div);
  });

  var q = practiceQuestions(false).length;
  $("practiceText").textContent = q ? q + " questions from opened chapters" : "Open Oscillations first to unlock mixed practice.";
}

function addMentorCard(){
  if($("mentorHomeCard")) return;

  var header = $("home").querySelector(".homeTop");
  if(!header) return;

  var card = document.createElement("div");
  card.id = "mentorHomeCard";
  card.className = "card aiCard";
  card.innerHTML =
    '<div class="aiOrb">✦</div>' +
    '<div style="flex:1;min-width:0">' +
      '<div class="label">Offline AI coming next</div>' +
      '<h2>Synapse Mentor</h2>' +
      '<p>Fresh quizzes, doubt solving and written-answer checking will live here.</p>' +
    '</div>' +
    '<div class="aiArrow">›</div>';

  card.onclick = openMentorPreview;
  header.insertAdjacentElement("afterend", card);
}

function openMentorPreview(){
  $("modeTitle").textContent = "Synapse Mentor";
  $("modeMeta").textContent = "Offline AI preview";

  $("modeBody").innerHTML =
    '<div class="card">' +
      '<div class="label">Status</div>' +
      '<h2>AI is planned next, not active yet</h2>' +
      '<p class="muted">This rescue build restores the app first. Real offline AI needs a native Android runtime and a downloaded model, so it should be added after this UI is stable.</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">What it will do</div>' +
      '<p>• Create fresh quizzes from verified chapter content.</p>' +
      '<p>• Explain doubts from the exact topic you are reading.</p>' +
      '<p>• Check subjective answers using model answers and marking points.</p>' +
      '<p>• Suggest what to revise next from wrong answers and Revisit history.</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">Planned model direction</div>' +
      '<h2>Qwen family, small quantised model</h2>' +
      '<p class="muted">We will test a small 4-bit model first. The model file should be downloaded separately, not packed inside every APK.</p>' +
    '</div>';

  go("mode");
}

function drawMenu(){
  $("menuName").textContent = S.profile.name || "Student";
  $("menuGoal").textContent = goalText();
  $("menuDate").textContent = pretty(S.profile.exam);

  var n = daysLeft();
  $("menuDays").textContent = n > 0 ? n : n === 0 ? "Today" : "Done";
  $("menuDaysText").textContent = n > 0 ? (n === 1 ? "day left" : "days left") : n === 0 ? "all the best" : "set new target";
  $("menuBar").style.width = (n > 0 ? Math.max(5, Math.min(100, 100 - (n / 365 * 100))) : 100) + "%";

  $("menuStreak").textContent = S.streak.count || 1;
  $("menuOpened").textContent = openedCount();

  pills("goalTypeRow", [
    ["chapters","Chapters"],
    ["questions","Questions"],
    ["cards","Cards"],
    ["minutes","Minutes"]
  ], S.daily.type, function(v){
    S.daily.type = v;
    store();
    drawMenu();
  });

  $("dailyGoalNum").textContent = S.daily.target;
  var done = S.today[S.daily.type] || 0;
  $("dailyGoalText").textContent = done + " / " + S.daily.target + " today";
  $("dailyGoalBar").style.width = Math.min(100, done / S.daily.target * 100) + "%";

  drawPlanner();
}

function goalText(){
  var g = S.profile.goal || "";

  if(g === "boards"){
    return "Boards · Class " + S.profile.cls + " · " + S.profile.stream.toUpperCase();
  }

  return g ? g.toUpperCase() : "Target not set";
}

function changeDailyGoal(n){
  S.daily.target = Math.max(1, Math.min(99, (S.daily.target || 3) + n));
  store();
  drawMenu();
}

function drawPlanner(){
  var w = $("plannerList");
  w.innerHTML = "";

  if(!S.planner.length){
    w.innerHTML = '<p class="muted">No plan added yet.</p>';
    return;
  }

  S.planner.sort(function(a,b){
    return a.date > b.date ? 1 : -1;
  });

  S.planner.forEach(function(p,i){
    var d = document.createElement("div");
    d.className = "item";
    d.innerHTML =
      '<div class="num">📌</div>' +
      '<div style="flex:1">' +
        '<b>' + esc(p.title) + '</b>' +
        '<span>' + pretty(p.date) + '</span>' +
      '</div>' +
      '<button>×</button>';

    d.querySelector("button").onclick = function(){
      S.planner.splice(i,1);
      store();
      drawPlanner();
    };

    w.appendChild(d);
  });
}

function addPlan(){
  var title = $("planTitle").value.trim();
  var date = $("planDate").value;

  if(!title || !date){
    toast("Add title and date");
    return;
  }

  S.planner.push({
    title: title,
    date: date
  });

  $("planTitle").value = "";
  $("planDate").value = "";

  store();
  drawPlanner();
  toast("Plan added");
}

function openSubject(key){
  current.subject = key;
  current.classNo = classList()[0];
  drawChapters();
  go("chapters");
}

function drawChapters(){
  var s = getSubject(current.subject);
  var classes = classList();

  $("subjectTitle").textContent = s ? s.name : "Subject";

  $("classTabsCard").classList.toggle("hidden", classes.length < 2);

  pills("classTabs", classes.map(function(c){
    return [c, "Class " + c];
  }), current.classNo, function(v){
    current.classNo = v;
    drawChapters();
  });

  var chapters = getChapters(current.subject, current.classNo);
  $("subjectMeta").textContent = "Class " + current.classNo + " · " + chapters.length + " chapters";

  var w = $("chapterList");
  w.innerHTML = "";

  chapters.forEach(function(ch,i){
    var key = chapterKey(current.subject,current.classNo,ch);
    var opened = !!S.progress.chapters[key];

    var div = document.createElement("div");
    div.className = "item";
    div.innerHTML =
      '<div class="num">' + (opened ? "✓" : i + 1) + '</div>' +
      '<div style="flex:1">' +
        '<b>' + esc(ch.title) + '</b>' +
        '<span>' + (ch.path ? "Content ready" : "UI ready, content later") + '</span>' +
      '</div>' +
      '<span>›</span>';

    div.onclick = function(){
      openChapter(ch);
    };

    w.appendChild(div);
  });
}

function openChapter(chapter){
  current.chapter = chapter;
  current.topic = null;

  var key = chapterKey(current.subject, current.classNo, chapter);

  if(!S.progress.chapters[key]){
    S.progress.chapters[key] = {
      opened: today(),
      visits: 1
    };
    S.today.chapters = (S.today.chapters || 0) + 1;
  }else{
    S.progress.chapters[key].visits++;
  }

  store();

  $("chapterTitle").textContent = chapter.title;
  $("chapterMeta").textContent = (getSubject(current.subject) || {}).name + " · Class " + current.classNo;

  drawModes();
  go("hub");
}

function drawModes(){
  var modes = [
    ["summary","📘","Summary","Short chapter revision"],
    ["topics","🧠","Topics","Concept by concept reading"],
    ["flashcards","🃏","Flashcards","Fast active recall"],
    ["formula","√","Formula Sheet","Formulas, units and meanings"],
    ["play","🎮","Play","Interactive game frame"],
    ["lab","🔬","Lab","Experiment simulator frame"],
    ["test","📝","Test","Objective and subjective practice"]
  ];

  var w = $("modeList");
  w.innerHTML = "";

  modes.forEach(function(m){
    var b = document.createElement("button");
    b.className = "card modeCard";
    b.innerHTML =
      '<em>' + m[1] + '</em>' +
      '<b>' + m[2] + '</b>' +
      '<span>' + m[3] + '</span>';

    b.onclick = function(){
      openMode(m[0], m[2]);
    };

    w.appendChild(b);
  });
}

function toggleBookmark(){
  if(!current.chapter) return;

  var key = chapterKey(current.subject, current.classNo, current.chapter);

  if(S.progress.bookmarks[key]){
    delete S.progress.bookmarks[key];
    toast("Bookmark removed");
  }else{
    S.progress.bookmarks[key] = {
      title: current.chapter.title,
      date: today()
    };
    toast("Bookmarked");
  }

  store();
}

async function loadTopic(ch){
  if(!ch || !ch.path) return null;

  if(topicCache[ch.path]){
    return topicCache[ch.path];
  }

  try{
    var r = await fetch(ch.path);
    var t = await r.json();
    topicCache[ch.path] = t;
    return t;
  }catch(e){
    toast("Topic file could not load");
    return null;
  }
}

async function openMode(mode,title){
  current.mode = mode;

  $("modeTitle").textContent = title;
  $("modeMeta").textContent = current.chapter ? current.chapter.title : "";
  $("modeBody").innerHTML = '<div class="card"><p class="muted">Loading...</p></div>';

  go("mode");

  var topic = await loadTopic(current.chapter);
  current.topic = topic;

  if(!topic && ["summary","topics","flashcards","formula","test"].indexOf(mode) >= 0){
    $("modeBody").innerHTML = empty("Content not added yet", "This screen is ready. Add the chapter JSON file later.");
    return;
  }

  if(mode === "summary") renderSummary(topic);
  if(mode === "topics") renderTopics(topic);
  if(mode === "flashcards") renderFlashcards(topic);
  if(mode === "formula") renderFormulas(topic);
  if(mode === "test") startTest(topic);
  if(mode === "play") renderComing("🎮", "Play engine comes next", "Slider, matching and sequencing games will be added after the app is stable.");
  if(mode === "lab") renderComing("🔬", "Lab engine comes next", "SHM, waves, optics and chemistry simulators will be built as reusable engines.");
}

function empty(h,p){
  return '<div class="card"><h2>' + esc(h) + '</h2><p class="muted">' + esc(p) + '</p></div>';
}

function renderComing(icon,h,p){
  $("modeBody").innerHTML =
    '<div class="card" style="text-align:center;padding:42px 20px">' +
      '<div style="font-size:52px">' + icon + '</div>' +
      '<h2>' + esc(h) + '</h2>' +
      '<p class="muted">' + esc(p) + '</p>' +
    '</div>';
}

function renderSummary(t){
  var html =
    '<div class="card">' +
      '<div class="label">Summary</div>' +
      '<h2>' + esc(t.chapter) + '</h2>' +
      '<p>' + esc(t.summary.short) + '</p>' +
    '</div>';

  html += (t.summary.points || []).map(function(x){
    return '<div class="item">' +
      '<div class="num">•</div>' +
      '<div><b>' + esc(x.title) + '</b><span>' + esc(x.text) + '</span></div>' +
    '</div>';
  }).join("");

  $("modeBody").innerHTML = html;
}

function renderTopics(t){
  $("modeBody").innerHTML = (t.topics || []).map(function(x,i){
    return '<div class="card">' +
      '<div class="label">Topic ' + (i+1) + '</div>' +
      '<h2>' + esc(x.title) + '</h2>' +
      '<p>' + esc(x.body) + '</p>' +
      '<div class="bar"><i style="width:100%"></i></div>' +
    '</div>';
  }).join("");
}

function renderFormulas(t){
  $("modeBody").innerHTML = (t.formulas || []).map(function(f){
    return '<div class="card">' +
      '<div class="label">' + esc(f.name) + '</div>' +
      '<div class="formula">' + esc(f.expression) + '</div>' +
      '<p>' + esc(f.meaning) + '</p>' +
      '<p class="muted">Units: ' + esc(f.units) + '</p>' +
    '</div>';
  }).join("");
}

function renderFlashcards(t){
  cardState = {
    cards: t.flashcards || [],
    i: 0,
    show: false
  };

  drawFlashcard();
}

function drawFlashcard(){
  var c = cardState.cards[cardState.i];

  if(!c){
    $("modeBody").innerHTML = empty("No flashcards yet", "Add flashcards in the topic JSON.");
    return;
  }

  $("modeBody").innerHTML =
    '<div class="card flash" onclick="revealCard()">' +
      '<div>' +
        '<div class="label">Flashcard ' + (cardState.i + 1) + ' / ' + cardState.cards.length + '</div>' +
        '<h2>' + esc(c.front) + '</h2>' +
        '<div id="cardAns" class="answerBox ' + (cardState.show ? "show" : "") + '">' + esc(c.back) + '</div>' +
        '<p class="muted">Tap the card to reveal.</p>' +
      '</div>' +
    '</div>' +
    '<div class="grid2">' +
      '<button onclick="rateCard(false)">Shaky</button>' +
      '<button class="primary small" onclick="rateCard(true)">Got it</button>' +
    '</div>';
}

function revealCard(){
  cardState.show = true;
  drawFlashcard();
}

function rateCard(ok){
  S.today.cards = (S.today.cards || 0) + 1;
  store();

  cardState.i = (cardState.i + 1) % cardState.cards.length;
  cardState.show = false;
  drawFlashcard();
}

function startTest(t){
  testState = {
    questions: t.questions || [],
    i: 0,
    score: 0
  };

  drawQuestion();
}

function drawQuestion(){
  var q = testState.questions[testState.i];

  if(!q){
    $("modeBody").innerHTML = empty("No questions yet", "Add questions in the topic JSON.");
    return;
  }

  var html =
    '<div class="card">' +
      '<div class="label">Question ' + (testState.i + 1) + ' / ' + testState.questions.length + '</div>' +
      '<h2>' + esc(q.question) + '</h2>';

  if(q.type === "mcq"){
    html += (q.options || []).map(function(o,i){
      return '<button class="option" onclick="answerMcq(' + i + ')">' + esc(o) + '</button>';
    }).join("");
  }else{
    html +=
      '<textarea id="subjectiveAns" placeholder="Write your answer here"></textarea>' +
      '<button class="primary small" onclick="showSubjective()">Show model answer</button>';
  }

  html += '</div>';

  $("modeBody").innerHTML = html;
}

function answerMcq(i){
  var q = testState.questions[testState.i];
  var btns = document.querySelectorAll(".option");

  btns.forEach(function(b,k){
    b.disabled = true;

    if(k === q.answer) b.classList.add("correct");
    if(k === i && k !== q.answer) b.classList.add("wrong");
  });

  var ok = i === q.answer;

  if(ok){
    testState.score++;
  }else{
    addRevisit(q);
  }

  S.today.questions = (S.today.questions || 0) + 1;
  S.progress.answers[q.id] = {
    last: today(),
    correct: ok
  };

  store();

  $("modeBody").innerHTML +=
    '<div class="card">' +
      '<div class="label">' + (ok ? "Correct" : "Revisit later") + '</div>' +
      '<p>' + esc(q.explanation) + '</p>' +
      '<button class="primary small" onclick="nextQuestion()">Next</button>' +
    '</div>';
}

function showSubjective(){
  var q = testState.questions[testState.i];

  $("modeBody").innerHTML =
    '<div class="card">' +
      '<div class="label">Model answer</div>' +
      '<p>' + esc(q.modelAnswer) + '</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">Marking checklist</div>' +
      (q.checklist || []).map(function(x){
        return '<label class="item"><input type="checkbox" class="mark"> <span>' + esc(x) + '</span></label>';
      }).join("") +
      '<button class="primary small" onclick="gradeSubjective()">Save self-score</button>' +
    '</div>';
}

function gradeSubjective(){
  var marks = document.querySelectorAll(".mark");
  var total = marks.length;
  var got = [].slice.call(marks).filter(function(x){
    return x.checked;
  }).length;

  if(total && got < Math.ceil(total * .6)){
    addRevisit(testState.questions[testState.i]);
  }

  testState.score += total ? got / total : 0;
  S.today.questions = (S.today.questions || 0) + 1;
  store();

  toast("Saved " + got + " / " + total);
  nextQuestion();
}

function nextQuestion(){
  testState.i++;

  if(testState.i >= testState.questions.length){
    $("modeBody").innerHTML =
      '<div class="card">' +
        '<div class="label">Test complete</div>' +
        '<h2>Score: ' + Math.round(testState.score) + ' / ' + testState.questions.length + '</h2>' +
        '<p class="muted">Wrong or weak questions were added to Revisit.</p>' +
      '</div>';
  }else{
    drawQuestion();
  }
}

function addRevisit(q){
  var id = q.id || ("q" + Date.now());

  S.revisit = S.revisit.filter(function(x){
    return x.id !== id;
  });

  var d = new Date();
  d.setDate(d.getDate() + 1);

  S.revisit.push({
    id: id,
    question: q.question,
    due: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"),
    interval: 1,
    chapter: current.chapter ? current.chapter.title : "",
    path: current.chapter ? current.chapter.path : ""
  });
}

function practiceQuestions(){
  var arr = [];

  Object.keys(S.progress.chapters).forEach(function(k){
    var parts = k.split("|");
    var ch = getChapters(parts[0], parts[1]).find(function(c){
      return c.id === parts[2];
    });

    if(ch && ch.path && topicCache[ch.path] && topicCache[ch.path].questions){
      topicCache[ch.path].questions.forEach(function(q){
        arr.push(q);
      });
    }
  });

  return arr;
}

async function startPracticeMix(){
  var opened = Object.keys(S.progress.chapters);

  for(var i=0;i<opened.length;i++){
    var p = opened[i].split("|");
    var ch = getChapters(p[0], p[1]).find(function(c){
      return c.id === p[2];
    });

    if(ch && ch.path){
      await loadTopic(ch);
    }
  }

  var qs = practiceQuestions();

  if(!qs.length){
    toast("Open Oscillations first");
    return;
  }

  current.chapter = {
    title: "Practice Mix"
  };

  $("modeTitle").textContent = "Practice Mix";
  $("modeMeta").textContent = qs.length + " available questions";

  testState = {
    questions: qs.slice(0,10),
    i: 0,
    score: 0
  };

  go("mode");
  drawQuestion();
}

function openRevisit(){
  $("modeTitle").textContent = "Revisit";
  $("modeMeta").textContent = "Questions scheduled for repair";

  if(!S.revisit.length){
    $("modeBody").innerHTML = empty("Nothing to revisit", "Wrong or weak questions will appear here.");
    go("mode");
    return;
  }

  $("modeBody").innerHTML = S.revisit.map(function(x){
    return '<div class="card">' +
      '<div class="label">' + (x.due <= today() ? "Due now" : "Due " + pretty(x.due)) + '</div>' +
      '<h2>' + esc(x.chapter || "Question") + '</h2>' +
      '<p>' + esc(x.question) + '</p>' +
    '</div>';
  }).join("");

  go("mode");
}

async function openFormulaVault(){
  var opened = Object.keys(S.progress.chapters);

  for(var i=0;i<opened.length;i++){
    var p = opened[i].split("|");
    var ch = getChapters(p[0], p[1]).find(function(c){
      return c.id === p[2];
    });

    if(ch && ch.path){
      await loadTopic(ch);
    }
  }

  var formulas = [];

  Object.keys(topicCache).forEach(function(k){
    (topicCache[k].formulas || []).forEach(function(f){
      formulas.push(f);
    });
  });

  $("modeTitle").textContent = "Formula Vault";
  $("modeMeta").textContent = formulas.length + " formulas";

  if(!formulas.length){
    $("modeBody").innerHTML = empty("No formulas yet", "Open Oscillations first.");
  }else{
    $("modeBody").innerHTML = formulas.map(function(f){
      return '<div class="card">' +
        '<div class="label">' + esc(f.name) + '</div>' +
        '<div class="formula">' + esc(f.expression) + '</div>' +
        '<p>' + esc(f.meaning) + '</p>' +
      '</div>';
    }).join("");
  }

  go("mode");
}

function drawSettings(){
  pills("themeRow", [
    ["glass","Glass"],
    ["liquid","Liquid"],
    ["clay","Clay"],
    ["skeuo","Skeuo"],
    ["maxi","Max"],
    ["spatial","Spatial"]
  ], S.prefs.theme, function(v){
    S.prefs.theme = v;
    paint();
    store();
    drawSettings();
  });

  pills("brightRow", [
    ["dark","Dark"],
    ["light","Light"],
    ["amoled","AMOLED"]
  ], S.prefs.bright, function(v){
    S.prefs.bright = v;
    paint();
    store();
    drawSettings();
  });

  pills("fontRow", [
    ["15","Small"],
    ["16","Normal"],
    ["18","Large"],
    ["20","Extra"]
  ], S.prefs.font, function(v){
    S.prefs.font = v;
    paint();
    store();
    drawSettings();
  });

  pills("motionRow", [
    ["on","Animations"],
    ["off","Reduced motion"]
  ], S.prefs.motion, function(v){
    S.prefs.motion = v;
    paint();
    store();
    drawSettings();
  });

  pills("perfRow", [
    ["off","Full effects"],
    ["on","Performance"]
  ], S.prefs.perf, function(v){
    S.prefs.perf = v;
    paint();
    store();
    drawSettings();
  });

  pills("hapticRow", [
    ["on","Haptics on"],
    ["off","Haptics off"]
  ], S.prefs.haptics, function(v){
    S.prefs.haptics = v;
    store();
    drawSettings();
  });

  $("setName").value = S.profile.name || "";
  $("setExam").value = S.profile.exam || "";

  pills("setGoal", [
    ["neet","NEET"],
    ["jee","JEE"],
    ["boards","Boards"]
  ], S.profile.goal, function(v){
    S.profile.goal = v;
    store();
    drawSettings();
  });

  $("boardSettings").classList.toggle("hidden", S.profile.goal !== "boards");

  pills("setClass", [
    ["11","Class 11"],
    ["12","Class 12"]
  ], S.profile.cls, function(v){
    S.profile.cls = v;
    store();
    drawSettings();
  });

  pills("setStream", [
    ["pcm","PCM"],
    ["pcb","PCB"],
    ["pcmb","PCMB"]
  ], S.profile.stream, function(v){
    S.profile.stream = v;
    store();
    drawSettings();
  });

  $("backupText").value = JSON.stringify(S);

  addAboutSetting();
}

function addAboutSetting(){
  if($("aboutSetting")) return;

  var danger = document.querySelector("#settings .danger");
  var card = document.createElement("div");

  card.id = "aboutSetting";
  card.className = "card";
  card.innerHTML =
    '<div class="label">About</div>' +
    '<h2>About Synapse</h2>' +
    '<p class="muted">Features, offline promise, AI plan and current build.</p>' +
    '<button class="primary small" onclick="openAbout()">Open about</button>';

  if(danger){
    danger.parentNode.insertBefore(card, danger);
  }else{
    $("settings").appendChild(card);
  }
}

function openAbout(){
  $("modeTitle").textContent = "About Synapse";
  $("modeMeta").textContent = "Offline revision system";

  var build = $("buildNum") ? $("buildNum").textContent : "-";

  $("modeBody").innerHTML =
    '<div class="card">' +
      '<div class="label">What Synapse is</div>' +
      '<h2>Learn it. Link it. Lock it in.</h2>' +
      '<p>Synapse is an offline revision app for NEET, JEE and Class 11–12 Boards. It turns chapters into summaries, topics, flashcards, formula sheets, tests and future mini-games.</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">Privacy</div>' +
      '<p>No login. No ads. No analytics. Your study data stays on your device and in your backup text.</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">Synapse Mentor</div>' +
      '<p>The AI will later create fresh quizzes, explain doubts and check subjective answers using verified local chapter content.</p>' +
    '</div>' +
    '<div class="card">' +
      '<div class="label">Build</div>' +
      '<h2>Build ' + esc(build) + '</h2>' +
      '<p class="muted">Schema v3. App ID stays app.synapse.study.</p>' +
    '</div>';

  S.meta.aboutRead = true;
  store();
  go("mode");
}

function maybeShowAbout(){
  if(S.meta && S.meta.aboutRead) return;

  setTimeout(function(){
    if(!S.done) return;

    $("modeTitle").textContent = "Welcome to Synapse";
    $("modeMeta").textContent = "Read once";

    $("modeBody").innerHTML =
      '<div class="card">' +
        '<div class="label">About Synapse</div>' +
        '<h2>Private offline revision</h2>' +
        '<p>Synapse helps you revise chapters through summaries, topics, flashcards, formula sheets, tests, Revisit and future mini-games.</p>' +
      '</div>' +
      '<div class="card">' +
        '<div class="label">Coming next</div>' +
        '<h2>Synapse Mentor</h2>' +
        '<p class="muted">The offline AI will generate fresh quizzes, explain doubts and check written answers after the app is stable.</p>' +
      '</div>' +
      '<div class="grid2">' +
        '<button onclick="go(\'home\')">Read later</button>' +
        '<button class="primary small" onclick="S.meta.aboutRead=true;store();go(\'home\')">I’ve read it</button>' +
      '</div>';

    go("mode");
  }, 900);
}

function saveProfile(){
  if($("setName").value.trim()){
    S.profile.name = $("setName").value.trim();
  }

  if($("setExam").value){
    S.profile.exam = $("setExam").value;
  }

  store();
  toast("Profile saved");
}

function copyBackup(){
  $("backupText").select();
  document.execCommand("copy");
  toast("Backup copied");
}

function toggleRestore(){
  $("restoreBox").classList.toggle("hidden");
}

function restoreBackup(){
  try{
    S = migrate(JSON.parse($("restoreText").value));
    store();
    paint();
    toast("Restored");
    go("home");
  }catch(e){
    toast("Backup text is not valid");
  }
}

function resetApp(){
  if(!window.confirmReset){
    window.confirmReset = true;
    toast("Tap reset again to confirm");
    setTimeout(function(){
      window.confirmReset = false;
    }, 3500);
    return;
  }

  localStorage.removeItem(SAVE_KEY);
  location.reload();
}

async function init(){
  paint();
  bootDay();

  await loadIndex();

  fetch("build.txt")
    .then(function(r){ return r.text(); })
    .then(function(t){ $("buildNum").textContent = t.trim(); })
    .catch(function(){});

  $("splashLogo").onerror = function(){
    this.style.display = "none";
  };

  if($("examDateInput")){
    $("examDateInput").addEventListener("change", function(){
      if(this.value) setExamDate(this.value);
    });
  }

  setTimeout(function(){
    $("splash").classList.add("gone");

    setTimeout(function(){
      if($("splash")) $("splash").remove();
    }, 300);

    if(S.done && S.profile.goal){
      go("home");
      maybeShowAbout();
    }else{
      go("onboard");
      step(1);
    }
  }, 1200);
}
document.addEventListener("pointerdown", function(event){
  var target = event.target.closest(
    "button, .tap, .item, .aiCard, .modeCard"
  );

  if(target && !target.disabled){
    buzz(8);
  }
}, {
  passive: true
});

init();
