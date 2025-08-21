const display = document.getElementById('display');

// Append character to display
function appendValue(value) {
  display.value += value;
  evaluateLive();
}

// Clear display
function clearDisplay() {
  display.value = '';
}

// Backspace
function backspace() {
  display.value = display.value.slice(0, -1);
  evaluateLive();
}

// Calculate final result
function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}

// Show live result without affecting main value
function evaluateLive() {
  try {
    const result = eval(display.value);
    // You could display live results somewhere else
  } catch {
    // Ignore incomplete expressions
  }
}

// Bonus: Keyboard support
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    calculateResult();
  } else if (e.key === 'Backspace') {
    backspace();
  } else if (e.key === 'Escape') {
    clearDisplay();
  }
});
