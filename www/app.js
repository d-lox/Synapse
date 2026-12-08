/* =========================================================
   SYNAPSE V4 UI PATCH
   Mentor preview, About sheet and custom calendar
   ========================================================= */

var calendarState = {
  input: null,
  value: "",
  month: new Date().getMonth(),
  year: new Date().getFullYear()
};

/*
  Preserve newer save fields when an old save is migrated.
  This replaces the earlier migrate function because function
  declarations are available before the app starts loading.
*/
function migrate(old) {
  var n = copyObj(blankSave);

  n.meta = {
    aboutRead: false,
    aboutLater: false
  };

  if (!old || typeof old !== "object") return n;

  if (old.schema === 1) {
    n.prefs.theme = old.theme || n.prefs.theme;
    n.prefs.bright = old.bright || n.prefs.bright;
    n.done = false;
    return n;
  }

  n.profile = Object.assign(n.profile, old.profile || {});
  n.prefs = Object.assign(n.prefs, old.prefs || {});
  n.done = !!old.done;
  n.planner = old.planner || [];
  n.streak = Object.assign(n.streak, old.streak || {});
  n.today = Object.assign(n.today, old.today || {});
  n.daily = Object.assign(n.daily, old.daily || {});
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

function ensureV4SaveFields() {
  if (!S.meta) {
    S.meta = {
      aboutRead: false,
      aboutLater: false
    };
  }

  if (typeof S.meta.aboutRead !== "boolean") {
    S.meta.aboutRead = false;
  }

  if (typeof S.meta.aboutLater !== "boolean") {
    S.meta.aboutLater = false;
  }

  store();
}

function injectV4UI() {
  if (!$("home") || $("mentorHomeCard")) return;

  var header = $("home").querySelector(".homeTop");

  if (header) {
    var mentorCard = document.createElement("div");
    mentorCard.id = "mentorHomeCard";
    mentorCard.className = "card mentorCard";
    mentorCard.setAttribute("role", "button");
    mentorCard.setAttribute("tabindex", "0");

    mentorCard.innerHTML =
      '<div class="mentorOrb">✦</div>' +
      '<div class="mentorCopy">' +
        '<div class="label">Your offline study AI</div>' +
        '<h2>Synapse Mentor</h2>' +
        '<p>Ask doubts, create fresh quizzes and improve written answers.</p>' +
      '</div>' +
      '<div class="mentorArrow">›</div>';

    mentorCard.onclick = openMentorPreview;

    mentorCard.onkeydown = function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openMentorPreview();
      }
    };

    header.insertAdjacentElement("afterend", mentorCard);
  }

  injectAboutSetting();
  injectModals();
  connectCustomCalendars();
}

function injectAboutSetting() {
  if (!$("settings") || $("aboutSettingCard")) return;

  var danger = $("settings").querySelector(".danger");
  var card = document.createElement("div");

  card.id = "aboutSettingCard";
  card.className = "card aboutSetting";

  card.innerHTML =
    '<div class="aboutMark">i</div>' +
    '<div>' +
      '<b>About Synapse</b>' +
      '<p>Features, learning system, privacy and build information</p>' +
    '</div>' +
    '<span class="mentorArrow">›</span>';

  card.onclick = function () {
    openAbout(false);
  };

  if (danger) {
    danger.insertAdjacentElement("beforebegin", card);
  } else {
    $("settings").appendChild(card);
  }
}

function injectModals() {
  if ($("aboutModal")) return;

  var wrapper = document.createElement("div");

  wrapper.innerHTML =
    '<div id="aboutModal" class="synapseModal" aria-hidden="true">' +
      '<div class="synapseSheet">' +
        '<div class="sheetHandle"></div>' +
        '<div class="sheetHero">' +
          '<div class="mentorOrb">S</div>' +
          '<div>' +
            '<h1>About Synapse</h1>' +
            '<p>Learn it. Link it. Lock it in.</p>' +
          '</div>' +
        '</div>' +

        '<p>Synapse is a private, offline revision app built for NEET, JEE and Class 11–12 Board preparation.</p>' +

        '<div class="featureList">' +
          featureLine("◈", "Seven learning modes", "Summary, Topics, Flashcards, Formula Sheet, Play, Lab and Test.") +
          featureLine("↻", "Revisit system", "Wrong and weak questions return at increasing intervals.") +
          featureLine("⌁", "Connected learning", "Synapse analogies link related ideas across chapters and subjects.") +
          featureLine("✦", "Synapse Mentor", "The upcoming offline AI will explain doubts, create fresh questions and assess written answers.") +
          featureLine("▣", "Private by design", "No account, advertising or analytics. Study data stays on this device.") +
          featureLine("☁", "Backup control", "Progress can be copied and restored before updates or device changes.") +
        '</div>' +

        '<div class="card">' +
          '<div class="label">Current build</div>' +
          '<div class="kv">' +
            '<b>Synapse</b>' +
            '<span id="aboutBuild">Build -</span>' +
          '</div>' +
        '</div>' +

        '<div class="sheetActions">' +
          '<button class="readLater" onclick="aboutReadLater()">Read later</button>' +
          '<button class="primary small" onclick="aboutAccepted()">I’ve read it</button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div id="mentorModal" class="synapseModal" aria-hidden="true">' +
      '<div class="synapseSheet">' +
        '<div class="sheetHandle"></div>' +
        '<div class="sheetHero">' +
          '<div class="mentorOrb">✦</div>' +
          '<div>' +
            '<h1>Synapse Mentor</h1>' +
            '<p>Your upcoming offline study AI</p>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="label">AI engine status</div>' +
          '<h2>Not installed yet</h2>' +
          '<p class="muted">This button is being added now so its place in the app can be tested before the large offline model and native runtime are added.</p>' +
        '</div>' +

        '<div class="featureList">' +
          featureLine("?", "Ask a doubt", "Select a sentence, formula or topic and ask for another explanation.") +
          featureLine("∞", "Fresh tests", "Create a new set of questions from verified chapter content for each attempt.") +
          featureLine("✓", "Check written answers", "Compare your answer with the model answer and marking checklist.") +
          featureLine("⚡", "Target weak areas", "Use quiz history and Revisit data to recommend the next revision.") +
        '</div>' +

        '<div class="card">' +
          '<div class="label">Planned model</div>' +
          '<h2>Qwen3-4B-Instruct-2507</h2>' +
          '<p class="muted">A quantised model will be downloaded separately. It will not make every APK several gigabytes in size.</p>' +
        '</div>' +

        '<button class="primary" onclick="closeSynapseModal(\'mentorModal\')">Got it</button>' +
      '</div>' +
    '</div>' +

    '<div id="calendarModal" class="synapseModal" aria-hidden="true">' +
      '<div class="synapseSheet">' +
        '<div class="sheetHandle"></div>' +

        '<div class="calendarPresets">' +
          '<button onclick="calendarPreset(7)">In 1 week</button>' +
          '<button onclick="calendarPreset(30)">In 1 month</button>' +
          '<button onclick="calendarPreset(90)">In 3 months</button>' +
          '<button onclick="calendarPreset(180)">In 6 months</button>' +
        '</div>' +

        '<div class="calendarHeader">' +
          '<button onclick="moveCalendar(-1)" aria-label="Previous month">‹</button>' +
          '<h2 id="calendarMonthTitle">Month</h2>' +
          '<button onclick="moveCalendar(1)" aria-label="Next month">›</button>' +
        '</div>' +

        '<div class="calendarWeek">' +
          '<span>Sun</span>' +
          '<span>Mon</span>' +
          '<span>Tue</span>' +
          '<span>Wed</span>' +
          '<span>Thu</span>' +
          '<span>Fri</span>' +
          '<span>Sat</span>' +
        '</div>' +

        '<div id="calendarGrid" class="calendarGrid"></div>' +

        '<div class="sheetActions">' +
          '<button class="readLater" onclick="closeSynapseModal(\'calendarModal\')">Cancel</button>' +
          '<button class="primary small" onclick="chooseToday()">Today</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  while (wrapper.firstChild) {
    document.body.appendChild(wrapper.firstChild);
  }

  document.querySelectorAll(".synapseModal").forEach(function (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeSynapseModal(modal.id);
      }
    });
  });
}

function featureLine(icon, title, text) {
  return (
    '<div class="featureLine">' +
      '<div class="featureIcon">' + icon + '</div>' +
      '<div>' +
        '<strong>' + title + '</strong>' +
        '<span>' + text + '</span>' +
      '</div>' +
    '</div>'
  );
}

function openSynapseModal(id) {
  var modal = $(id);
  if (!modal) return;

  closeMenu();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  buzz(12);
}

function closeSynapseModal(id) {
  var modal = $(id);
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".synapseModal.open")) {
    document.body.style.overflow = "";
  }
}

function openMentorPreview() {
  openSynapseModal("mentorModal");
}

function openAbout(firstLaunch) {
  var build = $("buildNum") ? $("buildNum").textContent : "-";

  if ($("aboutBuild")) {
    $("aboutBuild").textContent = "Build " + build;
  }

  var laterButton = $("aboutModal")
    ? $("aboutModal").querySelector(".readLater")
    : null;

  if (laterButton) {
    laterButton.style.display = firstLaunch ? "" : "none";
  }

  openSynapseModal("aboutModal");
}

function aboutAccepted() {
  ensureV4SaveFields();

  S.meta.aboutRead = true;
  S.meta.aboutLater = false;

  store();
  closeSynapseModal("aboutModal");
  toast("About saved as read");
}

function aboutReadLater() {
  ensureV4SaveFields();

  S.meta.aboutRead = false;
  S.meta.aboutLater = true;

  store();
  closeSynapseModal("aboutModal");
  toast("It will appear next time");
}

function maybeShowFirstAbout() {
  ensureV4SaveFields();

  if (!S.done || S.meta.aboutRead) return;

  setTimeout(function () {
    openAbout(true);
  }, 1550);
}

/* ---------- Custom calendar ---------- */

function connectCustomCalendars() {
  [
    "examDateInput",
    "setExam",
    "planDate"
  ].forEach(function (id) {
    var input = $(id);
    if (!input || input.dataset.synapseCalendar === "yes") return;

    input.dataset.synapseCalendar = "yes";
    input.setAttribute("readonly", "readonly");
    input.setAttribute("inputmode", "none");

    input.addEventListener("click", function (event) {
      event.preventDefault();
      openCalendarFor(input);
    });

    input.addEventListener("focus", function () {
      input.blur();
      openCalendarFor(input);
    });
  });
}

function openCalendarFor(input) {
  calendarState.input = input;
  calendarState.value = input.value || "";

  var start;

  if (calendarState.value) {
    start = parseLocalDate(calendarState.value);
  } else if (S.profile.exam && input.id !== "planDate") {
    start = parseLocalDate(S.profile.exam);
  } else {
    start = new Date();
  }

  calendarState.month = start.getMonth();
  calendarState.year = start.getFullYear();

  drawCalendar();
  openSynapseModal("calendarModal");
}

function drawCalendar() {
  var monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  $("calendarMonthTitle").textContent =
    monthNames[calendarState.month] + " " + calendarState.year;

  var grid = $("calendarGrid");
  grid.innerHTML = "";

  var firstDay = new Date(
    calendarState.year,
    calendarState.month,
    1
  ).getDay();

  var daysThisMonth = new Date(
    calendarState.year,
    calendarState.month + 1,
    0
  ).getDate();

  var daysPreviousMonth = new Date(
    calendarState.year,
    calendarState.month,
    0
  ).getDate();

  for (var cell = 0; cell < 42; cell++) {
    var day;
    var monthOffset = 0;

    if (cell < firstDay) {
      day = daysPreviousMonth - firstDay + cell + 1;
      monthOffset = -1;
    } else if (cell >= firstDay + daysThisMonth) {
      day = cell - firstDay - daysThisMonth + 1;
      monthOffset = 1;
    } else {
      day = cell - firstDay + 1;
    }

    var date = new Date(
      calendarState.year,
      calendarState.month + monthOffset,
      day
    );

    var dateText = formatLocalDate(date);
    var button = document.createElement("button");

    button.className = "calendarDay";
    button.textContent = day;

    if (monthOffset !== 0) {
      button.classList.add("other");
    }

    if (dateText === today()) {
      button.classList.add("today");
    }

    if (dateText === calendarState.value) {
      button.classList.add("selected");
    }

    button.onclick = makeDateChooser(dateText);

    grid.appendChild(button);
  }
}

function makeDateChooser(dateText) {
  return function () {
    selectCalendarDate(dateText);
  };
}

function moveCalendar(change) {
  calendarState.month += change;

  if (calendarState.month < 0) {
    calendarState.month = 11;
    calendarState.year--;
  }

  if (calendarState.month > 11) {
    calendarState.month = 0;
    calendarState.year++;
  }

  drawCalendar();
  buzz(7);
}

function calendarPreset(days) {
  var date = new Date();

  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);

  calendarState.year = date.getFullYear();
  calendarState.month = date.getMonth();

  selectCalendarDate(formatLocalDate(date));
}

function chooseToday() {
  selectCalendarDate(today());
}

function selectCalendarDate(dateText) {
  if (!calendarState.input) return;

  calendarState.value = dateText;
  calendarState.input.value = dateText;

  if (calendarState.input.id === "examDateInput") {
    setExamDate(dateText);
  }

  if (calendarState.input.id === "setExam") {
    S.profile.exam = dateText;
    store();
  }

  calendarState.input.dispatchEvent(
    new Event("input", { bubbles: true })
  );

  closeSynapseModal("calendarModal");
  buzz(16);
}

function parseLocalDate(text) {
  var parts = String(text).split("-");

  if (parts.length !== 3) return new Date();

  return new Date(
    Number(parts[0]),
    Number(parts[1](https://github.com/about/press)) - 1,
    Number(parts[2](https://github.com/customer-stories)),
    12,
    0,
    0
  );
}

function formatLocalDate(date) {
  var year = date.getFullYear();
  var month = String(date.getMonth() + 1).padStart(2, "0");
  var day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

/* Wait until the existing app has loaded its chapter index and screen. */

setTimeout(function () {
  ensureV4SaveFields();
  injectV4UI();
  maybeShowFirstAbout();
}, 1350);
