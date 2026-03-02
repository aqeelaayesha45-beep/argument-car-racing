const bgm = document.getElementById("bgm");
const startScreen = document.getElementById("startScreen");
const endTitle = document.getElementById("endTitle");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const questionText = document.getElementById("question");
const gameover = document.getElementById("gameover");
const finalScore = document.getElementById("finalScore");

let lane = 1;
let score = 0;
let speed = 2;
let answers = [];
let currentQuestion = 0;

const questions = [
  {
    question: "Pendapat utama dalam teks argumentasi disebut...",
    options: ["Tesis", "Narasi", "Deskripsi"],
    correct: 0
  },
  {
    question: "Bagian yang berisi alasan disebut...",
    options: ["Orientasi", "Argumen", "Resolusi"],
    correct: 1
  },
  {
    question: "Tujuan teks argumentasi adalah...",
    options: ["Menghibur", "Meyakinkan", "Menceritakan"],
    correct: 1
  },
  {
    question: "Bagian akhir teks argumentasi disebut...",
    options: ["Penegasan ulang", "Komplikasi", "Klimaks"],
    correct: 0
  },
  {
    question: "Argumen yang kuat harus didukung oleh...",
    options: ["Fakta dan data", "Pendapat kosong", "Imajinasi"],
    correct: 0
  }
];

function setPosition() {
  player.style.left = (lane * 80 + 30) + "px";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && lane > 0) {
    lane--;
    setPosition();
  }
  if (e.key === "ArrowRight" && lane < 2) {
    lane++;
    setPosition();
  }
});

function moveLeft(){
  if(lane > 0){
    lane--;
    setPosition();
  }
}

function moveRight(){
  if(lane < 2){
    lane++;
    setPosition();
  }
}

function spawnAnswers() {

  questionText.textContent = questions[currentQuestion].question;
  answers = [];

  for (let i = 0; i < 3; i++) {

    let div = document.createElement("div");
    div.classList.add("answer");
    div.textContent = questions[currentQuestion].options[i];

    div.style.left = (i * 80 + 10) + "px";
    div.style.top = "0px";

    div.dataset.correct = (i === questions[currentQuestion].correct);

    document.querySelector(".road").appendChild(div);
    answers.push(div);
  }
}

function moveAnswers() {

  answers.forEach((ans) => {

    let top = parseInt(ans.style.top);
    ans.style.top = (top + speed) + "px";

    if (top > 420) {

      let answerLane = Math.floor((parseInt(ans.style.left) - 10) / 80);

      if (answerLane === lane) {

        if (ans.dataset.correct === "true") {
          score += 20;
          scoreText.textContent = score;
        } else {
          endGame("GAME OVER 💥");
        }

      }

      ans.remove();
    }
  });

  answers = answers.filter(a => a.isConnected);

  if (answers.length === 0) {
    currentQuestion++;

    if (currentQuestion >= questions.length) {
      endGame("SELESAI! 🎉");
      return;
    }

    spawnAnswers();
  }
}

function endGame(titleText){

  clearInterval(loop);
  bgm.pause(); // berhenti musik

  if(titleText.includes("SELESAI")){
    endTitle.textContent = "FINISH 🎉";
  } else {
    endTitle.textContent = "GAME OVER 💥";
  }

  finalScore.textContent = score;
  gameover.style.display = "flex";
}
let loop;

function startGame(){
  startScreen.style.display = "none";
  bgm.play(); // mulai musik
  spawnAnswers();
  setPosition();
  loop = setInterval(moveAnswers, 20);
}