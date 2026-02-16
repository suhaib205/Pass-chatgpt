// ====== Simple SPA Router (GitHub Pages friendly) ======
const views = {
  landing: document.getElementById("view-landing"),
  dashboard: document.getElementById("view-dashboard"),
  subjects: document.getElementById("view-subjects"),
  subject: document.getElementById("view-subject"),
  quiz: document.getElementById("view-quiz"),
};

function showView(name) {
  Object.values(views).forEach(v => v.classList.add("hidden"));
  views[name].classList.remove("hidden");
}

// ====== Mock Data ======
const DATA = {
  user: { name: "Student" },
  dashboard: {
    answered: 278,
    accuracy: 30,
    chaptersDone: 5,
    xpTotal: 240,
    xpLevel: 2,
    xpNext: 300,
    streakDays: 3,
    goalDone: 10,
    goalTarget: 20,
    continueMeta: "Maternity • Chapter 1 • 49 remaining",
    weakAreas: [
      { label: "Chapter 6", subject: "Pediatric", accuracy: 22 },
      { label: "Fundamentals", subject: "Fundamentals of Nursing", accuracy: 28 },
      { label: "Chapter 1", subject: "Maternity", accuracy: 31 },
    ],
    recent: [
      { chapter: "Chapter 3", subject: "Pediatric", progress: 50, action: "resume" },
      { chapter: "Chapter 6", subject: "Maternity", progress: 29, action: "review" },
      { chapter: "Chapter 5", subject: "Maternity", progress: 26, action: "review" },
    ],
  },
  subjects: [
    {
      slug: "pediatric",
      title: "Pediatric",
      desc: "مفاهيم تمريض الأطفال بأسئلة مركّزة.",
      chapters: 4,
      questions: 247,
      hours: 25,
      perf: "50% • 1/2",
      progress: 0,
    },
    {
      slug: "fundamentals",
      title: "Fundamentals of Nursing",
      desc: "أساسيات ومهارات تمريض عامة لكل الممارسات.",
      chapters: 7,
      questions: 449,
      hours: 45,
      perf: "22% • 2/9",
      progress: 0,
    },
    {
      slug: "maternity",
      title: "Maternity",
      desc: "الحمل والولادة وما بعد الولادة والمضاعفات.",
      chapters: 6,
      questions: 300,
      hours: 30,
      perf: "26% • 66/251",
      progress: 83,
    },
  ],
  maternity: {
    title: "Maternity",
    desc: "Comprehensive maternity & obstetric nursing questions covering pregnancy, labor, delivery, postpartum care.",
    pct: 83,
    chapters: [
      {
        title: "Chapter 1",
        desc: "Fundamental concepts: pregnancy signs, labor stages, complications, postpartum care.",
        status: "in_progress",
        remaining: 49,
        last: "آخر محاولة: Feb 12, 2026 • 30% (15/50)",
        primary: { label: "Start", href: "#/quiz/maternity-1" },
      },
      {
        title: "Chapter 2",
        desc: "Advanced: labor assessment, complications, postpartum care, fetal monitoring.",
        status: "completed",
        last: "آخر محاولة: Feb 10, 2026 • 58% (29/50)",
      },
      {
        title: "Chapter 3",
        desc: "Maternal-newborn essentials and priority interventions.",
        status: "completed",
        last: "آخر محاولة: Feb 08, 2026 • 62% (31/50)",
      },
    ],
  },
  quiz: {
    id: "maternity-1",
    meta: "Question 1 of 50",
    pct: 2,
    tag: "Maternity • Ch 1",
    q: "Which of the following would be most important to include in the client's plan of care?",
    options: [
      { key: "A", text: "Daily weight" },
      { key: "B", text: "Seizure precautions" },
      { key: "C", text: "Right lateral positioning" },
      { key: "D", text: "Stress reduction" },
    ],
    correct: "B",
    explanation:
      "Severe preeclampsia can progress to eclampsia (seizures). Elevated BP suggests CNS irritability, so seizure precautions are the priority.",
  },
};

// ====== Local storage (mistakes / bookmarks) ======
const LS_KEYS = { mistakes: "medquiz_mistakes", bookmarks: "medquiz_bookmarks", lang: "medquiz_lang" };

function getList(key) {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function addToList(key, item) {
  const list = getList(key);
  list.unshift(item);
  localStorage.setItem(key, JSON.stringify(list.slice(0, 30)));
}
function clearList(key) { localStorage.setItem(key, "[]"); }

// ====== Render: Dashboard ======
function renderDashboard() {
  const d = DATA.dashboard;
  document.getElementById("statAnswered").textContent = d.answered;
  document.getElementById("statAccuracy").textContent = d.accuracy;
  document.getElementById("statChapters").textContent = d.chaptersDone;

  document.getElementById("xpTotal").textContent = d.xpTotal;
  document.getElementById("xpLevel").textContent = d.xpLevel;
  document.getElementById("xpProgressText").textContent = `${d.xpTotal}/${d.xpNext}`;
  document.getElementById("streakDays").textContent = d.streakDays;

  const xpPct = Math.round((d.xpTotal / d.xpNext) * 100);
  document.getElementById("xpProgress").style.width = `${xpPct}%`;

  document.getElementById("continueMeta").textContent = d.continueMeta;

  document.getElementById("goalDone").textContent = d.goalDone;
  document.getElementById("goalTarget").textContent = d.goalTarget;
  const goalPct = Math.round((d.goalDone / d.goalTarget) * 100);
  document.getElementById("goalProgress").style.width = `${goalPct}%`;

  // Weak areas
  const weak = document.getElementById("weakAreas");
  weak.innerHTML = "";
  d.weakAreas.forEach(w => {
    const row = document.createElement("div");
    row.className = "listItem";
    row.innerHTML = `
      <div>
        <div class="listItem__title">${w.label}</div>
        <div class="listItem__meta">${w.subject} • ${w.accuracy}% accuracy</div>
      </div>
      <a class="btn btn--secondary" href="#/quiz/maternity-1">Train now</a>
    `;
    weak.appendChild(row);
  });

  // Recent activity
  const recent = document.getElementById("recentActivity");
  recent.innerHTML = "";
  d.recent.forEach(r => {
    const row = document.createElement("div");
    row.className = "listItem";
    row.innerHTML = `
      <div style="flex:1; min-width:0">
        <div class="listItem__title">${r.chapter}</div>
        <div class="listItem__meta">${r.subject}</div>
        <div class="progress" style="margin-top:10px;height:10px">
          <div class="progress__bar" style="width:${r.progress}%"></div>
        </div>
      </div>
      <a class="btn ${r.action === "resume" ? "btn--primary" : "btn--secondary"}"
         href="${r.action === "resume" ? "#/quiz/maternity-1" : "#/subjects/maternity"}">
         ${r.action === "resume" ? "Resume" : "Review mistakes"}
      </a>
    `;
    recent.appendChild(row);
  });
}

// ====== Render: Subjects ======
function renderSubjects() {
  const grid = document.getElementById("subjectsGrid");
  grid.innerHTML = "";

  DATA.subjects.forEach(s => {
    const card = document.createElement("div");
    card.className = "card subjectCard";
    card.innerHTML = `
      <div class="subjectCard__top">
        <div>
          <div class="subjectCard__title">${s.title}</div>
          <div class="subjectCard__desc">${s.desc}</div>
        </div>
        <div class="badge ${s.progress > 0 ? "badge--accent" : "badge--neutral"}">
          ${s.progress > 0 ? `${s.progress}%` : "New"}
        </div>
      </div>

      ${s.progress > 0 ? `
        <div>
          <div class="mutedSmall">Progress</div>
          <div class="progress" style="margin-top:8px">
            <div class="progress__bar" style="width:${s.progress}%"></div>
          </div>
        </div>
      ` : ""}

      <div class="subjectMetrics">
        <div class="metric">
          <div class="metric__v">${s.chapters}</div>
          <div class="metric__l">Chapters</div>
        </div>
        <div class="metric">
          <div class="metric__v">${s.questions}</div>
          <div class="metric__l">Questions</div>
        </div>
        <div class="metric">
          <div class="metric__v">${s.hours}</div>
          <div class="metric__l">Hours</div>
        </div>
      </div>

      <div class="metric" style="text-align:right">
        <div class="mutedSmall">Your performance</div>
        <div style="font-weight:900; margin-top:6px">${s.perf}</div>
      </div>

      <a class="btn ${s.progress > 0 ? "btn--primary" : "btn--secondary"} w100"
         href="#/subjects/${s.slug}">
        ${s.progress > 0 ? "Continue subject →" : "Start subject →"}
      </a>
    `;
    grid.appendChild(card);
  });
}

// ====== Render: Subject Details (Maternity example) ======
function renderSubject(slug) {
  // demo: we only fully render maternity; other subjects show a simple message
  const titleEl = document.getElementById("subjectTitle");
  const descEl = document.getElementById("subjectDesc");
  const pctEl = document.getElementById("subjectPct");
  const chaptersList = document.getElementById("chaptersList");

  const resumeBtn = document.getElementById("resumeBtn");
  resumeBtn.href = "#/quiz/maternity-1";

  if (slug !== "maternity") {
    titleEl.textContent = slug;
    descEl.textContent = "قريبًا… سيتم إضافة فصول وبيانات حقيقية لهذه المادة.";
    pctEl.textContent = "—";
    chaptersList.innerHTML = `<div class="card">لا يوجد بيانات حالياً. جرّب مادة Maternity.</div>`;
    renderMistakesAndBookmarks();
    return;
  }

  const m = DATA.maternity;
  titleEl.textContent = m.title;
  descEl.textContent = m.desc;
  pctEl.textContent = `${m.pct}% Complete`;

  chaptersList.innerHTML = "";
  m.chapters.forEach((ch, idx) => {
    const row = document.createElement("div");
    row.className = "chapterRow";

    const statusBadge =
      ch.status === "completed"
        ? `<span class="badge badge--ok">Completed</span>`
        : `<span class="badge badge--accent">In progress</span>`;

    const right =
      ch.status === "completed"
        ? `
          <div class="btnRow">
            <button class="btn btn--secondary" type="button" data-action="review" data-ch="${ch.title}">Review mistakes</button>
            <button class="btn btn--secondary" type="button" data-action="retake" data-ch="${ch.title}">Retake full</button>
          </div>
        `
        : `
          <div class="btnRow">
            <span class="badge badge--accent">${ch.remaining} remaining</span>
            <a class="btn btn--primary" href="${ch.primary.href}">${ch.primary.label}</a>
          </div>
        `;

    row.innerHTML = `
      <div class="chapterLeft">
        <div class="chNum">${idx + 1}</div>
        <div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap">
            <div class="chapterTitle">${ch.title}</div>
            ${statusBadge}
          </div>
          <div class="chapterDesc">${ch.desc}</div>
          <div class="chapterLast">${ch.last}</div>
        </div>
      </div>
      <div class="chapterRight">
        ${right}
      </div>
    `;

    // Hook buttons
    row.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const chTitle = btn.getAttribute("data-ch");
      alert(`${action === "review" ? "Review mistakes" : "Retake full"} • ${chTitle} (Demo)`);
    });

    chaptersList.appendChild(row);
  });

  renderMistakesAndBookmarks();
}

function renderMistakesAndBookmarks(){
  const mistakesList = document.getElementById("mistakesList");
  const bookmarksList = document.getElementById("bookmarksList");

  const mistakes = getList(LS_KEYS.mistakes);
  const bookmarks = getList(LS_KEYS.bookmarks);

  mistakesList.innerHTML = mistakes.length ? "" : `<div class="hint">لا يوجد أخطاء محفوظة بعد.</div>`;
  bookmarksList.innerHTML = bookmarks.length ? "" : `<div class="hint">لا يوجد أسئلة محفوظة بعد.</div>`;

  mistakes.slice(0, 8).forEach(it => {
    const div = document.createElement("div");
    div.className = "listItem";
    div.innerHTML = `
      <div style="flex:1">
        <div class="listItem__title">${it.tag || "Mistake"}</div>
        <div class="listItem__meta">${it.q}</div>
      </div>
      <a class="btn btn--secondary" href="#/quiz/maternity-1">Practice</a>
    `;
    mistakesList.appendChild(div);
  });

  bookmarks.slice(0, 8).forEach(it => {
    const div = document.createElement("div");
    div.className = "listItem";
    div.innerHTML = `
      <div style="flex:1">
        <div class="listItem__title">${it.tag || "Bookmark"}</div>
        <div class="listItem__meta">${it.q}</div>
      </div>
      <a class="btn btn--secondary" href="#/quiz/maternity-1">Open</a>
    `;
    bookmarksList.appendChild(div);
  });
}

// ====== Tabs in subject details ======
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("tab--active"));
    btn.classList.add("tab--active");

    const tab = btn.getAttribute("data-tab");
    document.getElementById("tab-chapters").classList.toggle("hidden", tab !== "chapters");
    document.getElementById("tab-mistakes").classList.toggle("hidden", tab !== "mistakes");
    document.getElementById("tab-bookmarks").classList.toggle("hidden", tab !== "bookmarks");
  });
});

// ====== Quiz ======
let selected = null;
let submitted = false;

function renderQuiz() {
  selected = null;
  submitted = false;

  const q = DATA.quiz;
  document.getElementById("qMeta").textContent = q.meta;
  document.getElementById("qTag").textContent = q.tag;
  document.getElementById("qText").textContent = q.q;
  document.getElementById("qProgress").style.width = `${q.pct}%`;

  const options = document.getElementById("options");
  options.innerHTML = "";
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.className = "btn btn--secondary";

  const resultBox = document.getElementById("resultBox");
  resultBox.classList.add("hidden");
  resultBox.innerHTML = "";

  q.options.forEach(op => {
    const div = document.createElement("div");
    div.className = "opt";
    div.innerHTML = `
      <div class="optKey">${op.key}</div>
      <div class="optText">${op.text}</div>
    `;
    div.addEventListener("click", () => {
      if (submitted) return;
      selected = op.key;
      [...options.children].forEach(c => c.classList.remove("opt--selected"));
      div.classList.add("opt--selected");

      submitBtn.disabled = false;
      submitBtn.className = "btn btn--primary";
    });
    options.appendChild(div);
  });

  submitBtn.onclick = () => {
    if (!selected || submitted) return;
    submitted = true;

    // Highlight correct/wrong
    [...options.children].forEach((node, idx) => {
      const key = q.options[idx].key;
      node.classList.remove("opt--selected");
      if (key === q.correct) node.classList.add("opt--correct");
      if (key === selected && key !== q.correct) node.classList.add("opt--wrong");
    });

    const isCorrect = selected === q.correct;

    // Save mistake if wrong
    if (!isCorrect) {
      addToList(LS_KEYS.mistakes, { tag: q.tag, q: q.q, chosen: selected, correct: q.correct });
    }

    resultBox.classList.remove("hidden");
    resultBox.className = `result ${isCorrect ? "result--ok" : "result--bad"}`;
    resultBox.innerHTML = `
      <div class="resultTitle">${isCorrect ? "✅ Correct" : "❌ Incorrect"}</div>
      <div class="resultText">${q.explanation}</div>
      <div class="resultActions">
        <div style="display:flex; gap:10px; flex-wrap:wrap">
          <button class="btn btn--secondary" id="bookmarkBtn" type="button">Bookmark</button>
          <button class="btn btn--secondary" id="reviewBtn" type="button">Review mistakes</button>
        </div>
        <button class="btn btn--primary" id="nextBtn" type="button">Next question →</button>
      </div>
    `;

    document.getElementById("bookmarkBtn").onclick = () => {
      addToList(LS_KEYS.bookmarks, { tag: q.tag, q: q.q });
      alert("Saved to bookmarks ✅");
    };

    document.getElementById("reviewBtn").onclick = () => {
      location.hash = "#/subjects/maternity";
      setTimeout(() => {
        document.querySelector('[data-tab="mistakes"]').click();
      }, 50);
    };

    document.getElementById("nextBtn").onclick = () => {
      renderQuiz(); // demo: rerender same question
    };
  };
}

// ====== Router ======
function parseRoute() {
  const h = (location.hash || "#/").replace("#", "");
  const parts = h.split("/").filter(Boolean);
  return parts;
}

function route() {
  const parts = parseRoute();
  const [root, sub] = parts;

  if (!root) {
    showView("landing");
    return;
  }

  if (root === "dashboard") {
    showView("dashboard");
    renderDashboard();
    return;
  }

  if (root === "subjects" && !sub) {
    showView("subjects");
    renderSubjects();
    return;
  }

  if (root === "subjects" && sub) {
    showView("subject");
    renderSubject(sub);
    return;
  }

  if (root === "quiz") {
    showView("quiz");
    renderQuiz();
    return;
  }

  // fallback
  showView("landing");
}

// ====== Language toggle (simple) ======
const i18n = {
  ar: {
    dash_title: "أهلًا فيك 👋",
    dash_sub: "جاهز تكمل دراستك؟",
    xp_label: "XP / المستوى",
    xp_hint: "اكسب XP بالإجابة على الأسئلة وإكمال الفصول. حافظ على الـ Streak لزيادة التحفيز.",
    level: "المستوى",
    days: "أيام",
    continue_title: "تابع من آخر مكان وقفت فيه",
    continue_btn: "Continue",
    answered: "الأسئلة المجابة",
    accuracy: "الدقة",
    chapters_done: "الفصول المكتملة",
    today_goal: "هدف اليوم",
    goal_hint: "التزم يوميًا—التحسّن يتراكم بسرعة.",
    start_questions: "ابدأ أسئلة",
    weak_areas: "نقاط الضعف",
    train_smart: "Train smart",
    view_all_progress: "عرض كل التقدم →",
    recent_activity: "آخر النشاط",
    view_all: "عرض الكل",
    subjects_title: "مواد التمريض",
    subjects_sub: "اختر مادة وابدأ المذاكرة",
    back_subjects: "رجوع للمواد",
    resume_chapter: "Resume Chapter",
    tab_chapters: "Chapters",
    tab_mistakes: "Mistakes",
    tab_bookmarks: "Bookmarks",
    mistakes_title: "أخطائي",
    mistakes_hint: "هنا بتظهر الأسئلة اللي غلطت فيها (Mock حالياً) — جاهز تربطه بقاعدة بيانات.",
    bookmarks_title: "المحفوظات",
    bookmarks_hint: "احفظ أسئلة “High-yield” للمراجعة قبل الامتحان.",
    back_dash: "رجوع للوحة التحكم",
    submit: "Submit",
  },
  en: {
    dash_title: "Welcome back 👋",
    dash_sub: "Ready to continue your studies?",
    xp_label: "XP / Level",
    xp_hint: "Earn XP by answering questions and completing chapters. Keep your streak for momentum.",
    level: "Level",
    days: "days",
    continue_title: "Continue where you left off",
    continue_btn: "Continue",
    answered: "Questions answered",
    accuracy: "Accuracy",
    chapters_done: "Chapters done",
    today_goal: "Today's goal",
    goal_hint: "Stay consistent—small daily wins compound fast.",
    start_questions: "Start questions",
    weak_areas: "Weak areas",
    train_smart: "Train smart",
    view_all_progress: "View all progress →",
    recent_activity: "Recent activity",
    view_all: "View all",
    subjects_title: "Nursing Subjects",
    subjects_sub: "Choose a subject to start studying",
    back_subjects: "Back to subjects",
    resume_chapter: "Resume Chapter",
    tab_chapters: "Chapters",
    tab_mistakes: "Mistakes",
    tab_bookmarks: "Bookmarks",
    mistakes_title: "Mistakes",
    mistakes_hint: "This section shows your wrong answers (mock). Hook it to your backend later.",
    bookmarks_title: "Bookmarks",
    bookmarks_hint: "Save high-yield questions for quick review.",
    back_dash: "Back to dashboard",
    submit: "Submit",
  }
};

function applyLang(lang){
  const dict = i18n[lang] || i18n.ar;
  document.documentElement.lang = lang === "en" ? "en" : "ar";
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  localStorage.setItem(LS_KEYS.lang, lang);
  // rerender current view for fresh labels
  route();
}

document.getElementById("toggleLang").addEventListener("click", () => {
  const current = localStorage.getItem(LS_KEYS.lang) || "ar";
  applyLang(current === "ar" ? "en" : "ar");
});

// init
window.addEventListener("hashchange", route);
applyLang(localStorage.getItem(LS_KEYS.lang) || "ar");
route();
