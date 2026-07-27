const envelope =
document.getElementById("envelope");

const paper =
document.querySelector(".paper");

const letterText =
document.getElementById("letterText");

const button =
document.getElementById("continue");


const canvas =
document.getElementById("stars");

const ctx =
canvas.getContext("2d");



// =====================
// ESTRELLAS
// =====================


function resize(){

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

}


resize();


window.addEventListener(
"resize",
resize
);



let stars=[];


for(let i=0;i<300;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        opacity:Math.random(),

        speed:Math.random()*0.02

    });

}



function starsAnimation(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(s=>{


        s.opacity+=s.speed;


        if(s.opacity>=1 || s.opacity<=.2){

            s.speed*=-1;

        }


        ctx.beginPath();


        ctx.arc(
            s.x,
            s.y,
            s.r,
            0,
            Math.PI*2
        );


        ctx.fillStyle=
        `rgba(255,255,255,${s.opacity})`;


        ctx.fill();


    });



    requestAnimationFrame(
        starsAnimation
    );


}


starsAnimation();



// =====================
// CARTA
// =====================


const message = `Mi princesita ❤️


Sé que la distancia no siempre es fácil.

A veces quisiera poder estar ahí,
abrazarte y compartir muchos momentos contigo.


Pero quiero que recuerdes algo...

Aunque Bogotá y Villavicencio estén separadas,
mi corazón siempre busca la forma de acercarse al tuyo.


Gracias por llegar a mi vida,
por tus sonrisas,
por tus palabras
y por hacer mis días mejores.


Esta pequeña carta es solo una forma
de decirte lo especial que eres para mí.


Y ahora quiero preguntarte algo...

❤️`;



let opened=false;

let position=0;



envelope.addEventListener(
"click",
()=>{


    if(opened) return;


    opened=true;


    envelope.classList.add("open");



    setTimeout(()=>{


        // Sacamos la hoja del sobre

        document.body.appendChild(paper);


        paper.classList.add("active");


        writeLetter();


    },1200);



    document.querySelector(".click").style.opacity="0";


});




// =====================
// ESCRIBIR
// =====================


function writeLetter(){


    if(position < message.length){


        letterText.innerHTML +=
        message.charAt(position);


        position++;


        setTimeout(
            writeLetter,
            35
        );


    }else{


    setTimeout(()=>{


        document.body.style.transition="1.5s";

        document.body.style.opacity="0";


        setTimeout(()=>{


            window.location.href="pregunta.html";


        },1500);


    },3000);


}


}




// =====================
// CONTINUAR
// =====================


button.addEventListener(
"click",
()=>{


    document.body.style.opacity="0";


    setTimeout(()=>{


        window.location.href=
        "pregunta.html";


    },1200);


});