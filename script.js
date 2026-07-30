let enteredPin = "";
const correctPin = "3107";

const buttons = document.querySelectorAll(".key");
const dots = document.querySelectorAll(".pin-dots span");

buttons.forEach(button => {

button.addEventListener("click", () => {

const value = button.innerText;

if(value==="⌫"){

enteredPin = enteredPin.slice(0,-1);

}else{

if(enteredPin.length<4){

enteredPin += value;

}

}

dots.forEach((dot,index)=>{

dot.style.background = index < enteredPin.length ? "#ff1493" : "white";

});

if(enteredPin===correctPin){

window.location.href="loading.html";

}

});

});