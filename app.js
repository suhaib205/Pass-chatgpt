// ====== Views ======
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

// ====== i18n ======
const LS_LANG = "medquiz_lang";

const I18N = {
  ar: {
    brand_tag: "Nursing • Exam Prep",
    nav_dashboard: "لوحة التحكم",
    nav_subjects: "المواد",
    nav_try: "جرّب سؤال",
    cta_start: "ابدأ الآن",

    trusted: "موثوق من +50,000 طالب تمريض",
    hero_title_1: "حضّر لمزاولة التمريض",
    hero_title_2: "بثقة وذكاء",
    hero_sub: "أسئلة تفاعلية + تتبع تقدّم + توصيات ذكية تساعدك تتجاوز الامتحان من أول محاولة.",
    hero_btn_1: "ابدأ مجانًا",
    hero_btn_2: "جرّب سؤال الآن",
    b1: "✅ 5,000+ سؤال",
    b2: "📈 تحليلات مباشرة",
    b3: "🎯 خطة دراسة شخصية",
    preview_track: "متابعة",
    preview_done: "32% مكتمل",
    preview_acc: "الدقة",
    preview_note: "واجهة “Premium” تمريضية جاهزة للربط لاحقًا مع قاعدة بيانات.",

    dash_title: "لوحة التحكم",
    dash_sub: "ملخص سريع لتقدمك",
    go_subjects: "اذهب للمواد",
    answered: "الأسئلة المجابة",
    accuracy: "الدقة",
    streak: "Streak",
    continue_title: "تابع من آخر مكان",
    continue_btn: "Continue",

    back_dash: "رجوع للوحة التحكم",
    back_to_dash_btn: "Back to Dashboard",
    subjects_title: "مواد التمريض",
    subjects_sub: "اختر مادة وابدأ المذاكرة",
    back_subjects: "رجوع للمواد",

    chapters: "الفصول",
    questions: "الأسئلة",
    hours: "ساعات",
    progress: "التقدم",
    your_perf: "أداؤك",
    not_started: "لم تبدأ بعد — ابدأ الآن وخلي يومك ستريك 🔥",
    start_subject: "ابدأ المادة →",
    continue_subject: "تابع المادة →",

    resume_chapter: "Resume Chapter",
    subject_note: "هذه صفحة Demo — تقدر بعدين تربطها بفصول وأسئلة حقيقية.",
    submit: "Submit",
  },

  en: {
    brand_tag: "Nursing • Exam Prep",
    nav_dashboard: "Dashboard",
    nav_subjects: "Subjects",
    nav_try: "Try a question",
    cta_start: "Get started",

    trusted: "Trusted by 50,000+ nursing students",
    hero_title_1: "Master nursing exams",
    hero_title_2: "with confidence",
    hero_sub: "Interactive quizzes, smart tracking, and personalized study paths to pass on your first try.",
    hero_btn_1: "Start free",
    hero_btn_2: "Try a question",
    b1: "✅ 5,000+ questions",
    b2: "📈 Real-time analytics",
    b3: "🎯 Personalized plan",
    preview_track: "Tracking",
    preview_done: "32% completed",
    preview_acc: "Accuracy",
    preview_note: "Premium nursing UI ready to connect to your backend later.",

    dash_title: "Dashboard",
    dash_sub: "Quick snapshot of your progress",
    go_subjects: "Go to subjects",
    answered: "Questions answered",
    accuracy: "Accuracy",
    streak: "Streak",
    continue_title: "Continue where you left off",
    continue_btn: "Continue",

    back_dash: "Back to dashboard",
    back_to_dash_btn: "Back to Dashboard",
    subjects_title: "Nursing Subjects",
    subjects_sub: "Choose a subject to start studying",
    back_subjects: "Back to subjects",

    chapters: "Chapters",
    questions: "Questions",
    hours: "Hours",
    progress: "Progress",
    your_perf: "Your performance",
    not_started: "Not started yet — begin now and keep a streak 🔥",
    start_subject: "Start subject →",
    continue_subject: "Continue subject →",

    resume_chapter: "Resume Chapter",
    subject_note: "This is a demo page — later you can connect real chapters and questions.",
    submit: "Submit",
  }
};

let LANG = localStorage.getItem(LS_LANG) || "ar";

function t(key){
  return (I18N[LANG] && I18N[LANG][key]) ? I18N[LANG][key] : key;
}

function applyLang(lang){
  LANG = lang;
  localStorage.setItem(LS_LANG, lang);

  document.documentElement.lang = lang === "en" ? "en" : "ar";
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  route(); // rerender dynamic pages
}

document.getElementById("toggleLang").addEventListener("click", () => {
  applyLang(LANG === "ar" ? "en" : "ar");
});

// ====== Data (مواد مثل الصورة الثانية + صور خلفية) ======
const SUBJECTS = [
  {
    slug: "pediatric",
    title_ar: "تمريض الأطفال",
    title_en: "Pediatric",
    desc_ar: "أسئلة مركّزة في تمريض الأطفال والمفاهيم الأساسية والمتقدمة.",
    desc_en: "Focused pediatric nursing practice covering fundamentals and advanced concepts.",
    chapters: 4, questions: 247, hours: 25,
    progress: 0, // 0 = جديد
    perf_ar: "لم تبدأ بعد",
    perf_en: "Not started yet",
    wmSvg: svgBaby(),
  },
  {
    slug: "psychiatric",
    title_ar: "التمريض النفسي",
    title_en: "Psychiatric Nursing",
    desc_ar: "أسئلة حالات وتمارين تواصل ومهارات تقييم نفسي.",
    desc_en: "Case-based questions for mental health assessment, communication, and safety.",
    chapters: 2, questions: 55, hours: 6,
    progress: 0,
    perf_ar: "لم تبدأ بعد",
    perf_en: "Not started yet",
    wmSvg: svgBrain(),
  },
  {
    slug: "fundamentals",
    title_ar: "أساسيات التمريض",
    title_en: "Fundamentals of Nursing",
    desc_ar: "المهارات الأساسية والمفاهيم العامة الضرورية لكل الممارسات.",
    desc_en: "Core principles and essential skills for nursing practice.",
    chapters: 7, questions: 449, hours: 45,
    progress: 0,
    perf_ar: "لم تبدأ بعد",
    perf_en: "Not started yet",
    wmSvg: svgBook(),
  },
  {
    slug: "maternity",
    title_ar: "الأمومة والولادة",
    title_en: "Maternity",
    desc_ar: "الحمل والولادة وما بعد الولادة ومضاعفات شائعة.",
    desc_en: "Pregnancy, labor, delivery, postpartum care, and common complications.",
    chapters: 6, questions: 300, hours: 30,
    progress: 83,
    perf_ar: "26% دقة • 66 إجابة صحيحة",
    perf_en: "26% accuracy • 66 correct answers",
    wmSvg: svgHeart(),
  },
  {
    slug: "pharmacology",
    title_ar: "علم الأدوية",
    title_en: "Pharmacology",
    desc_ar: "جرعات، تداخلات، آثار جانبية، وأسئلة High-yield.",
    desc_en: "Dosages, interactions, side effects, and high-yield drills.",
    chapters: 2, questions: 89, hours: 9,
    progress: 0,
    perf_ar: "لم تبدأ بعد",
    perf_en: "Not started yet",
    wmSvg: svgPill(),
  },
  {
    slug: "medical-surgical",
    title_ar: "تمريض باطني جراحي",
    title_en: "Medical Surgical",
    desc_ar: "أكثر مادة شاملة: أجهزة الجسم، أولويات، وتمريض حالات.",
    desc_en: "Broad med-surg practice: systems, priorities, and case nursing.",
    chapters: 7, questions: 339, hours: 34,
    progress: 0,
    perf_ar: "لم تبدأ بعد",
    perf_en: "Not started yet",
    wmSvg: svgScalpel(),
  },
];

function getText(ar, en){ return LANG === "en" ? en : ar; }

// ====== Render Subjects (Premium cards + صور خلفية) ======
function renderSubjects(){
  const grid = document.getElementById("subjectsGrid");
  grid.innerHTML = "";

  SUBJECTS.forEach(s => {
    const title = getText(s.title_ar, s.title_en);
    const desc  = getText(s.desc_ar, s.desc_en);

    const btnLabel = s.progress > 0 ? t("continue_subject") : t("start_subject");
    const perfText = s.progress > 0 ? getText(s.perf_ar, s.perf_en) : t("not_started");
    const progressChip = s.progress > 0 ? `<span class="chip">${t("progress")} • ${s.progress}%</span>` : `<span class="chip">${LANG === "en" ? "New" : "جديد"}</span>`;

    const card = document.createElement("div");
    card.className = "subjectCard";

    card.innerHTML = `
      <div class="subjectMedia subjectMedia--${s.slug}">
        <div class="subjectMedia__wm">${s.wmSvg}</div>

        <div class="subjectMedia__content">
          <div class="subjectTopRow">
            ${progressChip}
            ${s.progress > 0 ? `<span class="chip">${LANG === "en" ? "83% complete" : "83% مكتمل"}</span>` : `<span class="chip">${LANG === "en" ? "Start now" : "ابدأ الآن"}</span>`}
          </div>

          <h3 class="subjectTitle">${title}</h3>
          <p class="subjectDesc">${desc}</p>
        </div>
      </div>

      <div class="subjectBody">
        ${s.progress > 0 ? `
          <div class="progress" style="margin-bottom:10px">
            <div class="progress__bar" style="width:${s.progress}%"></div>
          </div>
        ` : ""}

        <div class="stats3">
          <div class="statMini">
            <div class="statMini__v">${s.chapters}</div>
            <div class="statMini__l">${t("chapters")}</div>
          </div>
          <div class="statMini">
            <div class="statMini__v">${s.questions}</div>
            <div class="statMini__l">${t("questions")}</div>
          </div>
          <div class="statMini">
            <div class="statMini__v">${s.hours}</div>
            <div class="statMini__l">${t("hours")}</div>
          </div>
        </div>

        <div class="perf">
          <div class="perf__t">${t("your_perf")}</div>
          <div class="perf__m">${perfText}</div>
        </div>

        <div class="cardBtnRow">
          <a class="btn ${s.progress > 0 ? "btn--primary" : "btn--secondary"}" href="#/subject/${s.slug}">
            ${btnLabel}
          </a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ====== Subject Page (Demo placeholder) ======
function renderSubject(slug){
  const s = SUBJECTS.find(x => x.slug === slug);
  document.getElementById("subjectTitle").textContent = s ? getText(s.title_ar, s.title_en) : "Subject";
  document.getElementById("subjectDesc").textContent = s ? getText(s.desc_ar, s.desc_en) : "";
}

// ====== Quiz (Demo بسيط) ======
const QUIZ = {
  meta_ar: "سؤال 1 من 50",
  meta_en: "Question 1 of 50",
  pct: 2,
  tag: "Maternity • Ch 1",
  q_ar: "أي خيار هو الأكثر أهمية لإضافته لخطة الرعاية للمريض؟",
  q_en: "Which of the following would be most important to include in the client's plan of care?",
  options: [
    { key:"A", ar:"قياس وزن يومي", en:"Daily weight" },
    { key:"B", ar:"احتياطات التشنجات", en:"Seizure precautions" },
    { key:"C", ar:"الاستلقاء على الجانب الأيمن", en:"Right lateral positioning" },
    { key:"D", ar:"تقليل التوتر", en:"Stress reduction" },
  ],
  correct:"B",
  exp_ar:"مقدمات الارتعاج الشديدة قد تتطور لارتعاج (تشنجات)، وارتفاع الضغط يدل على تهيّج بالجهاز العصبي المركزي، لذا احتياطات التشنجات أولوية.",
  exp_en:"Severe preeclampsia can progress to eclampsia (seizures). Elevated BP suggests CNS irritability, so seizure precautions are the priority."
};

let selected = null;
let submitted = false;

function renderQuiz(){
  selected = null; submitted = false;

  document.getElementById("qMeta").textContent = (LANG==="en") ? QUIZ.meta_en : QUIZ.meta_ar;
  document.getElementById("qTag").textContent = QUIZ.tag;
  document.getElementById("qText").textContent = (LANG==="en") ? QUIZ.q_en : QUIZ.q_ar;
  document.getElementById("qProgress").style.width = `${QUIZ.pct}%`;

  const options = document.getElementById("options");
  options.innerHTML = "";

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.className = "btn btn--secondary";
  submitBtn.textContent = t("submit");

  const resultBox = document.getElementById("resultBox");
  resultBox.classList.add("hidden");
  resultBox.innerHTML = "";

  QUIZ.options.forEach(op => {
    const div = document.createElement("div");
    div.className = "opt";
    div.innerHTML = `
      <div class="optKey">${op.key}</div>
      <div class="optText">${LANG==="en" ? op.en : op.ar}</div>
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

    [...options.children].forEach((node, idx) => {
      const key = QUIZ.options[idx].key;
      node.classList.remove("opt--selected");
      if (key === QUIZ.correct) node.classList.add("opt--correct");
      if (key === selected && key !== QUIZ.correct) node.classList.add("opt--wrong");
    });

    const ok = selected === QUIZ.correct;

    resultBox.classList.remove("hidden");
    resultBox.className = `result ${ok ? "result--ok" : "result--bad"}`;
    resultBox.innerHTML = `
      <div class="resultTitle">${ok ? "✅ " + (LANG==="en" ? "Correct" : "صحيح") : "❌ " + (LANG==="en" ? "Incorrect" : "خطأ")}</div>
      <div class="resultText">${LANG==="en" ? QUIZ.exp_en : QUIZ.exp_ar}</div>
    `;
  };
};

// ====== Router ======
function parseRoute(){
  const h = (location.hash || "#/").replace("#", "");
  return h.split("/").filter(Boolean);
}

function route(){
  const parts = parseRoute();
  const [root, sub] = parts;

  if (!root) { showView("landing"); return; }

  if (root === "dashboard") { showView("dashboard"); return; }

  if (root === "subjects") { showView("subjects"); renderSubjects(); return; }

  if (root === "subject" && sub) { showView("subject"); renderSubject(sub); return; }

  if (root === "quiz") { showView("quiz"); renderQuiz(); return; }

  showView("landing");
}

window.addEventListener("hashchange", route);

// ====== Watermark SVGs ======
function svgBaby(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 21c4.4 0 8-3.6 8-8a8 8 0 0 0-16 0c0 4.4 3.6 8 8 8Z"/>
    <path d="M9 10h0M15 10h0"/>
    <path d="M9.5 14c1.2 1.3 3.8 1.3 5 0"/>
    <path d="M8.2 6.8C9.7 5.1 11.6 4.3 13.8 4.4"/>
  </svg>`;
}
function svgBrain(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 4c-2 0-4 1.7-4 3.8 0 1.2.5 2.2 1.4 2.9C5.5 11.4 5 12.5 5 13.8 5 16 6.8 18 9 18"/>
    <path d="M15 4c2 0 4 1.7 4 3.8 0 1.2-.5 2.2-1.4 2.9.9.7 1.4 1.8 1.4 3.1 0 2.2-1.8 4.2-4 4.2"/>
    <path d="M9 4c1 0 2 .5 2.5 1.4.5-.9 1.5-1.4 2.5-1.4"/>
    <path d="M12 5.4V18"/>
    <path d="M7.5 10.5h3M13.5 10.5h3"/>
  </svg>`;
}
function svgBook(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5V5.5Z"/>
    <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5V5.5Z"/>
    <path d="M7 7h2M7 10h2"/>
  </svg>`;
}
function svgHeart(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 21s-7-4.6-9.3-9C1 8 3 5 6.5 5c2 0 3.4 1.2 4.2 2.4C11.5 6.2 12.9 5 14.9 5 18.4 5 20.4 8 21.3 12c-2.3 4.4-9.3 9-9.3 9Z"/>
    <path d="M3 13h5l2-4 2 8 2-4h5"/>
  </svg>`;
}
function svgPill(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 21a6 6 0 0 1-4.2-10.2l5.6-5.6A6 6 0 1 1 19.8 13l-5.6 5.6A6 6 0 0 1 10 21Z"/>
    <path d="M8 12l6 6"/>
  </svg>`;
}
function svgScalpel(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 20l7-7"/>
    <path d="M13 11l7-7"/>
    <path d="M9 15l-4 4"/>
    <path d="M14 10l-4-4 2-2 4 4"/>
    <path d="M16 8l2-2 2 2-2 2"/>
  </svg>`;
}

// init
applyLang(LANG);
route();
