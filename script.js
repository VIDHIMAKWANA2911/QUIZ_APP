const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: {
      A: "Berlin",
      B: "Madrid",
      C: "Paris",
      D: "Rome"
    },
    correctAnswer: "C"
  },
  {
    question: "Which language runs in a web browser?",
    options: {
      A: "Java",
      B: "C",
      C: "Python",
      D: "JavaScript"
    },
    correctAnswer: "D"
  },
  {
    question: "What does CSS stand for?",
    options: {
      A: "Central Style Sheets",
      B: "Cascading Style Sheets",
      C: "Cascading Simple Sheets",
      D: "Cars SUVs Sailboats"
    },
    correctAnswer: "B"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: {
      A: "<link>",
      B: "<href>",
      C: "<a>",
      D: "<hyper>"
    },
    correctAnswer: "C"
  },
  {
    question: "Which company developed the React library?",
    options: {
      A: "Google",
      B: "Facebook",
      C: "Microsoft",
      D: "Apple"
    },
    correctAnswer: "B"
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const timerText = document.getElementById("timer");
const scoreText = document.getElementById("score-text");

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selected = false;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startScreen.classList.add("hide");
  quizScreen.classList.remove("hide");
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  selected = false;
  timeLeft = 15;
  timerText.innerText = `Time Left: ${timeLeft}s`;
  timer = setInterval(updateTimer, 1000);

  let q = quizQuestions[currentQuestion];
  questionText.innerText = q.question;
  questionCount.innerText = `${currentQuestion + 1} of ${quizQuestions.length}`;
  
  optionsContainer.innerHTML = "";

  Object.entries(q.options).forEach(([key, value]) => {
    let btn = document.createElement("button");
    btn.innerText = `${key}: ${value}`;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectAnswer(key, btn));
    optionsContainer.appendChild(btn);
  });
}

function updateTimer() {
  timeLeft--;
  timerText.innerText = `Time Left: ${timeLeft}s`;
  if (timeLeft === 0) {
    clearInterval(timer);
    nextQuestion();
  }
}

function selectAnswer(selectedKey, btn) {
  if (selected) return; 
  selected = true;
  clearInterval(timer);

  let q = quizQuestions[currentQuestion];
  let buttons = optionsContainer.querySelectorAll("button");

  buttons.forEach(b => b.disabled = true);

  if (selectedKey === q.correctAnswer) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons.forEach(b => {
      if (b.innerText.startsWith(q.correctAnswer)) {
        b.classList.add("correct");
      }
    });
  }
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hide");
  resultScreen.classList.remove("hide");
  scoreText.innerText = ` You scored ${score} out of ${quizQuestions.length}`;
}

function restartQuiz() {
  resultScreen.classList.add("hide");
  startScreen.classList.remove("hide");
}
