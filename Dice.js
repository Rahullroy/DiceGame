let dice1 = document.getElementById("dice1");
let dice2 = document.getElementById("dice2");
let result = document.getElementById("result");

let player1Value = 0;
let player2Value = 0;

function rollDice1() {
    player1Value = Math.floor(Math.random() * 6) + 1;
    dice1.src = `dice${player1Value}.jpeg`;
    result.innerText = "Player 1 rolled. Now click Player 2 dice.";
}

function rollDice2() {
    if (player1Value === 0) {
        result.innerText = "First click Player 1 dice!";
        return;
    }

    player2Value = Math.floor(Math.random() * 6) + 1;
    dice2.src = `dice${player2Value}.jpeg`;

    if (player1Value > player2Value) {
        result.innerText = "🏆 PLAYER 1 WON";
    } else if (player2Value > player1Value) {
        result.innerText = "🏆 PLAYER 2 WON";
    } else {
        result.innerText = "🤝 DRAW";
    }
}

dice1.addEventListener("click", rollDice1);
dice2.addEventListener("click", rollDice2);




