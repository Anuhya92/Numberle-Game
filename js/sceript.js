let secretNumber;
let currentRow = 0;
const maxRows = 5;

let gamesPlayed = 0;
let totalWins = 0;
let totalLosses = 0;

const grid = document.getElementById("grid");
const msg = document.getElementById("message");
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitGuess");
const restartBtn = document.getElementById("restartBtn");
const gamesPlayedEl = document.getElementById("gamesPlayed");
const winsEl = document.getElementById("wins");
const lossesEl = document.getElementById("losses");

function initGrid() {
  grid.innerHTML = "";
  for (let i = 0; i < maxRows * 5; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    const span = document.createElement("span");
    tile.appendChild(span);
    grid.appendChild(tile);
  }
}

function newGame() {
  secretNumber = "";
  for (let i = 0; i < 5; i++) {
    secretNumber += Math.floor(Math.random() * 10);
  }

  currentRow = 0;
  msg.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  restartBtn.classList.add("hidden");

  initGrid();
  console.log("Secret number:", secretNumber);
}

function showMessage(text) {
  msg.textContent = text;
}

function updateStats() {
  gamesPlayedEl.textContent = gamesPlayed;
  winsEl.textContent = totalWins;
  lossesEl.textContent = totalLosses;
}

function submitGuessHandler() {
  let guess = guessInput.value;
  if (guess.length !== 5 || isNaN(guess)) {
    showMessage("💡 Enter exactly 5 digits!");
    return;
  }

  const rowStart = currentRow * 5;

  for (let i = 0; i < 5; i++) {
    const tile = grid.children[rowStart + i];
    const span = tile.querySelector("span");
    span.textContent = guess[i];

    if (guess[i] === secretNumber[i]) {
      tile.classList.add("correct");
    } else if (secretNumber.includes(guess[i])) {
      tile.classList.add("present");
    } else {
      tile.classList.add("absent");
    }
  }

  if (guess === secretNumber) {
    showMessage("🎉 AMAZING! YOU WON! 🏆");
    gamesPlayed++;
    totalWins++;
    updateStats();
    restartBtn.classList.remove("hidden");
    guessInput.disabled = true;
    submitBtn.disabled = true;
    return;
  }

  currentRow++;
  if (currentRow >= maxRows) {
    showMessage("💪 Good try! The number was: " + secretNumber);
    gamesPlayed++;
    totalLosses++;
    updateStats();
    restartBtn.classList.remove("hidden");
    guessInput.disabled = true;
    submitBtn.disabled = true;
    return;
  }

  guessInput.value = "";
  showMessage("");
}

submitBtn.addEventListener("click", submitGuessHandler);
guessInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") submitGuessHandler();
});
restartBtn.addEventListener("click", newGame);

newGame();
