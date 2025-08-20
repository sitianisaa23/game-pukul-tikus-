const holes = document.querySelectorAll('.hole');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startBtn');

let score = 0;
let currentTime = 30;
let gameInterval;
let moleTimer;

function randomHole() {
  return holes[Math.floor(Math.random() * holes.length)];
}

function showMole() {
  const hole = randomHole();
  const mole = hole.querySelector('.mole');
  mole.classList.add('show');

  mole.onclick = () => {
    if (mole.classList.contains('show')) {
      score++;
      scoreEl.textContent = score;
      mole.classList.remove('show');
    }
  };

  setTimeout(() => {
    mole.classList.remove('show');
  }, 800);
}

function startGame() {
  score = 0;
  currentTime = 30;
  scoreEl.textContent = score;
  timeEl.textContent = currentTime;
  startBtn.disabled = true;

  moleTimer = setInterval(showMole, 700);

  gameInterval = setInterval(() => {
    currentTime--;
    timeEl.textContent = currentTime;
    if (currentTime === 0) {
      clearInterval(gameInterval);
      clearInterval(moleTimer);
      alert(`Waktu habis! Skor akhir: ${score}`);
      startBtn.disabled = false;
    }
  }, 1000);
}

startBtn.addEventListener('click', startGame);
