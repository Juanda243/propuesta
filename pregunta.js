// =====================================
// ELEMENTOS
// =====================================

const yesBtn = document.getElementById("yes");

const noBtn = document.getElementById("no");

const finalMessage = document.getElementById("finalMessage");

const container = document.querySelector(".container");



// =====================================
// ESTRELLAS
// =====================================

const canvas = document.getElementById("stars");

const ctx = canvas.getContext("2d");


function resize(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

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

        size:Math.random()*2,

        opacity:Math.random(),

        speed:Math.random()*0.02

    });

}



function animateStars(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(star=>{


        star.opacity += star.speed;


        if(star.opacity>=1 || star.opacity<=0.2){

            star.speed *= -1;

        }



        ctx.beginPath();


        ctx.arc(

            star.x,

            star.y,

            star.size,

            0,

            Math.PI*2

        );



        ctx.fillStyle =
        `rgba(255,255,255,${star.opacity})`;


        ctx.fill();


    });



    requestAnimationFrame(
        animateStars
    );


}


animateStars();





// =====================================
// BOTÓN NO ESCAPANDO 😈
// =====================================


function moveNoButton(){


    const width =
    window.innerWidth - noBtn.offsetWidth;


    const height =
    window.innerHeight - noBtn.offsetHeight;



    const x =
    Math.random()*width;


    const y =
    Math.random()*height;



    noBtn.style.position="fixed";


    noBtn.style.left=x+"px";

    noBtn.style.top=y+"px";


}



noBtn.addEventListener(
"mouseover",
()=>{


    moveNoButton();


});



noBtn.addEventListener(
"click",
()=>{


    moveNoButton();


});



// En celular

noBtn.addEventListener(
"touchstart",
()=>{


    moveNoButton();


});






// =====================================
// BOTÓN SÍ ❤️
// =====================================


yesBtn.addEventListener(
"click",
()=>{


    // Ocultar pregunta

    document.querySelector(".heart").style.display="none";

    document.querySelector("h1").style.display="none";

    document.querySelector(".question").style.display="none";

    document.querySelector(".buttons").style.display="none";



    finalMessage.style.display="block";



    createHearts();



    gsap.fromTo(

        finalMessage,

        {

            scale:.5,

            opacity:0

        },

        {

            scale:1,

            opacity:1,

            duration:1.5,

            ease:"back.out"

        }

    );


});




// =====================================
// CORAZONES FLOTANTES
// =====================================


function createHearts(){


    setInterval(()=>{


        const heart =
        document.createElement("div");


        heart.className=
        "floating-heart";


        heart.innerHTML="❤️";



        heart.style.left =
        Math.random()*100+"vw";



        heart.style.fontSize =
        (20+Math.random()*40)+"px";



        document.body.appendChild(
            heart
        );



        setTimeout(()=>{


            heart.remove();


        },5000);



    },200);



}