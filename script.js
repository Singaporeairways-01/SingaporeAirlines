/*====================================
    Singapore Assist
    script.js
=====================================*/


/*==============================
    Mobile Menu
==============================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if(menuBtn){

menuBtn.onclick = () =>{

nav.classList.toggle("show-menu");

}

}


/*==============================
    Sticky Header Shadow
==============================*/

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}
else{

header.style.boxShadow="0 2px 10px rgba(0,0,0,.05)";

}

});



/*==============================
    Smooth Scroll
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/*==============================
    Call Popup
==============================*/

const popup = document.getElementById("callPopup");
const closePopup = document.getElementById("closePopup");
const laterBtn = document.getElementById("laterBtn");

if (popup) {
    setTimeout(() => {
        popup.style.display = "flex";
    }, 500);
}

function closeCallPopup() {
    popup.style.display = "none";
}

if (closePopup) {
    closePopup.addEventListener("click", closeCallPopup);
}

if (laterBtn) {
    laterBtn.addEventListener("click", closeCallPopup);
}


/*==============================
    FAQ Accordion
==============================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

const p=item.querySelector("p");

if(p){

p.style.display="none";

}

item.addEventListener("click",()=>{

const text=item.querySelector("p");

const isOpen=text.style.display==="block";

faqItems.forEach(f=>{

const para=f.querySelector("p");

if(para){

para.style.display="none";

}

});

text.style.display=isOpen?"none":"block";

});

});



/*==============================
    Scroll To Top
==============================*/

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="scroll-top";

document.body.appendChild(topBtn);


window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});


topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



/*==============================
    Active Navigation
==============================*/

const navLinks=document.querySelectorAll("nav a");

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.forEach(l=>l.classList.remove("active"));

link.classList.add("active");

});

});



/*==============================
    Reveal Animation
==============================*/

const revealElements=document.querySelectorAll(

".destination-card,.feature-card,.why-card,.testimonial-card"

);


function reveal(){

const trigger=window.innerHeight-100;

revealElements.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<trigger){

el.classList.add("show");

}

});

}


window.addEventListener("scroll",reveal);

reveal();



/*==============================
    Counter Animation
==============================*/

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const update=()=>{

const target=+counter.dataset.target;

const current=+counter.innerText;

const increment=target/100;

if(current<target){

counter.innerText=Math.ceil(current+increment);

setTimeout(update,20);

}
else{

counter.innerText=target;

}

}

update();

});








