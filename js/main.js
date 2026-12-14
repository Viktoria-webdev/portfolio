const slidesArr = document.querySelectorAll('.slider-item');
const sliderContainer = document.querySelector(".slider-container");

let count = 0;

document.querySelector(".slider-prev").addEventListener('click', function() {
    count--;

    if (count < 0) {
        count = slidesArr.length - 1;
    }

    rollSlider();
});

document.querySelector(".slider-next").addEventListener('click', function() {
    count++;

    if (count >= slidesArr.length) {
        count = 0;
    }

    rollSlider();
});

function rollSlider() {
    sliderContainer.style.transform = `translateX(-${count * 100}%)`;
}


//  <div class="slider-section">
//                     <div class="slider">
//                         <div class="slider-container">
//                             <div class="slider-item flex"></div>