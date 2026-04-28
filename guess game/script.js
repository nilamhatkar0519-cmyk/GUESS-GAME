let randomNumber;
let maxRange = 50;
let attemptsLeft = 6;
let score = 100;

function startGame() {
    maxRange = parseInt(document.getElementById("difficulty").value);
    randomNumber = Math.floor(Math.random() * maxRange) + 1;

    attemptsLeft = 6;
    score = 100;

    document.getElementById("attempts").innerText = attemptsLeft;
    document.getElementById("score").innerText = score;
    document.getElementById("message").innerText = "Start guessing...";
    document.getElementById("guess").value = "";
}

function checkGuess() {
    let userGuess = parseInt(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!userGuess) {
        message.innerText = "Please enter a number!";
        return;
    }

    attemptsLeft--;

    if (userGuess === randomNumber) {
        message.innerText = "🎉 Correct! You Won!";
        return;
    } 
    else if (userGuess > randomNumber) {
        message.innerText = "Too High! Try again.";
    } 
    else {
        message.innerText = "Too Low! Try again.";
    }

    score -= 10;

    if (attemptsLeft <= 0) {
        message.innerText = "❌ Game Over! Number was " + randomNumber;
    }

    document.getElementById("attempts").innerText = attemptsLeft;
    document.getElementById("score").innerText = score;
}

function restartGame() {
    startGame();
}