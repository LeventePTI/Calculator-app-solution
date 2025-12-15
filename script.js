one = document.querySelector('.one');
two = document.querySelector('.two');
three = document.querySelector('.three');
four = document.querySelector('.four');
five = document.querySelector('.five');
six = document.querySelector('.six');
seven = document.querySelector('.seven');
eight = document.querySelector('.eight');
nine = document.querySelector('.nine');
zero = document.querySelector('.zero');
plus = document.querySelector('.plus');
minus = document.querySelector('.minus');
multiply = document.querySelector('.multiply');
divide = document.querySelector('.divide');
equal = document.querySelector('.equal');
reset = document.querySelector('.reset');
dot = document.querySelector('.dot');
del = document.querySelector('.del');
display = document.querySelector('.display');

// Theme buttons
theme1 = document.querySelector('.theme1');
theme2 = document.querySelector('.theme2');
theme3 = document.querySelector('.theme3');
r = document.querySelector(':root');

// main-bg
main = document.querySelector('main');
app = document.querySelector('.theFullAPP');
// screen-bg
middle = document.querySelector('.middlePart');
// toggle-bg
bottom = document.querySelector('.bottomPart');
slider = document.querySelector('.slider');
// key-bg
button = document.querySelectorAll('button');
buttonRed = document.querySelectorAll('.red');
buttonGray = document.querySelectorAll('.gray');
// text-primary
all = document.querySelectorAll('*');


theme1.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme2');
    theme1.style.opacity = '0';
    theme2.style.opacity = '1';
});
theme2.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme3');
    theme2.style.opacity = '0';
    theme3.style.opacity = '1';
});
theme3.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme1');
    theme3.style.opacity = '0';
    theme1.style.opacity = '1';
});

reset.addEventListener('click', () => {
  display.textContent = '0';
});
one.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '1';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '1';
    }
    else if (display.textContent === '0') {
        display.textContent = '1';
    }
    else {
        display.textContent += '1';
    }
});

two.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '2';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '2';
    }
    else if (display.textContent === '0') {
        display.textContent = '2';
    }
    else {
        display.textContent += '2';
    }
});
three.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '3';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '3';
    }
    else if (display.textContent === '0') {
        display.textContent = '3';
    }
    else {
        display.textContent += '3';
    }
});
four.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '4';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '4';
    }
    else if (display.textContent === '0') {
        display.textContent = '4';
    }
    else {
        display.textContent += '4';
    }
});
five.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '5';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '5';
    }
    else if (display.textContent === '0') {
        display.textContent = '5';
    }
    else {
        display.textContent += '5';
    }
});
six.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '6';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '6';
    }
    else if (display.textContent === '0') {
        display.textContent = '6';
    }
    else {
        display.textContent += '6';
    }
});
seven.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '7';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '7';
    }
    else if (display.textContent === '0') {
        display.textContent = '7';
    }
    else {
        display.textContent += '7';
    }
});
eight.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '8';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '8';
    }
    else if (display.textContent === '0') {
        display.textContent = '8';
    }
    else {
        display.textContent += '8';
    }
});
nine.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') {
        display.textContent = '9';
    }
    else if (display.textContent.slice(-2) === ' 0') {
        display.textContent = display.textContent.slice(0, -1) + '9';
    }
    else if (display.textContent === '0') {
        display.textContent = '9';
    }
    else {
        display.textContent += '9';
    }
});
zero.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error' || display.textContent === '0') return;
    else if (display.textContent.slice(-2) === ' 0') {
        return;
    }
    else {
        display.textContent += '0';
    }
});
plus.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent += ' + ';
    }
});
minus.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent += ' - ';
    }
});
multiply.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent += ' * ';
    }
});
divide.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent += ' / ';
    }
});
equal.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = 'Error';
        return;
    }
    else if (display.textContent.slice(-3) === '/ 0' || display.textContent.includes('/ 0 ')) {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent = eval(display.textContent).toString().slice(0, 12);
    }
});
dot.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent.slice(-1) === ' ' || display.textContent === 'Error') {
        display.textContent += '0.';
        return;
    }
    else if (display.textContent.slice(-1) === '.') {
        return;
    }
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent += '0.';
        return;
    }
    else {
         display.textContent += '.';
    }
});
del.addEventListener('click', () => {
    if (display.textContent.length === 0 || display.textContent === 'Error' || display.textContent === '0') return;
    else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' * ' || display.textContent.slice(-3) === ' / ') {
        display.textContent = display.textContent.slice(0, -3);
        return;
    }
    else if (display.textContent.length === 1) {
        display.textContent = '0';
        return;
    }
    else {
        display.textContent = display.textContent.slice(0, -1);
        return;
    }
});