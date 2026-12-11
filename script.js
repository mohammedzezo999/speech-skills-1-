// ✏️ عدّل بيانات البحث ووسيلة التواصل من هنا
const research = {
  student: "اسم الباحث/ة",
  supervisor: "اسم المشرف/ة",
  university: "اسم الجامعة / الكلية",
  year: "2026",
  email: "your-email@example.com"
};

const skills = [
  ["👂", "الإدراك السمعي", "يميز بين الأصوات ويحدد مصدرها.", "العبوا «ده صوت إيه؟» بأصوات من البيت.", "bg-sun/40"],
  ["👀", "الانتباه والتركيز", "يتواصل بالعين ويكمل نشاط قصير.", "ابنوا برج مكعبات بالدور.", "bg-coral/25"],
  ["🧠", "اللغة الاستقبالية", "يفهم الأسماء والأوامر البسيطة.", "«هات الكورة وحطها في السبت».", "bg-teal/20"],
  ["💬", "اللغة التعبيرية", "يعبر عن احتياجاته بكلمات وجمل.", "اوصفوا صورة سوا، وزودوا كلمة على كلامه.", "bg-teal/20"],
  ["👄", "نطق الأصوات", "يخرج الأصوات من مخارجها بوضوح.", "قلدوا أصوات الحيوانات قدام المراية.", "bg-sun/40"],
  ["🤝", "التواصل الاجتماعي", "ينتظر دوره ويبدأ الحوار ويرد.", "العبوا تمثيل: بياع ومشتري.", "bg-coral/25"]
];

const tips = [
  "خصصوا 10–15 دقيقة لعب يوميًا من غير موبايل أو تلفزيون.",
  "انزل لمستوى عين الطفل وانت بتكلمه.",
  "قول الكلمة صح بدل ما تقوله «انت غلطان».",
  "اديله وقت يرد، ومتتكلمش بداله.",
  "شجع المحاولة، مش النتيجة بس."
];

const rounds = [
  { letter: "ب", options: [["سمكة", "🐟"], ["بطة", "🦆"], ["فيل", "🐘"]], answer: "بطة" },
  { letter: "س", options: [["سمكة", "🐟"], ["موزة", "🍌"], ["كلب", "🐕"]], answer: "سمكة" },
  { letter: "ف", options: [["شمس", "☀️"], ["بطة", "🦆"], ["فيل", "🐘"]], answer: "فيل" },
  { letter: "م", options: [["كلب", "🐕"], ["موزة", "🍌"], ["شمس", "☀️"]], answer: "موزة" },
  { letter: "ك", options: [["كلب", "🐕"], ["سمكة", "🐟"], ["بطة", "🦆"]], answer: "كلب" }
];

const researchDetails = document.getElementById("research-details");
[
  ["إعداد", research.student],
  ["إشراف", research.supervisor],
  ["الجهة", research.university],
  ["العام", research.year]
].forEach(([label, value]) => {
  const wrapper = document.createElement("div");
  const dt = document.createElement("dt");
  dt.className = "text-base text-teal";
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.className = "font-bold";
  dd.textContent = value;
  wrapper.append(dt, dd);
  researchDetails.appendChild(wrapper);
});

const skillsList = document.getElementById("skills-list");
skills.forEach(([icon, title, goal, activity, color]) => {
  const article = document.createElement("article");
  article.className = `rounded-3xl p-6 ${color}`;
  article.innerHTML = `
    <div class="text-4xl" aria-hidden="true">${icon}</div>
    <h3 class="text-2xl font-bold"></h3>
    <p class="skill-goal"></p>
    <p class="mt-3 text-base"><b>نشاط: </b><span class="skill-activity"></span></p>
  `;
  article.querySelector("h3").textContent = title;
  article.querySelector(".skill-goal").textContent = goal;
  article.querySelector(".skill-activity").textContent = activity;
  skillsList.appendChild(article);
});

const tipsList = document.getElementById("tips-list");
tips.forEach(tip => {
  const li = document.createElement("li");
  li.textContent = tip;
  tipsList.appendChild(li);
});

const emailLink = document.getElementById("contact-email");
emailLink.href = `mailto:${research.email}`;
emailLink.textContent = research.email;

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-EG";
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
}

let currentRound = 0;
let picked = null;
let score = 0;
let tried = false;

const gameContent = document.getElementById("game-content");

function renderGame() {
  if (currentRound === rounds.length) {
    gameContent.innerHTML = `
      <p class="text-3xl font-bold">برافو! 🎉 جاوبت ${score} من ${rounds.length} من أول مرة</p>
      <button id="restart-game" class="mt-6 rounded-full bg-sun px-8 py-3 font-bold">العب تاني</button>
    `;
    document.getElementById("restart-game").addEventListener("click", restartGame);
    return;
  }

  const round = rounds[currentRound];
  gameContent.innerHTML = `
    <p class="text-2xl font-bold">فين الكلمة اللي بتبدأ بحرف</p>
    <p class="my-2 text-8xl font-extrabold text-coral">${round.letter}</p>
    <div id="game-options" class="grid grid-cols-3 gap-3"></div>
    <p id="game-feedback" class="mt-4 min-h-8 font-bold" aria-live="polite"></p>
    <button id="next-round" class="mt-2 hidden rounded-full bg-ink px-8 py-3 font-bold text-white">التالي</button>
  `;

  const optionsContainer = document.getElementById("game-options");
  round.options.forEach(([word, icon]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rounded-3xl border-4 border-sky bg-sky py-5";
    button.innerHTML = `<span class="block text-5xl sm:text-6xl" aria-hidden="true">${icon}</span><span class="font-bold"></span>`;
    button.querySelector("span.font-bold").textContent = word;
    button.addEventListener("click", () => chooseAnswer(word, button));
    optionsContainer.appendChild(button);
  });

  document.getElementById("next-round").addEventListener("click", nextRound);
}

function chooseAnswer(word, clickedButton) {
  const round = rounds[currentRound];
  const isCorrect = word === round.answer;
  if (picked === round.answer) return;

  speak(word);
  picked = word;
  if (isCorrect && !tried) score++;
  if (!isCorrect) tried = true;

  document.querySelectorAll("#game-options button").forEach(button => {
    button.classList.remove("border-sky", "bg-sky");
    const label = button.querySelector("span.font-bold").textContent;
    if (label === word) {
      button.classList.add(isCorrect ? "border-teal" : "border-coral");
      button.classList.add(isCorrect ? "bg-teal/10" : "bg-coral/10");
    } else {
      button.classList.add("border-sky", "bg-sky");
    }
  });

  const feedback = document.getElementById("game-feedback");
  feedback.textContent = isCorrect ? "شاطر! إجابة صح 🌟" : "حاول تاني، انت قربت 💪";

  if (isCorrect) {
    document.getElementById("next-round").classList.remove("hidden");
  }
}

function nextRound() {
  currentRound++;
  picked = null;
  tried = false;
  renderGame();
}

function restartGame() {
  currentRound = 0;
  picked = null;
  score = 0;
  tried = false;
  renderGame();
}

renderGame();
