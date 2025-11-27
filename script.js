// NAVIGATION
const navButtons = document.querySelectorAll("nav button");
const views = document.querySelectorAll(".view");

navButtons.forEach(btn => {
  btn.onclick = () => {
    const target = btn.dataset.view;
    views.forEach(v => v.classList.remove("active"));
    document.getElementById("view-" + target).classList.add("active");
  };
});

// --- KRITERIEN (inkl. Legalität, Legitimität, Effizienz, Effektivität)
const criteria = [
  { name: "Freiheit", explanation: "Menschen sollen selbst entscheiden dürfen, solange andere nicht geschädigt werden." },
  { name: "Sicherheit", explanation: "Schutz von Gesundheit, Ordnung und Unbeteiligten." },
  { name: "Legalität", explanation: "Ist die Maßnahme mit geltendem Recht vereinbar?" },
  { name: "Legitimität", explanation: "Wird die Maßnahme von der Bevölkerung als gerecht akzeptiert?" },
  { name: "Effizienz", explanation: "Wird mit möglichst wenig Aufwand möglichst viel erreicht?" },
  { name: "Effektivität", explanation: "Erreicht die Maßnahme wirklich das Ziel?" }
];

// --- TEILKOMPETENZEN
const subSkills = [
  { name: "Perspektivwechsel", explanation: "Sicht anderer Menschen erkennen (Raucher, Nichtraucher, Jugendliche…)" },
  { name: "Teilurteile bilden", explanation: "Einzelne Argumente zuerst bewerten." },
  { name: "Abwägung", explanation: "Kriterien gegeneinander abwägen (z.B. Freiheit vs. Sicherheit)." }
];

// --- PRO-ARGUMENTE
const proArguments = [
  { title: "Gesundheitsschutz", text: "Schützt Unbeteiligte vor Passivrauch." },
  { title: "Jugendschutz", text: "Weniger Normalisierung von Rauchen & Vaping." },
  { title: "Öffentliche Ordnung", text: "Weniger Müll, weniger Konflikte." }
];

// --- CONTRA-ARGUMENTE
const contraArguments = [
  { title: "Gesellschaftliche Akzeptanz", text: "Rauchen ist stark verbreitet – strenge Verbote wären schwer durchsetzbar." },
  { title: "Illegaler Handel", text: "Ein Verbot könnte Schwarzmarkt & illegale Produkte fördern." },
  { title: "Schwieriger Entzug", text: "Viele Menschen sind abhängig – ein Zwangsentzug kann ungesund sein." },
  { title: "Persönliche Freiheit", text: "Erwachsene sollten selbst entscheiden dürfen." },
  { title: "Wirtschaftliche Folgen", text: "Unternehmen würden Einnahmen verlieren." }
];

// --- LERN-QUIZ
const learnQuiz = [
  { question: "Welches Kriterium schützt Unbeteiligte?", options: ["Freiheit", "Sicherheit"], correct: 1 },
  { question: "Effizienz bedeutet…", options: ["Ziel erreichen", "mit wenig Aufwand viel erreichen"], correct: 1 },
  { question: "Legalität bedeutet…", options: ["Gesetzestreue", "Beliebtheit"], correct: 0 }
];

// RENDER LERNEN
function renderList(list, containerId) {
  const container = document.getElementById(containerId);
  list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h4>${item.name || item.title}</h4><p>${item.explanation || item.text}</p>`;
    container.appendChild(div);
  });
}

renderList(criteria, "learn-criteria");
renderList(subSkills, "learn-subskills");
renderList(proArguments, "learn-pro");
renderList(contraArguments, "learn-contra");

// LERN-QUIZ LOGIK
let learnIndex = 0;
const learnBox = document.getElementById("learn-quiz-box");
const learnFeedback = document.getElementById("learn-quiz-feedback");
const learnNext = document.getElementById("learn-quiz-next-btn");

function loadLearnQuiz() {
  const q = learnQuiz[learnIndex];
  learnBox.innerHTML = `<p>${q.question}</p>`;
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.style.display = "block";
    btn.onclick = () => {
      learnFeedback.textContent = i === q.correct ? "Richtig! 🎉" : "Leider falsch!";
      learnFeedback.style.color = i === q.correct ? "green" : "red";
    };
    learnBox.appendChild(btn);
  });
}
loadLearnQuiz();

learnNext.onclick = () => {
  learnIndex = (learnIndex + 1) % learnQuiz.length;
  learnFeedback.textContent = "";
  loadLearnQuiz();
};

// --- ÜBEN
const exerciseData = [
  { text: "Passivrauch gefährdet andere.", correct: "Sicherheit" },
  { text: "Erwachsene sollen selbst entscheiden.", correct: "Freiheit" },
  { text: "Ein Gesetz darf nicht gegen andere Gesetze verstoßen.", correct: "Legalität" },
  { text: "Eine Maßnahme wird als gerecht akzeptiert.", correct: "Legitimität" },
  { text: "Mit wenig Aufwand viel erreichen.", correct: "Effizienz" },
  { text: "Erreicht die Maßnahme überhaupt das Ziel?", correct: "Effektivität" }
];

const exerciseList = document.getElementById("exercise-list");

exerciseData.forEach((item, index) => {
  const div = document.createElement("div");
  div.className = "exercise-item";
  div.innerHTML = `
    <p>${item.text}</p>
    <select data-index="${index}">
      <option>Freiheit</option>
      <option>Sicherheit</option>
      <option>Legalität</option>
      <option>Legitimität</option>
      <option>Effizienz</option>
      <option>Effektivität</option>
    </select>`;
  exerciseList.appendChild(div);
});

document.getElementById("exercise-check-btn").onclick = () => {
  let score = 0;
  document.querySelectorAll("#exercise-list select").forEach(sel => {
    const index = sel.dataset.index;
    if (sel.value === exerciseData[index].correct) score++;
  });
  document.getElementById("exercise-result").textContent = 
    `Du hast ${score} von ${exerciseData.length} richtig.`;
};

// --- QUIZ
let quizIndex = 0;
let quizScore = 0;

const quizBox = document.getElementById("quiz-box");
const quizProgress = document.getElementById("quiz-progress");
const quizFeedback = document.getElementById("quiz-feedback");
const quizRestart = document.getElementById("quiz-restart-btn");

function loadQuiz() {
  const q = learnQuiz[quizIndex];
  quizBox.innerHTML = `<p>${q.question}</p>`;
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      if (i === q.correct) {
        quizScore++;
        quizFeedback.textContent = "Richtig!";
        quizFeedback.style.color = "green";
      } else {
        quizFeedback.textContent = "Falsch!";
        quizFeedback.style.color = "red";
      }
      quizIndex++;
      if (quizIndex < learnQuiz.length) {
        setTimeout(loadQuiz, 900);
      } else {
        quizBox.innerHTML = "";
        quizProgress.textContent = "";
        quizFeedback.textContent = `Fertig! ${quizScore} / ${learnQuiz.length}`;
        quizRestart.classList.remove("hidden");
      }
    };
    quizBox.appendChild(btn);
  });
  quizProgress.textContent = `Frage ${quizIndex + 1}`;
}
loadQuiz();

quizRestart.onclick = () => {
  quizIndex = 0;
  quizScore = 0;
  quizRestart.classList.add("hidden");
  quizFeedback.textContent = "";
  loadQuiz();
};

// --- MEIN URTEIL ---
const posField = document.getElementById("judgement-position");
const textField = document.getElementById("judgement-text");
const summary = document.getElementById("judgement-summary");

document.getElementById("judgement-show-btn").onclick = () => {
  const pos = posField.value;
  const txt = textField.value.trim();

  let gewichtung = 
    pos === "ja" ? "Sicherheit, Gesundheit, Jugendschutz"
  : pos === "nein" ? "Freiheit & Selbstbestimmung"
  : "Abwägen zwischen Freiheit und Sicherheit";

  summary.textContent = 
    `Position: ${pos}\nGewichtung: ${gewichtung}\n\nBegründung:\n${txt}`;
};