// // let mainSection=document.getElementById("mainSection");

// // let board=document.getElementById("board");

// // let toalMatches=0;

// // let movesInAmatch=document.getElementById("moveVal");
// // let time=document.getElementById("timeVal");
// // let refresh=document.getElementById("refresh");
// // let bestTime=document.getElementById("bestTime");
// // let history=document.getElementById("history");
// // let box=document.querySelector(".box");

// // let winningTime=document.getElementById("winningTime");
// // let winningMoves=document.getElementById("winningMoves");
// // let scores=document.getElementById("scores");
// // let restart=document.getElementById("restart");

// // let secondes=0;
// // let hr=0;
// // let min=0;
// // let sec=0;

// // let timer=null;
// // let isTimer=1;
// // let ischecking=0;
// // let first=null;
// // let second=null;

// // let symbol=['+','-','*','/','%','^','@','!','+','-','*','/','%','^','@','!'];

// // function shuffle(){
// //     for(let i=symbol.length-1;i>=0;i--){
// //         let j=Math.floor(Math.random()*(i+1));
// //         let t=symbol[i];
// //         symbol[i] = symbol[j];
// //         symbol[j] = t;
// //     }
// // }
// // shuffle();

// // mainSection.addEventListener("click",(e)=>{
// // // console.log(e.target);


// // if(e.target.closest("#refresh")){
// //     stopTime();
// //     return;
// // }
// // if(e.target.closest("#restart")){
// //     stopTime();
// //     return;
// // }

// // if (e.target.closest("#history")){
// //     showHistory();
// //  return;
// // }

// // if(e.target.closest(".box")){
// //     isTimer=1;
// //     if(isTimer){
// //     console.log("started",e.target);
// //     startTime();
// //     isTimer=0;
// //     }

// //     // let boxId=document.getElementById(e.target.id);
// //     //     let divId=document.getElementById(boxId);
// //     //     divId.textContent= ;

// //     if(first==null && ischecking==0){
// //         first=e.target.closest(".box");
// //         console.log(e.target.children[0]);

// //         let divs = first.querySelector(".divs");

// //         divs.textContent = symbol[Number(first.id) - 1];

// //         ischecking=0;
// //         return 0;

// //     }
// //    if(second==null && ischecking==0){
// //         console.log(e.target.children[0]);
// //         second=e.target.closest(".box");
// //         let divs = first.querySelector(".divs");

// //         divs.textContent = symbol[Number(first.id) - 1];
// //         ischecking=1;
// //     }

// // }


// // if(!box){
// //     return;
// // }


// // });

// // function startTime(){
// // timer=setInterval(()=>{
// // secondes++;
// // hr=Math.floor(secondes/3600);
// // min=Math.floor((secondes%3600)/60);
// // sec=secondes%60;

// // timeVal.textContent=`${hr}:${min}:${sec}`;
// // console.log(timeVal.textContent);
// // },1000);

// // }

// // function stopTime(){
// //     clearInterval(timer);
// //     timeVal.textContent=`00:00:00`;
// //     secondes=0;
// //     // isTimer=1;
// // }
//-------------------------------------------------------------------------//
// let mainSection = document.getElementById("mainSection");
// let board = document.getElementById("board");
// let winning = document.getElementById("winning");
// let historyDiv = document.getElementById("historyDiv");
// let moveVal = document.getElementById("moveVal");
// let timeVal = document.getElementById("timeVal");
// let bestTime = document.getElementById("bestTime");
// let refresh = document.getElementById("refresh");
// let history = document.getElementById("history");
// let winningTime = document.getElementById("winningTime");
// let winningMoves = document.getElementById("winningMoves");
// let scores = document.getElementById("scores");
// let restart = document.getElementById("restart");
// let re=document.getElementById("Re");

// let first = null;
// let second = null;
// let ischecking = 0;

// let totalMatches = 0;
// let moves = 0;
// let timer = null;
// let isTimer = 0;

// let secondes = 0;
// let hr = 0;
// let min = 0;
// let sec = 0;

// let score = 0;
// let symbol = ['+', '-', '*', '/', '%', '^', '@', '!', '+', '-', '*', '/', '%', '^', '@', '!'];

// let bestTimeValue = Number(localStorage.getItem("bestTime")) || 0;
// if (bestTimeValue != 0) {
//     bestTime.textContent = Number(localStorage.getItem("bestTime"));
// }

// let bestMove = Number(localStorage.getItem("bestMove")) || 0;

// let totalGames = Number(localStorage.getItem("totalGames")) || 0;

// let gameHistory = JSON.parse(localStorage.getItem("History")) || [];

// function shuffle(){
//     for (let i = symbol.length - 1; i > 0; i--){
//         let j = Math.floor(Math.random() * (i + 1));
//         let temp = symbol[i];
//         symbol[i] = symbol[j];
//         symbol[j] = temp;
//     }
// }

// shuffle();

// mainSection.addEventListener("click", function (e){
//     if(e.target.closest("#refresh")){
//         restartGame();
//         return;
//     }

//     if(e.target.closest("#restart")){
//         restartGame();
//         return;
//     }

//     if(e.target.closest("#history")){
//         showHistory();
//         return;
//     }

//     if(e.target.closest("#winning")){
//         console.log("done");
//         restartGame();
//         return;
//     }
//     let clickedCard = e.target.closest(".box");
//     if(!clickedCard){
//         return;
//     }

//     if(ischecking === 1){
//         return;
//     }

//     if(clickedCard.style.pointerEvents === "none"){
//         return;
//     }

//     if(first === clickedCard){
//         return;
//     }

//     if(isTimer === 0){
//         startTimer();
//         isTimer = 1;
//     }

//     let cardId = Number(clickedCard.id);

//     let divs = clickedCard.querySelector(".divs");
//     divs.textContent = symbol[cardId - 1];

//     // clickedCard.classList.add("flipp");

//     if (first === null) {
//         first = clickedCard;
//         return;
//     }

//     if (second === null) {
//         second = clickedCard;
//         moves++;
//         moveVal.textContent = moves;
//         ischecking = 1;
//         checkCards();
//     }

// });


// function checkCards() {

//     let firstValue = first.querySelector(".divs").textContent;
//     let secondValue = second.querySelector(".divs").textContent;

//     if (firstValue === secondValue) {
//         first.style.pointerEvents = "none";
//         second.style.pointerEvents = "none";

//         totalMatches++;

//         first = null;
//         second = null;
//         ischecking = 0;

//         if (totalMatches === 8) {
//             winGame();
//             return;
//         }
//     }
//     else {
//         setTimeout(() => {

//             first.querySelector(".divs").textContent = "";
//             second.querySelector(".divs").textContent = "";

//             // first.classList.remove("flipp");
//             // second.classList.remove("flipp");

//             first = null;
//             second = null;

//             ischecking = 0;

//         }, 1000);
//     }
// }

// function startTimer() {

//     if (timer !== null) {
//         return;
//     }

//     timer = setInterval(() => {
//         secondes++;
//         hr = Math.floor(secondes / 3600);
//         min = Math.floor((secondes % 3600) / 60);
//         sec = secondes % 60;
//         timeVal.textContent = `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
//     }, 1000);
// }

// function stopTimer() {
//     clearInterval(timer);
//     timer = null;
// }

// function scoring() {
//     if (secondes <= 30 && moves <= 10) {
//         return 3;
//     }
//     else if (secondes <= 60 && moves <= 15) {
//         return 2;
//     }
//     else {
//         return 1;
//     }
// }

// function winGame() {
//     stopTimer();

//     totalGames++;
//     localStorage.setItem("totalGames", totalGames);

//     if (secondes <= 30 && moves <= 10) {
//         score = 5;
//     }
//     else if (secondes <= 60 && moves <= 15) {
//         score = 3;
//     }
//     else {
//         score = 2;
//     }

//     // let rating = calculateRating();
//     let rating = scoring();

//     let finalTime = `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

//     winningTime.textContent = finalTime;
//     winningMoves.textContent = moves;
//     scores.textContent = score;

//     if (bestTimeValue === 0 || secondes < bestTimeValue) {
//         if (second < 60)
//             bestTimeValue = secondes;

//         else if (second > 60) {
//             bestTimeValue = Number(min);
//         }
//         localStorage.setItem("bestTime", bestTimeValue);
//     }
//     let bestHr = Math.floor(bestTimeValue / 3600);
//     let bestMin = Math.floor((bestTimeValue % 3600) / 60);

//     let bestSec = bestTimeValue % 60;

//     bestTime.textContent = `${String(bestHr).padStart(2, "0")}:${String(bestMin).padStart(2, "0")}:${String(bestSec).padStart(2, "0")}`;

//     if (bestMove === 0 || moves < bestMove) {
//         bestMove = moves;
//         localStorage.setItem("bestMove", bestMove);
//     }

//     let date = new Date().toLocaleDateString();
//     let gameData = {
//         moves: moves,
//         time: finalTime,
//         score: score,
//         bestTime: bestTime.textContent,
//         bestMove: bestMove,
//         rating: rating,
//         totalMatches: totalMatches,
//         totalGames: totalGames,
//         date: date
//     };
//     gameHistory.push(gameData);

//     localStorage.setItem("History", JSON.stringify(gameHistory));

//     board.style.display = "none";
//     historyDiv.style.display = "none";
//     winning.style.display = "flex";
// }

// function restartGame() {
//     totalMatches = 0;
//     moves = 0;
//     secondes = 0;
//     hr = 0;
//     min = 0;
//     sec = 0;

//     first = null;
//     second = null;
//     ischecking = 0;
//     isTimer = 0;

//     stopTimer();

//     moveVal.textContent = "0";
//     timeVal.textContent = "00:00:00";
//     board.style.display = "grid";
//     winning.style.display = "none";
//     historyDiv.style.display = "none";

//     for (let i = 1; i <= 16; i++) {
//         let card = document.getElementById(String(i));
//         if (!card) {
//             continue;
//         }
//         card.style.pointerEvents = "auto";
//         card.classList.remove("flipp");

//         let divs = card.querySelector(".divs");
//         if (divs) {
//             divs.textContent = "";
//         }
//     }
//     shuffle();
// }

// function showHistory() {
//     board.style.display = "none";
//     winning.style.display = "none";
//     historyDiv.style.display = "block";
//     historyDiv.innerHTML = "";

//     if (gameHistory.length === 0) {
//         historyDiv.innerHTML = "<h2>No games played yet.</h2>";
//         return;
//     }
//     gameHistory.forEach((game) => {
//         let historyBox = document.createElement("div");
//         historyBox.classList.add("historyD");
//         historyBox.innerHTML = `
//         <div class="oneDiv">
//         <div class="historyApp">
//         Moves: ${game.moves}
//         </div>
//         <div class="historyApp">
//         Time: ${game.time}
//         </div>
//         <div class="historyApp">
//         Score: ${game.score}
//         </div>
//         <div class="historyApp">
//         Best Time: ${game.bestTime}
//         </div>
//         <div class="historyApp">
//         Best Move: ${game.bestMove}
//         </div>
//         <div class="historyApp">
//         Rating: ★★
//         </div>
//         <div class="historyApp">
//         Total Matches: ${game.totalMatches}
//         </div>
//         <div class="historyApp">
//         Total Games Played:${game.totalGames}
//         </div>
//         <div class="historyApp">
//         Date: ${game.date}
//         </div>
//         </div>`;

//         historyDiv.appendChild(historyBox);
//     }
//     );
// }