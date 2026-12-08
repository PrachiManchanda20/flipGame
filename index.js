const mainSection = document.getElementById("mainSection");
const board = document.getElementById("board");
const winning = document.getElementById("winning");
const historyDiv = document.getElementById("historyDiv");

const timeVal = document.getElementById("timeVal");
const moveVal = document.getElementById("moveVal");
const bestTime = document.getElementById("bestTime");
const bestMoveVal = document.getElementById("bestMoveVal");

const winningTime = document.getElementById("winningTime");
const winningMoves = document.getElementById("winningMoves");
const scoresEl = document.getElementById("scores");

let symbol = ["+", "-", "*", "%", "/", "!", "@", "^", "+", "-", "*", "%", "/", "!", "@", "^"];

let first = null;
let second = null;
let checking = false;

let moveValue = 0;
let matchedPairs = 0;
let score = 0;

let totalSeconds = 0;
let timerId = null;
let timerStart = false;

let totalWins = Number(localStorage.getItem("totalWins")) || 0;
let bestSeconds = 0;
let bestMove = 0;

let arr = getHistoryFromLocalStorage();

/* ---------- start ---------- */
timeVal.textContent = "00:00:00";
moveVal.textContent = 0;
shuffle();
updateBest();
renderHistory();

/* ---------- helpers ---------- */
function formatTime(s) {
    let h = Math.floor(s / 3600);
    let m = Math.floor((s % 3600) / 60);
    let sc = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sc).padStart(2, "0")}`;
}

function timeToSeconds(t) {
    let p = String(t).split(":").map(Number);
    return p[0] * 3600 + p[1] * 60 + p[2];
}

// finds the best time and the lowest moves from ALL saved records
function updateBest() {
    bestSeconds = 0;
    bestMove = 0;

    arr.forEach((r) => {
        let s = timeToSeconds(r.time);
        if (!isNaN(s) && s > 0 && (bestSeconds === 0 || s < bestSeconds)) {
            bestSeconds = s;
        }
        if (r.moves > 0 && (bestMove === 0 || r.moves < bestMove)) {
            bestMove = r.moves;
        }
    });

    bestTime.textContent = bestSeconds ? formatTime(bestSeconds) : "";
    if (bestMoveVal) {
        bestMoveVal.textContent = bestMove ? bestMove : "";
    }
}

function shuffle() {
    for (let i = symbol.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let t = symbol[i];
        symbol[i] = symbol[j];
        symbol[j] = t;
    }
}

function storeDataInLS(data) {
    localStorage.setItem("History", JSON.stringify(data));
}

function getHistoryFromLocalStorage() {
    let data = localStorage.getItem("History");
    if (!data) {
        return [];
    }
    return JSON.parse(data);
}

/* ---------- clicks ---------- */
mainSection.addEventListener("click", (e) => {

    // close history
    if (e.target.closest("#closeHistory")) {
        historyDiv.style.display = "none";
        board.style.display = "flex";
        return;
    }

    // open history
    if (e.target.closest("#history")) {
        historyDiv.style.display = "block";
        board.style.display = "none";
        return;
    }

    // reset / restart
    if (e.target.closest("#reset")) {
        restartGame();
        return;
    }

    // wait while 2 wrong cards are being hidden
    if (checking) {
        return;
    }

    let box = e.target.closest(".box");
    if (!box) {
        return;
    }

    let span = box.querySelector("span");

    // ignore cards that are already open (same card twice, or matched)
    if (span.classList.contains("flipp")) {
        return;
    }

    span.textContent = symbol[box.id - 1];
    span.classList.add("flipp");

    // start the timer on the very first card
    if (!timerStart) {
        timerStart = true;
        timerStartFun();
    }

    // first card of the pair: just remember it
    if (first === null) {
        first = span;
        return;
    }

    // second card of the pair: ONE move is counted here
    second = span;
    moveValue++;
    moveVal.textContent = moveValue;

    if (first.textContent === second.textContent) {
        matchedPairs++;
        first = null;
        second = null;

        if (matchedPairs === 8) {
            winn();
        }
    } else {
        checking = true;
        setTimeout(() => {
            first.textContent = "";
            second.textContent = "";
            first.classList.remove("flipp");
            second.classList.remove("flipp");
            first = null;
            second = null;
            checking = false;
        }, 1000);
    }
});

/* ---------- timer ---------- */
function timerStartFun() {
    clearInterval(timerId);
    timerId = setInterval(() => {
        totalSeconds++;
        timeVal.textContent = formatTime(totalSeconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerStart = false;
}

/* ---------- win ---------- */
function winn() {
    stopTimer();

    totalWins++;
    localStorage.setItem("totalWins", totalWins);

    // score
    if (totalSeconds < 30 && moveValue <= 10) {
        score = 5;
    } else if (totalSeconds < 60) {
        score = 3;
    } else {
        score = 2;
    }

    // fill the winning card
    winningTime.textContent = formatTime(totalSeconds);
    winningMoves.textContent = moveValue;
    scoresEl.textContent = score;
    winning.style.display = "block";

    // save this game
    let obj = {
        moves: moveValue,
        score: score,
        time: formatTime(totalSeconds),
        date: new Date().toLocaleDateString(),
        totalWins: totalWins,
    };
    arr.push(obj);
    storeDataInLS(arr);

    // best values come from ALL records, then redraw the history
    updateBest();
    renderHistory();
}

/* ---------- restart ---------- */
function restartGame() {
    stopTimer();
    totalSeconds = 0;
    timeVal.textContent = "00:00:00";

    moveValue = 0;
    moveVal.textContent = 0;

    matchedPairs = 0;
    first = null;
    second = null;
    checking = false;

    winning.style.display = "none";
    shuffle();

    let spans = document.querySelectorAll(".box span");
    spans.forEach((s) => {
        s.textContent = "";
        s.classList.remove("flipp");
    });
}

/* ---------- history ---------- */
function renderHistory() {
    historyDiv.querySelectorAll(".historyD").forEach((d) => d.remove());
    arr.forEach((r) => historyBoxDisplay(r));
}

function historyBoxDisplay(element) {
    let createDiv = document.createElement("div");
    createDiv.classList.add("historyD");

    createDiv.innerHTML = `
    <div class="historyApp">Moves: ${element.moves}</div>
    <div class="historyApp">Time: ${element.time}</div>
    <div class="historyApp">Score: ${element.score}</div>
    <div class="historyApp">Total Wins: ${element.totalWins}</div>
    <div class="historyApp">Best Move: ${bestMove}</div>
    <div class="historyApp">Best Time: ${formatTime(bestSeconds)}</div>
    <div class="historyApp">Date: ${element.date}</div>
    `;
    historyDiv.appendChild(createDiv);
}