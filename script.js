const questions = [
  {
    question: "বাংলাদেশের জাতীয় ফুল কোনটি?",
    options: ["গোলাপ", "শাপলা", "জবা", "সূর্যমুখী"],
    answer: 1
  },
  {
    question: "বাংলাদেশের রাজধানী কোথায়?",
    options: ["চট্টগ্রাম", "ঢাকা", "খুলনা", "রাজশাহী"],
    answer: 1
  },
  {
    question: "বাংলাদেশের জাতীয় ফল কোনটি?",
    options: ["আম", "কাঁঠাল", "লিচু", "কলা"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerHTML =
    questions[currentQuestion].question;

  let html = "";

  for (let i = 0; i < questions[currentQuestion].options.length; i++) {
    html += `
      <label>
        <input type="radio" name="option" value="${i}">
        ${questions[currentQuestion].options[i]}
      </label><br><br>
    `;
  }

  document.getElementById("options").innerHTML = html;
}

function nextQuestion() {
  let selected = document.querySelector('input[name="option"]:checked');

  if (!selected) {
    alert("একটি উত্তর নির্বাচন করুন");
    return;
  }

  if (Number(selected.value) === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".container").innerHTML = `
      <h2>পরীক্ষা শেষ</h2>
      <h3>আপনার স্কোর: ${score}/${questions.length}</h3>
    `;
  }
}

loadQuestion();