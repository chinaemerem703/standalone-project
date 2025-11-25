let secretNumber = Math.floor(Math.random() * 100) + 1;



let attempts = 0;
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const messageElement = document.querySelector(".message");
const attemptsElement = document.querySelector(".attempts");
const newGameBtn = document.querySelector(".new-game-button");

function checkGuess() {
  const guess = parseInt(guessInput.value);
  if (isNaN(guess)|| guess < 1 || guess > 100) {
    messageElement.textContent = "❌ Please enter a number between 1 and 100!";
    messageElement.className = 'message error';
    return;
  }
  attempts++;
  attemptsElement.textContent = `${attempts}`;
  if (guess === secretNumber) {
    messageElement.textContent = `🎉 Correct! You guessed it in ${attempts} attempts!`;
    messageElement.className = 'message correct';
    guessBtn.disabled = true;
 guessBtn.textContent = 'Won!';
  } else if (guess < secretNumber) {
    messageElement.textContent = '📈 Too low! Try again.';
    messageElement.className = 'message too-low';
  } else {
    messageElement.textContent = '📉 Too high! Try again.';
    messageElement.className = 'message too-high';
  }
  guessInput.value = '';
   guessInput.focus();
}

function newGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsElement.textContent = 'Attempts: 0';
  messageElement.textContent = '';
  messageElement.className = 'message';
 guessInput.value = '';
  guessBtn.disabled = false;
  guessBtn.textContent = 'Guess';
  guessInput.focus();
}

guessBtn.addEventListener('click', checkGuess);
guessInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkGuess();
});
newGameBtn.addEventListener('click', newGame);
guessInput.focus();
