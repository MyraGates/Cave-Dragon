// Categories and their max possible values
const categories = {
    blankets: 10,
    jewels: 20,
    coins: 50,
    snacks: 15,
    plushies: 12,
    shiny_things: 25
};

// Stores random values
let hoard = {};
let round = 1;

// Page elements
const categorySelect = document.getElementById("category");
const message = document.getElementById("message");
const roundText = document.getElementById("round");
const dragon = document.getElementById("dragon");
const cave = document.getElementById("cave");
const guessInput = document.getElementById("guess");
const playAgainBtn = document.getElementById("playAgainBtn");

// Populate dropdown
for (let cat in categories) {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat.replace("_", " ");
    categorySelect.appendChild(option);
}

// Start new round
function newRound() {

    hoard = {};

    // Generate random values
    for (let cat in categories) {
        hoard[cat] =
            Math.floor(Math.random() * categories[cat]) + 1;
    }

    // Reset UI
    message.textContent = "";
    guessInput.value = "";

    dragon.classList.remove("show-dragon");
    cave.classList.remove("hide-cave");

    playAgainBtn.classList.add("hidden");

    roundText.textContent = "Round: " + round;
}

// Check guess
function checkGuess() {

    const category = categorySelect.value;
    const guess = parseInt(guessInput.value);

    const correct = hoard[category];

    // Validate input
    if (isNaN(guess)) {
        message.textContent = "Enter a number!";
        return;
    }

    // Correct guess
    if (guess === correct) {

        message.textContent =
            `🎉 Correct! The dragon had ${correct} ${category.replace("_", " ")}!`;

        // Show dragon
        cave.classList.add("hide-cave");
        dragon.classList.add("show-dragon");

        playAgainBtn.classList.remove("hidden");

    }
    // Too low
    else if (guess < correct) {

        message.textContent = "Too low!";
    }
    // Too high
    else {

        message.textContent = "Too high!";
    }
}

// Button events
document
    .getElementById("guessBtn")
    .addEventListener("click", checkGuess);

playAgainBtn.addEventListener("click", () => {
    round++;
    newRound();
});

// Start game
newRound();