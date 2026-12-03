const letterEl = document.getElementById('letter');
const numberEl = document.getElementById('number');
const startButtonEl = document.getElementById('give-number');
const newCardButtonEl = document.getElementById('new-card-button'); 
const giveNumberEl = document.getElementById('give-number');
const pauseButtonEl = document.getElementById('pause-game');


const cellOneEl = document.querySelector('.cell1');
const cellTwoEl = document.querySelector('.cell2');
const cellThreeEl = document.querySelector('.cell3');
const cellFourEl = document.querySelector('.cell4');
const cellFiveEl = document.querySelector('.cell5');

const cellSixEl = document.querySelector('.cell6');
const cellSevenEl = document.querySelector('.cell7');
const cellEightEl = document.querySelector('.cell8');
const cellNineEl = document.querySelector('.cell9');
const cellTenEl = document.querySelector('.cell10');

const cellElevenEl = document.querySelector('.cell11');
const cellTwelveEl = document.querySelector('.cell12');
const cellFourteenEl = document.querySelector('.cell14');
const cellFifteenEl = document.querySelector('.cell15');

const cellSixteenEl = document.querySelector('.cell16');
const cellSeventeenEl = document.querySelector('.cell17');
const cellEighteenEl = document.querySelector('.cell18');
const cellNineteenEl = document.querySelector('.cell19');
const cellTwentyEl = document.querySelector('.cell20');

const cellTwentyoneEl = document.querySelector('.cell21');
const cellTwentytwoEl = document.querySelector('.cell22');
const cellTwentythreeEl = document.querySelector('.cell23');
const cellTwentyfourEl = document.querySelector('.cell24');
const cellTwentyfiveEl = document.querySelector('.cell25');

let intervalId = null;
let startDelayId = null;
let isGameStarted = false;
let isPaused = false;
let callerPool = [];
let calledNumbers = new Set();


startButtonEl.addEventListener('click', startGame);
if (newCardButtonEl) {
    newCardButtonEl.addEventListener('click', generateCard);
    newCardButtonEl.addEventListener('click', startNewGame);
}

generateCard();


function generateCard() {
    calledNumbers.clear();

    document.querySelectorAll('.cell').forEach(cell => {
        cell.style.backgroundColor = '';
    });

    // Generate B column (1-15)
    fillColumn([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], [cellOneEl, cellTwoEl, cellThreeEl, cellFourEl, cellFiveEl]);
    // Generate I column (16-30)
    fillColumn([16,17,18,19,20,21,22,23,24,25,26,27,28,29,30], [cellSixEl, cellSevenEl, cellEightEl, cellNineEl, cellTenEl]);
    // Generate N column (31-45) - 4 cells because of Free Space
    fillColumn([31,32,33,34,35,36,37,38,39,40,41,42,43,44,45], [cellElevenEl, cellTwelveEl, cellFourteenEl, cellFifteenEl]);
    // Generate G column (46-60)
    fillColumn([46,47,48,49,50,51,52,53,54,55,56,57,58,59,60], [cellSixteenEl, cellSeventeenEl, cellEighteenEl, cellNineteenEl, cellTwentyEl]);
    // Generate O column (61-75)
    fillColumn([61,62,63,64,65,66,67,68,69,70,71,72,73,74,75], [cellTwentyoneEl, cellTwentytwoEl, cellTwentythreeEl, cellTwentyfourEl, cellTwentyfiveEl]);
}


function startGame() {
    clearTimeout(startDelayId);
    isGameStarted = true;
    isPaused = false;
    pauseButtonEl.innerText = 'PAUSE';
    resetCallerPool();
    clearInterval(intervalId);
    playGame();
    intervalId = setInterval(playGame, 5000);
}


if (newCardButtonEl) {
    newCardButtonEl.addEventListener('click', startNewGame);
}


function startNewGame() {
    clearInterval(intervalId);
    clearTimeout(startDelayId);
    isGameStarted = true;

    isPaused = false;
    pauseButtonEl.innerText = 'PAUSE'

    letterEl.innerText = '';
    numberEl.innerText = '';
    numberEl.style.backgroundColor = '';
    numberEl.style.color = '';

    generateCard();
    
    startDelayId = setTimeout(() => {
        if (!isPaused) {
            startGame();
        }
    }, 2000);
}


function fillColumn(numbers, cells) {
    for (let i = numbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    for (let i = 0; i < cells.length; i++) {
        cells[i].innerText = numbers[i];
    }
}


function resetCallerPool() {
    calledNumbers.clear();
    callerPool = [];
    for (let i = 1; i <= 75; i++) {
        callerPool.push(i);
    }
    for (let i = callerPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [callerPool[i], callerPool[j]] = [callerPool[j], callerPool[i]];
    }
}


function playGame() {
    if (callerPool.length === 0) {
        letterEl.innerText = 'DONE';
        numberEl.innerText = '-';
        clearInterval(intervalId);
        isGameStarted = false;
        return;
    }

    const currentNumber = callerPool.pop();
    calledNumbers.add(currentNumber);
    let currentLetter = '';

    if (currentNumber <= 15) {
        currentLetter = 'B';
    } else if (currentNumber <= 30) {
        currentLetter = 'I';
    } else if (currentNumber <= 45) {
        currentLetter = 'N';
    } else if (currentNumber <= 60) {
        currentLetter = 'G';
    } else {
        currentLetter = 'O';
    }

    letterEl.innerText = currentLetter;
    numberEl.innerText = currentNumber;
    ballColor(numberEl, currentNumber);
}


function ballColor(element, currentNumber) {
    if (currentNumber <= 15) {
        element.style.backgroundColor = '#fe2712';
        element.style.color = 'white';
    } else if (currentNumber <= 30) {
        element.style.backgroundColor = 'yellow';
        element.style.color = 'black';
    } else if (currentNumber <= 45) {
        element.style.backgroundColor = '#50c878';
        element.style.color = 'white';
    } else if (currentNumber <= 60) {
        element.style.backgroundColor = '#4666FF';
        element.style.color = 'white';
    } else {
        element.style.backgroundColor = '#912cee';
        element.style.color = 'white';
    }
}

document.addEventListener('click', changeCellColor);


function changeCellColor(event) {
    const cell = event.target.closest('.cell');

    if (!cell) return;

    if (cell.classList.contains('cell13')) {
        if (cell.style.backgroundColor === 'yellow') {
            cell.style.backgroundColor = '';
        } else {
            cell.style.backgroundColor = 'yellow';
            checkWin();
        }
        return;
    }


    const cellNumber = parseInt(cell.innerText, 10);
    if (!calledNumbers.has(cellNumber)) {
        return;
    }

    if (cell.style.backgroundColor === 'yellow') {
        cell.style.backgroundColor = '';
    } else {
        cell.style.backgroundColor = 'yellow';
        checkWin();
    }
}


pauseButtonEl.addEventListener('click', pauseGame);


function pauseGame() {
    if (!isGameStarted) return;

    if (!isPaused) {
        clearInterval(intervalId);
        clearTimeout(startDelayId);

        isPaused = true;
        pauseButtonEl.innerHTML = 'RESUME';
    } else {
        isPaused = false;
        pauseButtonEl.innerText = 'PAUSE GAME';

        if (callerPool.length === 0 && calledNumbers.size === 0) {
            startGame();
        } else {
            intervalId = setInterval(playGame, 5000);
        }
        
    }
}


function checkWin() {
    const winPatterns = [
        // Columns (B, I, N, G, O)
        ['.cell1', '.cell2', '.cell3', '.cell4', '.cell5'],
        ['.cell6', '.cell7', '.cell8', '.cell9', '.cell10'],
        ['.cell11', '.cell12', '.cell13', '.cell14', '.cell15'],
        ['.cell16', '.cell17', '.cell18', '.cell19', '.cell20'],
        ['.cell21', '.cell22', '.cell23', '.cell24', '.cell25'],
        
        // Rows (Top to Bottom)
        ['.cell1', '.cell6', '.cell11', '.cell16', '.cell21'],
        ['.cell2', '.cell7', '.cell12', '.cell17', '.cell22'],
        ['.cell3', '.cell8', '.cell13', '.cell18', '.cell23'],
        ['.cell4', '.cell9', '.cell14', '.cell19', '.cell24'],
        ['.cell5', '.cell10', '.cell15', '.cell20', '.cell25'],
        
        // Diagonals
        ['.cell1', '.cell7', '.cell13', '.cell19', '.cell25'],
        ['.cell5', '.cell9', '.cell13', '.cell17', '.cell21']
    ];

    // Check if every cell in at least one pattern is marked
    const hasWon = winPatterns.some(pattern => {
        return pattern.every(selector => {
        // Automatically count the center Free Space as marked
        if (selector === '.cell13') return true; 
        
        const cell = document.querySelector(selector);
        return cell && cell.style.backgroundColor === 'yellow';
        });
    });

    if (hasWon) {
        clearInterval(intervalId);
        isGameStarted = false;
        letterEl.innerText = 'BINGO!';
        numberEl.innerText = '';

        setTimeout(() => {
            
        }, 100);
    }
}
