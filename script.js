const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button[data-value]');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');

let expression = '';

function updateDisplay() {
  display.textContent = expression || '0';
}

function appendValue(value) {
  if (expression === '0' && value !== '.') {
    expression = value;
  } else {
    expression += value;
  }
  updateDisplay();
}

function calculate() {
  try {
    const safeExpression = expression.replace(/[^0-9.+\-*/]/g, '');
    const result = Function(`"use strict"; return (${safeExpression})`)();
    expression = String(result);
  } catch {
    expression = 'Error';
  }
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => appendValue(button.dataset.value));
});

clearButton.addEventListener('click', () => {
  expression = '';
  updateDisplay();
});

equalsButton.addEventListener('click', calculate);

updateDisplay();
