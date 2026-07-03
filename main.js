let currentQuiz = [];
let index = 0;
let score = 0;
let wrong = 0;
let timer;
let timeLeft = 300; // ⏱ 5 MINUTES
let userAnswers = [];
const quizzes = {
  html: [
    { q: "HTML full form?", o: ["Hyper Text Markup Language", "Home Tool Markup Language", "High Text Machine"], a: 0 },
    { q: "HTML tag for link?", o: ["<a>", "<link>", "<href>"], a: 0 },
    { q: "HTML is used for?", o: ["Styling", "Structure", "Database"], a: 1 },
    { q: "HTML file extension?", o: [".html", ".css", ".js"], a: 0 },
    { q: "Head tag used for?", o: ["Content", "Metadata", "Images"], a: 1 },
    { q: "Body tag contains?", o: ["Visible content", "Only scripts", "Only styles"], a: 0 },
    { q: "HTML is a?", o: ["Programming language", "Markup language", "Database"], a: 1 },
    { q: "Image tag?", o: ["<img>", "<image>", "<pic>"], a: 0 },
    { q: "Line break tag?", o: ["<br>", "<lb>", "<break>"], a: 0 },
    { q: "Table tag?", o: ["<table>", "<tab>", "<grid>"], a: 0 }
  ],

  css: [
    { q: "CSS full form?", o: ["Cascading Style Sheets", "Color Style System", "Computer Style Sheet"], a: 0 },
    { q: "CSS used for?", o: ["Structure", "Design", "Database"], a: 1 },
    { q: "CSS file extension?", o: [".html", ".css", ".js"], a: 1 },
    { q: "Flexbox is used for?", o: ["Layout", "Database", "Server"], a: 0 },
    { q: "Color property?", o: ["font-color", "color", "text-color"], a: 1 },
    { q: "CSS stands for?", o: ["Style Sheets", "Computer Style", "None"], a: 0 },
    { q: "Margin means?", o: ["Inside space", "Outside space", "Border"], a: 1 },
    { q: "Padding means?", o: ["Inside space", "Outside space", "Image"], a: 0 },
    { q: "Position property?", o: ["layout", "position", "place"], a: 1 },
    { q: "CSS is?", o: ["Language", "Style system", "Database"], a: 1 }
  ],

  js: [
    { q: "JS full form?", o: ["Java Source", "JavaScript", "Just Script"], a: 1 },
    { q: "JS used for?", o: ["Logic", "Styling", "Structure"], a: 0 },
    { q: "Variable keyword?", o: ["var", "style", "class"], a: 0 },
    { q: "Function keyword?", o: ["func", "function", "def"], a: 1 },
    { q: "Array symbol?", o: ["[]", "{}", "()"], a: 0 },
    { q: "Console log used for?", o: ["Print", "Style", "DB"], a: 0 },
    { q: "JS runs in?", o: ["Browser", "Printer", "Excel"], a: 0 },
    { q: "DOM means?", o: ["Document Object Model", "Data Object Model", "Design Object"], a: 0 },
    { q: "Event click?", o: ["onclick", "onpress", "clicker"], a: 0 },
    { q: "JS is?", o: ["Scripting language", "Markup", "Database"], a: 0 }
  ]
};
const startQuiz = (type) => {
  currentQuiz = quizzes[type];
  index = 0;
  score = 0;
  wrong = 0;
  userAnswers = [];
  timeLeft = 300; // reset 5 min

  document.querySelector(".app").style.display = "none";
  document.getElementById("quizBox").classList.remove("hidden");

  startTimer();
  loadQuestion();
};
function loadQuestion() {

  if (index >= currentQuiz.length) {
    showResult();
    return;
  }

  let q = currentQuiz[index];

  document.getElementById("question").innerText = q.q;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.o.forEach((opt, i) => {

    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("option");

    btn.onclick = () => {

      userAnswers.push(i);

      if (i === q.a) {
        score++;
      } else {
        wrong++;
      }

      index++;
      loadQuestion();
    };

    optionsDiv.appendChild(btn);
  });
}
function startTimer() {

  document.getElementById("time").innerText = timeLeft;

  timer = setInterval(() => {

    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      showResult();
    }

  }, 1000);
}
function showResult() {

  clearInterval(timer);

  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");

  let total = currentQuiz.length;
  let percent = Math.round((score / total) * 100);

  let status = percent >= 50 ? "Pass ✅" : "Fail ❌";

  document.getElementById("score").innerHTML =
    `
    Total Questions: ${total}<br>
    Correct: ${score}<br>
    Wrong: ${wrong}<br>
    Percentage: ${percent}%<br>
    Result: ${status}
    `;
}
function reviewQuiz() {

  let box = document.getElementById("reviewBox");
  box.classList.remove("hidden");
  box.innerHTML = "<h2>Review Answers</h2>";

  currentQuiz.forEach((q, i) => {
    box.innerHTML += `
      <p><b>Q:</b> ${q.q}</p>
      <p>Your Answer: ${q.o[userAnswers[i]] || "Not Answered"}</p>
      <p>Correct Answer: ${q.o[q.a]}</p>
      <hr>
    `;
  });
}