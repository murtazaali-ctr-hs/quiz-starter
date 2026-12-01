// quiz.js — the quiz engine. Reads QUIZ, RESULTS and QUESTIONS from questions.js.

const app = document.getElementById("app");

let current = 0;
let scores = {};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showStart() {
  app.replaceChildren();
  const card = el("section", "card");
  card.append(el("h1", "title", QUIZ.title));
  card.append(el("p", "intro", QUIZ.intro));
  const start = el("button", "primary", "Start");
  start.addEventListener("click", () => {
    current = 0;
    scores = Object.fromEntries(RESULTS.map((r) => [r.id, 0]));
    showQuestion();
  });
  card.append(start);
  app.append(card);
}

function showQuestion() {
  const q = QUESTIONS[current];
  app.replaceChildren();
  const card = el("section", "card");
  card.append(el("p", "progress", `Question ${current + 1} of ${QUESTIONS.length}`));
  card.append(el("h2", "question", q.text));

  const list = el("div", "answers");
  q.answers.forEach((answer) => {
    const btn = el("button", "answer", answer.text);
    btn.addEventListener("click", () => {
      scores[answer.result] += 1;
      current += 1;
      if (current < QUESTIONS.length) {
        showQuestion();
      } else {
        showResult();
      }
    });
    list.append(btn);
  });
  card.append(list);
  app.append(card);
}

function winningResult() {
  // Highest score wins; ties go to the result listed first in RESULTS.
  return RESULTS.reduce((best, r) => (scores[r.id] > scores[best.id] ? r : best), RESULTS[0]);
}

function showResult() {
  const result = winningResult();
  app.replaceChildren();
  const card = el("section", "card");
  card.append(el("p", "progress", "Your result"));
  card.append(el("h2", "result-name", result.name));
  // TODO: This is a placeholder results screen. Make it worth sharing.
  const again = el("button", "secondary", "Take it again");
  again.addEventListener("click", showStart);
  card.append(again);
  app.append(card);
}

showStart();
