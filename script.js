
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");
const resultText = document.getElementById("result");

const restartButton = document.getElementById("restart");

const playerIron = document.getElementById("playerIron");
const playerCap = document.getElementById("playerCap");

const scoreIron = document.getElementById("scoreIron");
const scoreCap = document.getElementById("scoreCap");
const scoreDraw = document.getElementById("scoreDraw");

const stars = document.getElementById("stars");

// ESTADO DO JOGO

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;

let pointsIron = 0;
let pointsCap = 0;
let pointsDraw = 0;

// COMBINAÇÕES VENCEDORAS

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

// CLIQUE NAS CASAS

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;

        cell.classList.add(
            currentPlayer.toLowerCase()
        );

        cell.disabled = true;

        checkWinner();

    });

});

// VERIFICAR VITÓRIA OU EMPATE

function checkWinner() {

    let winningLine = null;

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            winningLine = combination;
            break;

        }

    }

    if (winningLine) {

        gameActive = false;

        winningLine.forEach(index => {
            cells[index].classList.add("winner");
        });

        if (currentPlayer === "X") {

            pointsIron++;

            scoreIron.textContent = pointsIron;

            statusText.textContent = "IRON MAN VENCEU!";

            resultText.textContent =
                "🔥 VITÓRIA DO HOMEM DE FERRO!";

        } else {

            pointsCap++;

            scoreCap.textContent = pointsCap;

            statusText.textContent = "CAPTAIN AMERICA VENCEU!";

            resultText.textContent =
                "🛡️ VITÓRIA DO CAPITÃO AMÉRICA!";

        }

        cells.forEach(cell => {
            cell.disabled = true;
        });

        return;

    }

    if (board.every(cell => cell !== "")) {

        gameActive = false;

        pointsDraw++;

        scoreDraw.textContent = pointsDraw;

        statusText.textContent = "EMPATE!";

        resultText.textContent = "🤝 OS HERÓIS EMPATARAM!";

        return;

    }

    changePlayer();

}

// TROCAR JOGADOR

function changePlayer() {

    currentPlayer =
        currentPlayer === "X" ? "O" : "X";

    if (currentPlayer === "X") {

        statusText.textContent =
            "VEZ DO HOMEM DE FERRO!";

        playerIron.classList.add("active");
        playerCap.classList.remove("active");

    } else {

        statusText.textContent =
            "VEZ DO CAPTAIN AMERICA!";

        playerCap.classList.add("active");
        playerIron.classList.remove("active");

    }

}

// NOVA PARTIDA

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    resultText.textContent = "";

    statusText.textContent =
        "VEZ DO HOMEM DE FERRO!";

    playerIron.classList.add("active");
    playerCap.classList.remove("active");

}

restartButton.addEventListener("click", restartGame);

// ESTRELAS DECORATIVAS

for (let i = 0; i < 65; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize =
        Math.random() * 12 + 5 + "px";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    stars.appendChild(star);

}
