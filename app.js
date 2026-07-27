// =============================
// REGISTRO GSAP
// =============================

gsap.registerPlugin(MotionPathPlugin);

// =============================
// ELEMENTOS
// =============================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

const hello = document.getElementById("hello");
const text = document.getElementById("text");
const startBtn = document.getElementById("start");

const intro = document.getElementById("intro");

const scene = document.getElementById("scene");

const continueBtn = document.getElementById("continue");

const music = document.getElementById("music");

const particles = document.getElementById("particles");

// =============================
// CANVAS
// =============================

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

// =============================
// ESTRELLAS
// =============================

const stars=[];

for(let i=0;i<350;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        a:Math.random(),

        s:(Math.random()*0.02)+0.003

    });

}

function animateStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    stars.forEach(star=>{

        star.a+=star.s;

        if(star.a>=1 || star.a<=0.2){

            star.s*=-1;

        }

        ctx.beginPath();

        ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

        ctx.fillStyle=`rgba(255,255,255,${star.a})`;

        ctx.fill();

    });

    requestAnimationFrame(animateStars);

}

animateStars();

// =============================
// TEXTO
// =============================

const message=

`Antes de comenzar...

Quiero pedirte unos minutos.

Todo lo que vas a ver fue hecho con muchísimo cariño.

Espero lograr sacarte una sonrisa... ❤️`;

let index=0;

function typeWriter(){

    if(index<message.length){

        text.innerHTML+=message.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }else{

        gsap.to(startBtn,{

            opacity:1,

            duration:1

        });

    }

}

// =============================
// INTRO
// =============================

window.onload=()=>{

    gsap.to(hello,{

        opacity:1,

        duration:2,

        y:-15

    });

    setTimeout(typeWriter,1000);

};

// =============================
// PARTÍCULAS
// =============================

function createParticle(){

    const p=document.createElement("div");

    p.style.position="absolute";

    p.style.width="5px";

    p.style.height="5px";

    p.style.borderRadius="50%";

    p.style.background="rgba(255,255,255,.8)";

    p.style.left=Math.random()*window.innerWidth+"px";

    p.style.top=(window.innerHeight+20)+"px";

    particles.appendChild(p);

    gsap.to(p,{

        y:-window.innerHeight-200,

        x:(Math.random()*200)-100,

        opacity:0,

        duration:8+Math.random()*6,

        ease:"none",

        onComplete(){

            p.remove();

        }

    });

}

setInterval(createParticle,350);

// =============================
// COMENZAR
// =============================

startBtn.addEventListener("click",()=>{

    music.volume=0.4;

    music.play().catch(()=>{});

    gsap.to(intro,{

        opacity:0,

        duration:2,

        onComplete(){

            intro.style.display="none";

        }

    });

    gsap.to(scene,{

        opacity:1,

        duration:2

    });

    scene.style.pointerEvents="all";

});

// =============================
// CONTINUAR
// =============================

continueBtn.addEventListener("click",()=>{

    gsap.to("body",{

        opacity:0,

        duration:1.5,

        onComplete(){

            location.href="distancia.html";

        }

    });

});