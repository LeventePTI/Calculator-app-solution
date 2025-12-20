const zero = document.querySelector('.zero');
const equal = document.querySelector('.equal');
const reset = document.querySelector('.reset');
const dot = document.querySelector('.dot');
const del = document.querySelector('.del');
const display = document.querySelector('.display');
const numbers = document.querySelectorAll('.numbers');
const operators = document.querySelectorAll('.operators');

// Theme buttons
const theme1 = document.querySelector('.theme1');
const theme2 = document.querySelector('.theme2');
const theme3 = document.querySelector('.theme3');

let dotVal = 1;

theme1.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme2');
    theme1.disabled = true;
    theme2.disabled = false;
});
theme2.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme3');
    theme2.disabled = true;
    theme3.disabled = false;
});
theme3.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 'theme1');
    theme3.disabled = true;
    theme1.disabled = false;
});
reset.addEventListener('click', () => {
  display.textContent = '0';
  dotVal = 1;
});
numbers.forEach((button) => {
    button.addEventListener('click', () => {
        if (display.textContent === 'Error' || display.textContent.length === 0) {
            display.textContent = button.textContent;
        }
        else if (display.textContent.slice(-2) === ' 0') {
            display.textContent = display.textContent.slice(0, -1) + button.textContent;
        }
        else if (display.textContent === '0') {
            display.textContent = button.textContent;
        }
        else {
            display.textContent += button.textContent;
        }
    });
});
operators.forEach((button) => {
    button.addEventListener('click', () => {
        if (display.textContent === 'Error' || display.textContent.slice(-1) === '.') return;
        else if (display.textContent.slice(-3) === ' + ' || display.textContent.slice(-3) === ' - ' || display.textContent.slice(-3) === ' x ' || display.textContent.slice(-3) === ' / ') {
            display.textContent = display.textContent.slice(0, -3);
            display.textContent += ` ${button.textContent} `;
            return;
        }
        else {
            display.textContent += ` ${button.textContent} `;
            dotVal += 1;
        }
    });
});
zero.addEventListener('click', () => {
    if (display.textContent === 'Error' || display.textContent === '0') return;
    else if (display.textContent.slice(-2) === ' 0') {
        return;
    }
    else {
        display.textContent += '0';
    }
});
equal.addEventListener('click', () => {
    if (display.textContent === 'Error') return;
    else if (display.textContent.slice(-1) === ' ' || display.textContent.slice(-1) === '.' || display.textContent.slice(-3) === '/ 0' || display.textContent.includes('/ 0 ')) {
        display.textContent = 'Error';
        return;
    }
    else {
        display.textContent = eval(parseDisplayText(display.textContent)).toString().slice(0, 12);
    }
});
dot.addEventListener('click', () => {
    if (display.textContent.slice(-1) === ' ') {
        display.textContent += '0.';
        dotVal -= 1;
        return;
    }
    else if (display.textContent === 'Error') {
        display.textContent = '0.';
        dotVal -= 1;
        return;
    }
    else if (display.textContent.slice(-1) === '.' || dotVal === 0) {
        return;
    }
    else {
         display.textContent += '.';
         dotVal -= 1;
    }
});
del.addEventListener('click', () => {
    if (display.textContent === 'Error' || display.textContent === '0') return;
    else if (display.textContent.slice(-1) === ' ') {
        display.textContent = display.textContent.slice(0, -3);
        dotVal -= 1;
        return;
    }
    else if (display.textContent.slice(-1) === '.') {
        display.textContent = display.textContent.slice(0, -1);
        dotVal += 1;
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

const regex = /[1-9]/;

function parseDisplayText(displayText) {
    displayText = displayText.replaceAll(' x ', ' * ').replaceAll(" ", "").split('');
    for (let i = 0; i < displayText.length; i++) {
        if (displayText[i] === regex) {
            displayText[i] = Number(displayText[i]);
        }
    }
    displayText = displayText.join('');
    return displayText;
}
