let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "green", "purple"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if (started == false) {
        started = true;
        levelup();
    }
});

function gameFlash(btn) {
    btn.classList.add("gameflash");
    setTimeout(function() {
        btn.classList.remove("gameflash");
    }, 250);
}

// user flash
function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);
}

function levelup() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    // choose a random button
    let randomindex = Math.floor(Math.random() * 4);
    let randomcolor = btns[randomindex];
    let randombtn = document.querySelector(`.${randomcolor}`);

    gameSeq.push(randomcolor);
    gameFlash(randombtn); 
}

function checkAns(index) {
    if (userSeq[index] === gameSeq[index]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! <br> Your score was <b>${level}</b><br> Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    // Get the color id of the clicked button
    let usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    
    checkAns(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

/*let delbtns=document.querySelectorAll(".delete");
for(let i=0;i<delbtns.length;i++){
    delbtns[i].addEventListener("click",function(){
        let par=this.parentElement;
        par.remove();
    })
}
*/// this causes event trap and we are not able tp apply delete as it already does its job so new task which is being entered does not works for this delete button as it is not present in the dom at the time of event listener is being added so we will use event delegation so we use event delegation to solve this problem

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
