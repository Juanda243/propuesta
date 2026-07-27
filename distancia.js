// ======================================
// CONFIGURACIÓN GSAP
// ======================================

gsap.registerPlugin(MotionPathPlugin);


// ======================================
// ELEMENTOS
// ======================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

const phrase = document.getElementById("phrase");

const heart = document.getElementById("travelHeart");

const button = document.getElementById("continue");

const path = document.getElementById("lovePath");


// ======================================
// CANVAS ESTRELLAS
// ======================================

function resize(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize",resize);



const stars=[];


for(let i=0;i<350;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        size:Math.random()*2,

        opacity:Math.random(),

        speed:Math.random()*0.02

    });

}



function drawStars(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(star=>{


        star.opacity += star.speed;


        if(star.opacity>=1 || star.opacity<=0.1){

            star.speed*=-1;

        }


        ctx.beginPath();


        ctx.arc(

            star.x,

            star.y,

            star.size,

            0,

            Math.PI*2

        );


        ctx.fillStyle=
        `rgba(255,255,255,${star.opacity})`;


        ctx.fill();


    });



    requestAnimationFrame(drawStars);


}


drawStars();



// ======================================
// FRASES
// ======================================


const messages=[

"Hay kilómetros entre nosotros...",

"Pero nunca han sido suficientes para alejarme de ti.",

"Porque aunque estés en Bogotá...",

"Y yo en Villavicencio...",

"Seguimos mirando el mismo cielo.",

"Y mi corazón siempre encuentra el camino hacia ti ❤️"

];



let current=0;



function showMessage(){


    if(current >= messages.length){

        travelHeart();

        return;

    }


    gsap.to(
        phrase,
        {
            opacity:0,
            y:20,
            duration:.6,

            onComplete:()=>{


                phrase.innerHTML=
                messages[current];


                current++;


                gsap.to(
                    phrase,
                    {
                        opacity:1,
                        y:0,
                        duration:1
                    }
                );


                setTimeout(showMessage,2800);


            }

        }
    );


}



// ======================================
// PARTICULAS
// ======================================


function particle(){


    const p=document.createElement("div");


    p.style.position="absolute";

    p.style.width="6px";

    p.style.height="6px";

    p.style.borderRadius="50%";

    p.style.background="#ffd86a";

    p.style.left=
    heart.offsetLeft+"px";

    p.style.top=
    heart.offsetTop+"px";


    p.style.boxShadow=
    "0 0 15px #ffd86a";


    document.body.appendChild(p);



    gsap.to(
        p,
        {

            x:Math.random()*100-50,

            y:Math.random()*100-50,

            opacity:0,

            duration:1,

            onComplete(){

                p.remove();

            }

        }
    );


}



// ======================================
// VIAJE DEL CORAZÓN
// ======================================


function travelHeart(){


    heart.style.display="block";


    const tl=gsap.timeline();



    tl.to(
        heart,
        {

            duration:5,

            ease:"power1.inOut",


            motionPath:{

                path:path,

                align:path,

                autoRotate:false,

                alignOrigin:[0.5,0.5]

            }

        }
    )



    .to(
        heart,
        {

            scale:1.5,

            duration:.5

        }
    )



    .call(finalEffect);



    const particlesInterval=setInterval(()=>{

        particle();

    },80);



    setTimeout(()=>{

        clearInterval(particlesInterval);

    },5000);



}



// ======================================
// FINAL
// ======================================


function finalEffect(){


    document.body.classList.add("flash");


    gsap.to(
        heart,
        {

            scale:2,

            opacity:0,

            duration:1

        }
    );



    phrase.innerHTML=
    "Porque la distancia solo es un camino que mi corazón quiere recorrer por ti ❤️";



    gsap.to(
        phrase,
        {

            opacity:1,

            duration:1

        }
    );



    gsap.to(
        button,
        {

            opacity:1,

            y:0,

            duration:1.5,

            delay:2

        }
    );


}



// ======================================
// BOTÓN
// ======================================


button.addEventListener(
"click",
()=>{


    gsap.to(
        "body",
        {

            opacity:0,

            duration:1,


            onComplete(){

                window.location.href="carta.html";

            }

        }
    );


});



// ======================================
// INICIO
// ======================================


window.onload=()=>{


    gsap.set(
        button,
        {
            opacity:0,
            y:30
        }
    );


    showMessage();


};  