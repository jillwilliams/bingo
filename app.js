const letterEl = document.getElementById("letter");
const numberEl = document.getElementById("number");
const startButtonEl = document.getElementById("start-button");
const giveNumberEl = document.getElementById("give-number");

const bEl = document.querySelector(".b");
const iEl = document.querySelector(".i");
const nEl = document.querySelector(".n");
const gEl = document.querySelector(".g");
const oEl = document.querySelector(".o");



const cellOneEl = document.querySelector(".cell1");
const cellTwoEl = document.querySelector(".cell2");
const cellThreeEl = document.querySelector(".cell3");
const cellFourEl = document.querySelector(".cell4");
const cellFiveEl = document.querySelector(".cell5");

const cellSixEl = document.querySelector(".cell6");
const cellSevenEl = document.querySelector(".cell7");
const cellEightEl = document.querySelector(".cell8");
const cellNineEl = document.querySelector(".cell9");
const cellTenEl = document.querySelector(".cell10");

const cellElevenEl = document.querySelector(".cell11");
const cellTwelveEl = document.querySelector(".cell12");
const cellFourteenEl = document.querySelector(".cell14");
const cellFifteenEl = document.querySelector(".cell15");

const cellSixteenEl = document.querySelector(".cell16");
const cellSeventeenEl = document.querySelector(".cell17");
const cellEighteenEl = document.querySelector(".cell18");
const cellNineteenEl = document.querySelector(".cell19");
const cellTwentyEl = document.querySelector(".cell20");

const cellTwentyoneEl = document.querySelector(".cell21");
const cellTwentytwoEl = document.querySelector(".cell22");
const cellTwentythreeEl = document.querySelector(".cell23");
const cellTwentyfourEl = document.querySelector(".cell24");
const cellTwentyfiveEl = document.querySelector(".cell25");



startButtonEl.addEventListener("click", generateRandomNumber);
giveNumberEl.addEventListener("click", playGame);

function generateRandomNumber() {
    // generate numbers for column "B"
    const numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
    const cells = [cellOneEl, cellTwoEl, cellThreeEl, cellFourEl, cellFiveEl];

    for (let i = numbers.length -1; i >0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }

    for (let i = 0; i < cells.length; i++) {
        cells[i].innerText = numbers[i];
    }

    // generate numbers for column "I"
    const numbersI = [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
    const cellsI = [cellSixEl, cellSevenEl, cellEightEl, cellNineEl, cellTenEl];

    for (let i = numbersI.length -1; i >0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbersI[i], numbersI[j]] = [numbersI[j], numbersI[i]];
    }

    for (let i = 0; i < cellsI.length; i++) {
        cellsI[i].innerText = numbersI[i];
    }

    // generate numbers for column "N"
    const numbersN = [31,32,33,34,35,36,37,38,39,40,41,42,43,44,45];
    const cellsN = [cellElevenEl, cellTwelveEl, cellFourteenEl, cellFifteenEl];

    for (let i = numbersN.length -1; i >0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbersN[i], numbersN[j]] = [numbersN[j], numbersN[i]];
    }

    for (let i = 0; i < cellsN.length; i++) {
        cellsN[i].innerText = numbersN[i];
    }

    // generate numbers for column "G"
    const numbersG = [46,47,48,49,50,51,52,53,54,55,56,57,58,59,60];
    const cellsG = [cellSixteenEl, cellSeventeenEl, cellEighteenEl, cellNineteenEl, cellTwentyEl];

    for (let i = numbersG.length -1; i >0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbersG[i], numbersG[j]] = [numbersG[j], numbersG[i]];
    }

    for (let i = 0; i < cellsG.length; i++) {
        cellsG[i].innerText = numbersG[i];
    }

    // generate numbers for column "O"
    const numbersO = [61,62,63,64,65,66,67,68,69,70,71,72,73,74,75];
    const cellsO = [cellTwentyoneEl, cellTwentytwoEl, cellTwentythreeEl, cellTwentyfourEl, cellTwentyfiveEl];

    for (let i = numbersO.length -1; i >0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbersO[i], numbersO[j]] = [numbersO[j], numbersO[i]];
    }

    for (let i = 0; i < cellsO.length; i++) {
        cellsO[i].innerText = numbersO[i];
    }
}


function playGame() {
    const letters = ["B", "I", "N", "G", "O"];
    const randomIndex = Math.floor(Math.random() * letters.length);
    const randomLetter = letters[randomIndex];  
        letterEl.innerText = randomLetter;

    if (randomLetter === "B") {
        const number = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
        const randomNumber = Math.floor(Math.random() * number.length);
        const randomNumbers = number[randomNumber];  
        numberEl.innerText = randomNumbers;
    } 
    if (randomLetter === "I") {
        const number = [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
        const randomNumber = Math.floor(Math.random() * number.length);
        const randomNumbers = number[randomNumber];  
        numberEl.innerText = randomNumbers;
    } 
    if (randomLetter === "N") {
        const number = [31,32,33,34,35,36,37,38,39,40,41,42,43,44,45];
        const randomNumber = Math.floor(Math.random() * number.length);
        const randomNumbers = number[randomNumber];  
        numberEl.innerText = randomNumbers;
    } 
    if (randomLetter === "G") {
        const number = [46,47,48,49,50,51,52,53,54,55,56,57,58,59,60];
        const randomNumber = Math.floor(Math.random() * number.length);
        const randomNumbers = number[randomNumber];  
        numberEl.innerText = randomNumbers;
    }
    if (randomLetter === "O") {
        const number = [61,62,63,64,65,66,67,68,69,70,71,72,73,74,75];
        const randomNumber = Math.floor(Math.random() * number.length);
        const randomNumbers = number[randomNumber];  
        numberEl.innerText = randomNumbers;
    } 
} 

document.addEventListener("click", changeCellColor);


function changeCellColor(event) {
    if (event.target.classList.contains("cell")) {
        event.target.style.backgroundColor = "yellow";
    }
};

// Generates a call every 7 seconds
const intervalId = setInterval(() => {
    playGame()
    }, 7000);






function checkForWin(event) {
    
        
        
    
}


