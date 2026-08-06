// =========================
// EARLY v1.0
// =========================

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// Hero Card Floating
const giftCard=document.querySelector(".gift-card");

if(giftCard){

setInterval(()=>{

giftCard.animate([

{

transform:"translateY(0px)"

},

{

transform:"translateY(-12px)"

},

{

transform:"translateY(0px)"

}

],{

duration:3000,

iterations:1

});

},3000);

}

// Button Hover Effect
document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0px) scale(1)";

});

});

// Reveal Animation
const revealItems=document.querySelectorAll(

".service-card,.gift-card,.hero-left"

);

const reveal=()=>{

revealItems.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-80){

item.style.opacity="1";

item.style.transform="translateY(0)";

}

});

};

revealItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".8s ease";

});

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);

// Header Blur on Scroll
const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>30){

header.style.background="rgba(5,8,22,.85)";

header.style.backdropFilter="blur(20px)";

}else{

header.style.background="rgba(5,8,22,.55)";

}

});

// Page Fade
window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition=".8s";

document.body.style.opacity="1";

},100);

});
