let gameSeq = [];
let userSeq = [];
let colors = ["pink", "skin", "blue", "skyBlue"];
let h2 = document.querySelector('h2');
let h3 = document.querySelector('h3');

let started = false;
let level = 0;
let hScore = 0;

document.addEventListener("keypress", function(){
    if(!started){
        console.log("Game started");
        started = true;
        h3.innerText = `Highest Score: ${hScore}`;
        levelUp();
    }
});

function gameFlash(bt) {
    bt.classList.add("flash");
    setTimeout(function(){
        bt.classList.remove("flash");
    }, 250);
}

function userFlash(bt) {
    bt.classList.add("userflash");
    setTimeout(function(){
        bt.classList.remove("userflash");
    }, 150);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let rndIdx = Math.floor(Math.random() * 3);
    let rndClr = colors[rndIdx];
    let rndBtn = document.querySelector(`.${rndClr}`);

    gameSeq.push(rndClr);
    gameFlash(rndBtn);
    console.log(gameSeq);

}

function checkAns(idx) {
    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br>Press any key to start again.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        if(hScore < level){
            hScore = level;
            h3.innerText = `Highest Score: ${hScore}`;
        }
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);
    let userClr = btn.getAttribute("id");
    // console.log(userClr);
    userSeq.push(userClr);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll('.btn');

for(btn of allBtns) {
    btn.addEventListener('click', btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}