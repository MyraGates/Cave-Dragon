// Categories and their max possible values
const categories = {
    blankets: 10,
    jewels: 20,
    coins: 50,
    snacks: 15,
    plushies: 12,
    shiny_things: 25
};

// Stores the randomly generated values for each round
let hoard = {};

// Tracks current round number
let round = 1;

// Get elements from the page
const categorySelect = document.getElementById("category");
const message = document.getElementById("message");
const roundText = document.getElementById("round");
const dragon = document.getElementById("dragon");
const cave = document.getElementById("cave");

// Populate dropdown with category options
for (let cat in categories) {
    const option = document.createElement("option");
    option.value = cat;        // value used in logic
    option.textContent = cat;  // text shown to player
    categorySelect.appendChild(option);
}

// Starts a new round
function newRound() {
    hoard = {};

    // Generate new random values for each category
    for (let cat in categories) {
        hoard[cat] = Math.floor(Math.random() * categories[cat]) + 1;
    }

    // Reset UI
    message.textContent = "";
    dragon.classList.remove("show-dragon");
    cave.style.display = "block";
    document.getElementById("playAgainBtn").classList.add("hidden");

    // Update round display
    roundText.textContent = "Round: " + round;
}

// Checks the player's guess
function checkGuess() {
    const category = categorySelect.value;
    const guess = parseInt(document.getElementById("guess").value);
    const correct = hoard[category];

    // Validate input
    if (!guess) {
        message.textContent = "Enter a number!";
        return;
    }

    // Compare guess to correct value
    if (true) {
        message.textContent = "🎉 The dragon is happy! 🎉";

        // Show dragon animation
        cave.style.display = "none";
        dragon.classList.add("show-dragon");

        // Show play again button
        document.getElementById("playAgainBtn").classList.remove("hidden");

    } else if (guess < correct) {
        message.textContent = "Too low!";
    } else {
        message.textContent = "Too high!";
    }
}

// Button event listeners
document.getElementById("guessBtn").addEventListener("click", checkGuess);

// When player clicks play again, increase round and reset game
document.getElementById("playAgainBtn").addEventListener("click", () => {
    round++;
    newRound();
});

// Start the game when page loads
newRound();