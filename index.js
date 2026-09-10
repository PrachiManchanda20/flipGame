let mainSection = document.getElementById("mainSection");
let board = document.getElementById("board");

let winning = document.getElementById("winning");

let resettingArr = [];

let checking = false;

let timeVal = document.getElementById("timeVal");
timeVal.textContent = "00:00:00";
let history = document.getElementById("history");
let historyDiv = document.getElementById("historyDiv");

let totalWins = Number(localStorage.getItem("totalWins")) || 0;

let timerStart = false;
let hr = 0;
let min = 0;
let sec = 0;

let symbol = ["+", "-", "*", "%", "/", "!", "@", "^", "+", "-", "*", "%", "/", "!", "@", "^"];


let isFlipped = false;

let bestMove = 0;
let isPlay = false;

let timerId;
let move = document.getElementById("move");
let moveValue = 0;
let moveVal = document.getElementById("moveVal");
let bestTime = document.getElementById("bestTime");
console.log(bestTime);

let timeBest = 0;
console.log(timeBest);
let matchedPairs = 0;
let timerOnTheWin = 0;

let totalTime = document.getElementById("totalTime");

let noOfMoves = document.getElementById("noOfMoves");
let reset = document.getElementById("reset");

let score = 0;

let arr;
arr = getHistoryFromLocalStorage();
createHistory(arr);


function storeDataInLS(arr) {
    localStorage.setItem("History", JSON.stringify(arr));
}
function createHistory(arr) {
    arr.forEach(element => {
        console.log(element);
        historyBoxDisplay(element);
    });
}
function getHistoryFromLocalStorage() {
    let data = localStorage.getItem("History");
    if (!data) {
        return [];
    }

    return JSON.parse(data);

    // return data;
}


function shuffle() {
    for (let i = symbol.length - 1; i >= 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let t = symbol[i];
        symbol[i] = symbol[j];
        symbol[j] = t;
    }
}
shuffle();

let first = null;
let second = null;

mainSection.addEventListener("click", (e) => {

    if (checking) {
        return;
    }
    if (e.target.closest("#reset")) {
        console.log("onreset");
        restartGame();
        timerStartFun();
        // timerStart=false;
    }
    if (e.target.closest("#history")) {
        historyDiv.style.display = "block";
        board.style.display = "none";
        showHistory();
    }

    let box = e.target.closest(".box");
    if (!box) {
        return;
    }

    console.log(box);
    let id = box.id;
    let value = symbol[id - 1];

    console.log(box);
    console.log("box children", box.children[0]);
    let span = box.querySelector("span");
    span.textContent = value;

    console.log(span);
    if (first == null) {
        first = box.children[0];
        console.log(first, "i");
        first.classList.toggle("flipp");
    }
    else if (second == null) {
        console.log(second);
        second = box.children[0];
        console.log("h", second);
        checking = true;
        second.classList.toggle("flipp");
        moveValue++;
            moveVal.textContent = moveValue;
    }
    if (first != null && second != null) {



        if (first.textContent == second.textContent) {
            
            // moveValue++;
            // moveVal.textContent = moveValue;

            first.style.pointerEvents = "none";
            second.style.pointerEvents = "none";

            // box.classList.toggle("flipp");
            // second.classList.toggle("flipp");p

            checking = false;
            // if(first.style.pointerEvents == "none" && second.style.pointerEvents == "none")
            matchedPairs += 1;

            first = null;
            second = null;

            if (matchedPairs >= 8) {
                let winning = document.getElementById("winning");
                winning.style.display = "block";


                totalWins++;
                localStorage.setItem("totalWins", totalWins);
                winn();
                return;
            }
            
            // resettingArr.push(first);
            // resettingArr.push(second);
        }
        else {
            setTimeout(() => {
                first.textContent = "";
                second.textContent = "";

                first.classList.toggle("divs");
                second.classList.toggle("divs");

         first.classList.toggle("flipp");
                second.classList.toggle("flipp");

                
               
                console.log("yes");
                moveValue++;
                moveVal.textContent = moveValue;
               
                first = null;
                second = null;
                 checking = false;
            }, 1000);

        }
    }


    if (e.target.closest("#board") && !timerStart) {
        timerStart = true;
        timerStartFun();

    }

})
let randomNoArray = [0];

function timerStartFun() {
    timerId = setInterval(() => {
        if (sec < 60) {
            sec++;
        }
        else if (sec >= 60) {
            sec = 0;
            min++;
        }
        else if (min >= 60) {
            sec = 0;
            min = 0;
            hr++;
        }
        timeVal.textContent = `${hr}:${min}:${sec}`;
    }, 1000);

}

let randomSymbolsSelected = [0];
let idOfArraySelected = [0];

function stopTimer() {
    clearInterval(timerId);
    timerStart = false;
    timerOnTheWin = `${hr}:${min}:${sec}`;
    timeVal.textContent = `00:00:00`;
}
function winn() {
    stopTimer();

    let winningDiv = document.getElementById("winning");

    let scores = document.getElementById("scores");

    winningDiv.style.display = "block";
    // historyDiv.style.display="none";

    totalTime.children[0].textContent = timerOnTheWin;

    noOfMoves.children[0].textContent = moveValue;

    if (sec < 30 && moveValue <= 10) {
        score = 5;

    }
    else if (sec > 30 && sec < 60 && moveValue > 10) {
        score = 3;
    }
    else if (min >= 1 && sec < 60 && moveValue > 10) {
        score = 2;
    }
    if (timeBest == 0) {
        bestTime.textContent = `${hr}:${min}:${sec}`;
    }
    else {
        if (timeBest < timeVal.textContent) {
            console.log(timeBest);
            // timeBest=;
            bestTime.textContent = timeBest;
        }
        else {
            timeBest = timeVal.textContent;
            bestTime.textContent = `${hr}:${min}:${sec}`;
        }
    }

    if (bestMove == 0 || moveValue < bestMove) {
        bestMove = moveValue;
    }
    // else {
    if (bestMove > moveValue) {
        bestMove = moveValue;
    }
    // else {
    //     bestMove = bestMove;
    // }
    // }

    noOfMoves = moveValue;
    scores.textContent = score;

    let obj = {
        moves: moveValue,
        score: score,
        time: timerOnTheWin,
        date: new Date().toLocaleDateString(),
        totalWins: totalWins,
        bestMove: bestMove,
        bestTime: timeBest,

    }
    arr.push(obj);
    storeDataInLS(arr);
    //try
    console.log(obj);
    historyBoxDisplay(obj);
    timerStart = false;

    isPlay = true;

}
function restartGame() {
    console.log("restarted");
    moveValue = 0;
    moveVal.textContent = 0;

    hr = 0;
    min = 0;
    sec = 0;

    clearInterval(timerId);
    timeVal.textContent = `00:00:00`;



    timerStart = false;

    // timerStartFun();
    // storeDataInLS(arr);

    for (let i = 1; i < 17; i++) {
        let id = document.getElementById(`${i}`);

        id.style.pointerEvents = "auto";
        console.log(id.children[0].textContent);
        id.children[0].textContent = "";
    }

}

function showHistory(element) {
    console.log("historyy");

    console.log(element);
    // let winningDiv = document.getElementById("winning");
    // winningDiv.style.display = "block";
    historyDiv.style.display = "block";
}
function historyBoxDisplay(element) {

    // let winningDiv = document.getElementById("winning");
    // winningDiv.style.display = "block";

    console.log(element);

    let createDiv = document.createElement("div");
    createDiv.classList.add("historyD");

    createDiv.innerHTML = `
    <div class="historyApp">moves: ${element.moves}</div>
    <div class="historyApp">time: ${element.time}</div>
    <div class="historyApp">time: ${element.score}</div>
    <div class="historyApp">Total Games Played: ${element.totalWins}</div>
    <div class="historyApp">Best Move: ${element.bestMove}</div>
    <div class="historyApp">Best Time: ${element.bestTime}</div>
    <div class="historyApp">Best Time: ${element.date}</div>
    `
    historyDiv.appendChild(createDiv);
}

// changeTheValueOnReset(){
//     if(1){

//     }
// }
// for(let i=0;i<resettingArr.length;i++){
// console.log("resettingArr",i);
// }
