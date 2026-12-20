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

const swapContainers = document.querySelectorAll('.expert-imageblock');

swapContainers.forEach(container => {
    const stack = container.querySelector('.expert-image-stack');
    const items = stack.querySelectorAll('.item-image');

    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (item !== stack.firstElementChild) return;
            if (container.classList.contains('is-shuffling')) return;

            container.classList.add('is-shuffling');
        });
    });

    stack.addEventListener('animationend', (event) => {
        if (event.animationName !== 'shuffleFirst') return;

        stack.appendChild(stack.firstElementChild);
        container.classList.remove('is-shuffling');
    });
});