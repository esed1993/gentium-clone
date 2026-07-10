// .........................................
// /...........scroll...........................

let header = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 150) {
        header.classList.add("show");
    } else {
        header.classList.remove("show");
    }
});

// ..............menu..................................
let menu = document.querySelector(".menu");
let nav = document.querySelector("header nav");

menu.onclick = function () {
    nav.classList.toggle("active");
};
// ......................................................
// .................slider....................................

let slides = document.querySelector(".slides");
let dots = document.querySelectorAll(".slider-dots span");
let slide = document.querySelector(".slide");

function getSlideWidth() {
    return slide.clientWidth + 10; // 10 = gap
}

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        let slideWidth = getSlideWidth();

        slides.style.transform = `translateX(-${i * slideWidth}px)`;

        for (let j = 0; j < dots.length; j++) {
            dots[j].classList.remove("active");
        }

        dots[i].classList.add("active");
    });
}
// ........................................................
// .....................slider.................................



let newslides=document.querySelector(".newSlides")
let newslide=document.querySelector(".newSlide")
let newdots=document.querySelectorAll(".newDots span")

let newslidewidth=newslide.clientWidth+10
for(let i=0;i<newdots.length;i++){
    newdots[i].onclick=function(){
       newslides.style.transform=`translateX(-${i*newslidewidth}px)`
       for(let j=0;j<newdots.length;j++){
        newdots[j].classList.remove("active")
       }
       newdots[i].classList.add("active")
    }

}
// ...........................................................







































