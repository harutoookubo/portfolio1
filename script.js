

const header = document.querySelector('.mv-title');
const header2 = document.querySelector('.mv-subtitle');
console.log(header);
const keyframes = {
    opacity: [0,1],
    translate: ['0 -50px',0],
};

const options = {
    duration: 2000,
    easing: 'ease',
};

header.animate(keyframes,options);
header2.animate(keyframes,options);