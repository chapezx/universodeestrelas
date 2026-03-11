const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let estrelas = [];
let meteoros = [];

for(let i=0;i<500;i++){
estrelas.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.5
});
}

function criarMeteoro(){
meteoros.push({
x:Math.random()*canvas.width,
y:-50,
size:2,
speed:8
});
}

setInterval(criarMeteoro,1500);

function desenhar(){

ctx.fillStyle="black";
ctx.fillRect(0,0,canvas.width,canvas.height);

for(let i=0;i<estrelas.length;i++){

let s = estrelas[i];

ctx.beginPath();
ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
ctx.fillStyle="white";
ctx.fill();

s.y += s.speed;

if(s.y > canvas.height){
s.y = 0;
s.x = Math.random()*canvas.width;
}

}

for(let i=0;i<meteoros.length;i++){

let m = meteoros[i];

ctx.beginPath();
ctx.moveTo(m.x,m.y);
ctx.lineTo(m.x-40,m.y-40);
ctx.strokeStyle="white";
ctx.lineWidth=2;
ctx.stroke();

m.x += 6;
m.y += 6;

}

requestAnimationFrame(desenhar);

}

desenhar();

const botao = document.getElementById("startBtn");
const musica = document.getElementById("musica");
const inicio = document.getElementById("inicio");
const frase = document.getElementById("frase");

botao.onclick = function(){

    if(document.documentElement.requestFullscreen){
document.documentElement.requestFullscreen();
}

inicio.style.display="none";

musica.play();
 
const pergunta = document.getElementById("pergunta");
const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");
const resposta = document.getElementById("resposta");

const mensagemFinal = document.getElementById("mensagemFinal");

setTimeout(()=>{
// depois de clicar em começar
// PRIMEIRA FRASE
frase.innerHTML = "Se as estrelas fossem tão lindas quanto você, eu passaria noites em claro olhando para o céu...";
frase.style.opacity = 1;

setTimeout(()=>{

//some a primeira frase
frase.style.opacity = 0;

setTimeout(()=>{

// SEGUNDA FRASE
frase.innerHTML = "E se eu visse uma estrela cadente...";
frase.style.opacity = 1;

setTimeout(()=>{

//some a segunda frase    
frase.style.opacity = 0;

setTimeout(()=>{

// aparece a terceira frase
frase.innerHTML = "Eu pediria apenas um instante para ver você"
frase.style.opacity = 1;

setTimeout (()=>{
//some a terceira frase
frase.style.opacity = 0;

setTimeout (()=>{

// aparece a pergunta
pergunta.style.opacity = 1;

},7000);//espera 7s para a pergunta

},12000);//terceira frase dura 12 segundos

},5000);//espera 5s para a terceira frase 

},12000); //segunda frase dura 12 segundos

},5000);//espera 5s para segunda frase

},12000); //primeira frase dura 12s

},8000);// espera 8s para a primeira frase



btnSim.onclick = function(){
mensagemFinal.innerHTML = "";
mensagemFinal.innerHTML = "Sabia que você ia gostar ❤️";
mensagemFinal.style.opacity = 1;

explodirEstrelas();

}


btnNao.onclick = function(){
mensagemFinal.innerHTML = "";
mensagemFinal.innerHTML = "Tudo bem, fiz com carinho mesmo assim ❤️";
mensagemFinal.style.opacity = 1;

}


function explodirEstrelas(){

for(let i=0;i<200;i++){

estrelas.push({
x:canvas.width/2,
y:canvas.height/2,
size:Math.random()*3,
speed:Math.random()*5
});

}

}

};