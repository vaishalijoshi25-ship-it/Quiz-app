const startPage = document.getElementById("start-page");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("startBtn");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreDisplay = document.getElementById("scoreDisplay");
const restartBtn = document.getElementById("restartBtn");

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Language", "Home Tool Markup Language"],
    correct: 0
  },
  {
    question: "What is the full form of CSS?",
    options: ["Creative Style Sheet", "Cascading Style Sheets", "Computer Style Syntax"],
    correct: 1
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "JavaScript", "C++"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

startBtn.addEventListener("click", () => {
  startPage.classList.add("hidden");
  quizPage.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  if (currentQuestion >= questions.length) {
    showResults();
    return;
  }

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => {
      if (index === q.correct) score++;
      currentQuestion++;
      loadQuestion();
    });
    optionsEl.appendChild(btn);
  });
}

function showResults() {
  quizPage.classList.add("hidden");
  resultPage.classList.remove("hidden");
  scoreDisplay.textContent = `You got ${score} out of ${questions.length} correct!`;
}
restartBtn.addEventListener("click", () => {
  resultPage.classList.add("hidden");
  startPage.classList.remove("hidden");
  currentQuestion = 0;
  score = 0;
});
