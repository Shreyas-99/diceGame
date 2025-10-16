'use strict';
const total_0 = document.querySelector('.total__0');
const total_1 = document.querySelector('.total__1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.newGame');
const btnRoll = document.querySelector('.rollDice');
const btnhold = document.querySelector('.hold');
const diceImg = document.querySelector('div img');  //getting src of image which is inside the div
const curNum0 = document.querySelector('.currentNumber0');
const curNum1 = document.querySelector('.currentNumber1');
const rightBox = document.querySelector('.right');
const leftBox = document.querySelector('.left');
const winnerBox=document.querySelector('.winner');
const btnRePlay=document.querySelector('.rePlay');
let currentSum = 0;
const score = [0, 0];
let activePlayer = 0;

total_1.textContent = '00';
total_1.style.fontSize = '36px';


total_0.textContent = '00';
total_0.style.fontSize = '36px';
diceEl.classList.add('hidden');


if (activePlayer === 0) {
    //with left
    leftBox.classList.add('shadowl');
    rightBox.classList.add('brightness');
    rightBox.classList.remove('shadowr');
    leftBox.classList.remove('brightness');

}
else if (activePlayer === 1) {
    // with right
    leftBox.classList.remove('shadowl');
    rightBox.classList.remove('brightness');
    rightBox.classList.add('shadowr');
    leftBox.classList.add('brightness');

}
//=============================HOLD===================================
//====================================================================
btnhold.addEventListener('click', function () {

    score[activePlayer] += currentSum;
    document.querySelector(`.total__${activePlayer}`).textContent = score[activePlayer];


    if(score[activePlayer]>=20)
        {  if(activePlayer===0){
            rightBox.classList.remove('brightness');
        }else if(activePlayer===1){
            leftBox.classList.remove('brightness'); 
        }
            winnerBox.classList.remove('hidden');
            btnRePlay.classList.remove('hidden');
            document.querySelector('.winner p').textContent=activePlayer===0?'PLAYER 1 HAS WON':'PLAYER 2 HAS WON';
        }
        

    currentSum = 0;
    document.querySelector(`.currentNumber${activePlayer}`).textContent = currentSum;

    activePlayer = activePlayer === 1 ? 0 : 1;// activePlayer = (!activePlayer * 1);
    if (activePlayer === 0) {
        //with left
        leftBox.classList.add('shadowl');
        rightBox.classList.add('brightness');
        rightBox.classList.remove('shadowr');
        leftBox.classList.remove('brightness');

    }
    else if (activePlayer === 1) {
        // with right
        leftBox.classList.remove('shadowl');
        rightBox.classList.remove('brightness');
        rightBox.classList.add('shadowr');
        leftBox.classList.add('brightness');

    }
  
})

//==================================ROLL================================================
//======================================================================================
btnRoll.addEventListener('click', function () {
    if (activePlayer === 0) {
        //with left
        leftBox.classList.add('shadowl');
        rightBox.classList.add('brightness');
        rightBox.classList.remove('shadowr');
        leftBox.classList.remove('brightness');

    }
    else if (activePlayer === 1) {
        // with right
        leftBox.classList.remove('shadowl');
        rightBox.classList.remove('brightness');
        rightBox.classList.add('shadowr');
        leftBox.classList.add('brightness');

    }
    const dice = Math.trunc(Math.random() * 6) + 1;
    // console.log(dice);

    diceEl.classList.remove('hidden');
    diceImg.src = `./imges/dice${dice}.png`;
    if (dice !== 1) {
        currentSum += dice;
        // console.log(currentSum);

        document.querySelector(`.currentNumber${activePlayer}`).textContent = currentSum;
    } else {


        currentSum = 0
        document.querySelector(`.currentNumber${activePlayer}`).textContent = currentSum;
        activePlayer = activePlayer === 1 ? 0 : 1;// activePlayer = (!activePlayer * 1);
        if (activePlayer === 0) {
            //with left
            leftBox.classList.add('shadowl');
            rightBox.classList.add('brightness');
            rightBox.classList.remove('shadowr');
            leftBox.classList.remove('brightness');

        }
        else if (activePlayer === 1) {
            // with right
            leftBox.classList.remove('shadowl');
            rightBox.classList.remove('brightness');
            rightBox.classList.add('shadowr');
            leftBox.classList.add('brightness');

        }
    }

})


//===============================NEW GAME====================================================
//===========================================================================================
btnNew.addEventListener('click', function () {
    diceEl.classList.add('hidden');
    currentSum=0;
    score[0] = 0;
    score[1] = 0;
    total_0.textContent = '00';
    total_1.textContent = '00';
    curNum0.textContent = '00';
    curNum1.textContent = '00';
    activePlayer = activePlayer === 1 ? 0 : 1;
    if (activePlayer === 0) {
        //with left
        leftBox.classList.add('shadowl');
        rightBox.classList.add('brightness');
        rightBox.classList.remove('shadowr');
        leftBox.classList.remove('brightness');

    }
    else if (activePlayer === 1) {
        // with right
        leftBox.classList.remove('shadowl');
        rightBox.classList.remove('brightness');
        rightBox.classList.add('shadowr');
        leftBox.classList.add('brightness');

    }

})


//===============================REPLAY===================================
//========================================================================
btnRePlay.addEventListener('click',function(){
    // activePlayer = activePlayer === 1 ? 0 : 1;
    winnerBox.classList.add('hidden');
    btnRePlay.classList.add('hidden');
    diceEl.classList.add('hidden');
    score[0] = 0;
    score[1] = 0;
    total_0.textContent = '00';
    total_1.textContent = '00';
    curNum0.textContent = '00';
    curNum1.textContent = '00';
    
    if (activePlayer === 0) {
        //with left
        leftBox.classList.add('shadowl');
        rightBox.classList.add('brightness');
        rightBox.classList.remove('shadowr');
        leftBox.classList.remove('brightness');

    }
    else if (activePlayer === 1) {
        // with right
        leftBox.classList.remove('shadowl');
        rightBox.classList.remove('brightness');
        rightBox.classList.add('shadowr');
        leftBox.classList.add('brightness');

    }

})