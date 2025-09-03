
  const display = document.getElementById('display');
  const expressionDisplay = document.getElementById('expression');

  let currentInput = '';
  let previousInput = '';
  let operation = null;

  function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    currentInput += number;
    updateDisplay();
  }

  function setOperation(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
      calculate();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateExpression();
  }

  function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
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
          alert("Error: Division by zero");
          clearAll();
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }
    currentInput = result.toString();
    previousInput = '';
    operation = null;
    updateDisplay();
    updateExpression();
  }

  function clearAll() {
    currentInput = '';
    previousInput = '';
    operation = null;
    updateDisplay();
    updateExpression();
  }

  function updateDisplay() {
    display.value = currentInput;
  }

  function updateExpression() {
    if (operation && previousInput !== '') {
      expressionDisplay.innerText = previousInput + ' ' + operation;
    } else {
      expressionDisplay.innerText = '';
    }
  }
