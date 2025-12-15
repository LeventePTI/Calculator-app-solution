const one = document.querySelector('.one');
const two = document.querySelector('.two');
const three = document.querySelector('.three');
const four = document.querySelector('.four');
const five = document.querySelector('.five');
const six = document.querySelector('.six');
const seven = document.querySelector('.seven');
const eight = document.querySelector('.eight');
const nine = document.querySelector('.nine');
const zero = document.querySelector('.zero');
const plus = document.querySelector('.plus');
const minus = document.querySelector('.minus');
const multiply = document.querySelector('.multiply');
const divide = document.querySelector('.divide');
const equal = document.querySelector('.equal');
const reset = document.querySelector('.reset');
const dot = document.querySelector('.dot');
const del = document.querySelector('.del');
const display = document.querySelector('.display');

// Theme buttons
const theme1 = document.querySelector('.theme1');
const theme2 = document.querySelector('.theme2');
const theme3 = document.querySelector('.theme3');


theme1.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme2');
    theme1.style.opacity = '0';
    theme1.disabled = true;
    theme2.style.opacity = '1';
    theme2.disabled = false;
});
theme2.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme3');
    theme2.style.opacity = '0';
    theme2.disabled = true;
    theme3.style.opacity = '1';
    theme3.disabled = false;
});
theme3.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme1');
    theme3.style.opacity = '0';
    theme3.disabled = true;
    theme1.style.opacity = '1';
    theme1.disabled = false;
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
