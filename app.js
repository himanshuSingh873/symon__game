let gameseq=[];
let userseq=[];
let btns=["red","green","yellow","blue"];
let h2= document.querySelector("h3");
let stared=false;
let level=0;


document.addEventListener("keypress",function(){
    if (stared==false) {  
console.log("game started");
stared=true;
    }
    levelup();
});



function gameflash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash");
 },200); 
}
function userflash(btn){
 btn.classList.add("userflash");
 setTimeout(function(){
    btn.classList.remove("userflash");
 },200); 
}


function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
  let rnd=Math.floor(Math.random()*3);
  let rndColor=btns[rnd];
  let rndbutton=document.querySelector(`.${rndColor}`);
  gameseq.push(rndColor);
  console.log(gameseq);
  
    gameflash(rndbutton);
}

function checkAns(idx){
    console.log("curr level",level);
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length ==gameseq.length) {
            setTimeout(levelup,1000);
        }
        console.log("same");
    }else{
        h2.innerHTML=`Game over !<b> Your score ${level}</b> <br> Press any key to restart Game`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
         document.querySelector("body").style.backgroundColor="white";
        },1000)
        reset();
    }
}



function btnpress(){
    let bnt=this;
    userflash(bnt)
   console.log(this);

    usercolr= bnt.getAttribute("id");
    console.log(usercolr);
    userseq.push(usercolr);
    checkAns(userseq.length -1);
}


let allbtns=document.querySelectorAll(".bnt");
for(bnt of allbtns){
    bnt.addEventListener("click",btnpress);
}


function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}