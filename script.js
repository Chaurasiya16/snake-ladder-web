// select elements
let board = document.querySelector(".board");
let button = document.getElementById("rollDice");
let diceText = document.getElementById("diceResult");

// players
let player1 = document.getElementById("player1");
let player2 = document.getElementById("player2");

// positions
let position1 = 1;
let position2 = 1;

// turn system
let currentPlayer = 1;

// 🎯 create board
for (let i = 1; i <= 100; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");

    let row = Math.floor((i - 1) / 10);
    let num;

    if (row % 2 === 0) {
        num = i;
    } else {
        num = row * 10 + (10 - (i % 10 || 10)) + 1;
    }

    cell.innerText = num;
    cell.id = "cell-" + num;

    board.appendChild(cell);
}

// 🐍 snakes
let snakes = {
    99: 10,
    70: 50,
    52: 42,
    
};

// 🪜 ladders
let ladders = {
    2: 38,
    7:14,
    28: 84
};

// 🎲 button click
button.addEventListener("click", function () {

    let dice = Math.floor(Math.random() * 6) + 1;
    diceText.innerText = "Dice: " + dice;

    console.log("🎲 Dice:", dice);

    if (currentPlayer === 1) {

        position1 += dice;
        if (position1 > 100) position1 -= dice;

        if (snakes[position1]) position1 = snakes[position1];
        if (ladders[position1]) position1 = ladders[position1];

        movePlayer("player1", position1);

        console.log("Player1 Position:", position1);

        if (position1 === 100) {
            alert("🎉 Player 1 Wins!");
            return;
        }

        currentPlayer = 2;

    } else {

        position2 += dice;
        if (position2 > 100) position2 -= dice;

        if (snakes[position2]) position2 = snakes[position2];
        if (ladders[position2]) position2 = ladders[position2];

        movePlayer("player2", position2);

        console.log("Player2 Position:", position2);

        if (position2 === 100) {
            alert("🎉 Player 2 Wins!");
            return;
        }

        currentPlayer = 1;
    }

    console.log("Next Turn:", currentPlayer);
});

// 🚶 move player
function movePlayer(playerId, position) {
    let cell = document.getElementById("cell-" + position);
    let player = document.getElementById(playerId);

    if (cell) {
        cell.appendChild(player);
    } else {
        console.error("Cell not found:", position);
    }
}

// 🎯 initial position
movePlayer("player1", position1);
movePlayer("player2", position2);