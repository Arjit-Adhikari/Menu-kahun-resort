/*======================================
    HERO SLIDER
======================================*/

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

const slideInterval = 5000;

/*======================================
    SHOW SLIDE
======================================*/

function showSlide(index) {

    slides.forEach((slide) => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

/*======================================
    NEXT SLIDE
======================================*/

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

/*======================================
    AUTO PLAY
======================================*/

if (slides.length > 1) {

    setInterval(nextSlide, slideInterval);

}