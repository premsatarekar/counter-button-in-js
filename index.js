const btn1 = document.querySelector('.increaseBtn');
const btn2 = document.querySelector('.decreaseBtn');
const btn3 = document.querySelector('.resetBtn');
const countScreen = document.querySelector('.screen');

let count = 0;

btn1.addEventListener('click', () => {
    count++
    let showScreen = countScreen.innerHTML = "count : " + count;
    console.log(showScreen);
})

btn2.addEventListener('click', () => {
    count--
    let showScreen = countScreen.innerHTML = "count : " + count;
    console.log(showScreen);
})

btn3.addEventListener('click', () => {
    count = 0
    let showScreen = countScreen.innerHTML = "count : " + count;
    console.log(showScreen);
})

