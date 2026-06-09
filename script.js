const display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
    display.textContent = value;
}

function refreshDisplay() {
    if (operator !== null && previousInput !== '') {
        const nextValue = currentInput === '' ? '' : ` ${currentInput}`;
        updateDisplay(`${previousInput} ${operator}${nextValue}`);
        return;
    }

    updateDisplay(currentInput || '0');
}

function clear() {
    currentInput = '';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    refreshDisplay();
}

function backspace() {
    if (currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        refreshDisplay();
    }
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    currentInput += number;
    refreshDisplay();
}

function setOperator(op) {
    if (currentInput === '') return;

    if (previousInput !== '') {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    currentInput = '';
    shouldResetDisplay = false;
    refreshDisplay();
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === null) return;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = 'Error';
                previousInput = '';
                operator = null;
                shouldResetDisplay = false;
                updateDisplay('Error');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    previousInput = '';
    operator = null;
    shouldResetDisplay = true;
    refreshDisplay();
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number') || button.classList.contains('decimal')) {
            appendNumber(value);
        } else if (button.classList.contains('operator')) {
            setOperator(value);
        } else if (button.classList.contains('equals')) {
            calculate();
        } else if (button.classList.contains('clear')) {
            clear();
        } else if (button.classList.contains('backspace')) {
            backspace();
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        setOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clear();
    } else if (key === 'Backspace') {
        backspace();
    }
});
refreshDisplay();
