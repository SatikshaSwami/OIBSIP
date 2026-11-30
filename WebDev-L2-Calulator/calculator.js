// =====================================================
// calculator.js - calculator logic (no eval() used)
// =====================================================

// ----- Get the elements from the page -----
var displayElement = document.getElementById("display");
var expressionElement = document.getElementById("expression");

// ----- Variables that remember the state of the calculator -----
var currentInput = "0";      // the number being typed (as text)
var previousValue = null;    // the first number, saved when an operator is pressed
var operator = null;         // "+", "-", "*" or "/"
var expression = "";         // small text shown above the display
var justEvaluated = false;   // true right after "=" is pressed
var errorState = false;      // true when an error message is shown

// Symbols to show on screen
var symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };


// =====================================================
// Helper functions
// =====================================================

// Update the screen with the latest values
function updateDisplay() {
  var text;

  if (errorState) {
    text = "Cannot divide by 0";
  } else if (currentInput !== "") {
    text = currentInput;
  } else {
    text = String(previousValue);   
  }

  displayElement.textContent = text;
  expressionElement.textContent = expression;

  displayElement.classList.toggle("small", text.length > 10 && !errorState);
  displayElement.classList.toggle("error", errorState);
}

function resetAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  expression = "";
  justEvaluated = false;
  errorState = false;
}

function showError() {
  resetAll();
  errorState = true;
}

function calculate(a, b, op) {
  var result;

  switch (op) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        return null;                
      }
      result = a / b;
      break;
    default:
      return null;
  }

  
  return parseFloat(result.toPrecision(15));
}


// =====================================================
// Button actions
// =====================================================

function handleNumber(digit) {
  if (errorState || justEvaluated) {
    resetAll();                      
  }

  if (currentInput === "0") {
    currentInput = digit;            
  } else if (currentInput.length < 12) {
    currentInput = currentInput + digit;
  }

  updateDisplay();
}

function handleDecimal() {
  if (errorState || justEvaluated) {
    resetAll();
  }

  if (currentInput === "") {
    currentInput = "0.";            
  } else if (currentInput.indexOf(".") === -1) {
    currentInput = currentInput + ".";   
  }

  updateDisplay();
}

function handleOperator(op) {
  if (errorState) {
    resetAll();
  }

 
  if (currentInput === "") {
    operator = op;
    expression = String(previousValue) + " " + symbols[op];
    updateDisplay();
    return;
  }

  var currentValue = parseFloat(currentInput);

  if (previousValue !== null && operator !== null) {
    
    var result = calculate(previousValue, currentValue, operator);

    if (result === null) {
      showError();
      updateDisplay();
      return;
    }

    previousValue = result;
  } else {
    previousValue = currentValue;
  }

  operator = op;
  currentInput = "";                 
  justEvaluated = false;
  expression = String(previousValue) + " " + symbols[op];
  updateDisplay();
}

function handleEquals() {
  if (errorState || operator === null || currentInput === "") {
    return;                          
  }

  var currentValue = parseFloat(currentInput);
  var result = calculate(previousValue, currentValue, operator);

  if (result === null) {
    showError();
    updateDisplay();
    return;
  }

  expression = String(previousValue) + " " + symbols[operator] + " " + currentInput + " =";
  currentInput = String(result);
  previousValue = null;
  operator = null;
  justEvaluated = true;
  updateDisplay();
}

function handleClear() {
  resetAll();
  updateDisplay();
}

function handleBackspace() {
  if (errorState) {
    resetAll();
    updateDisplay();
    return;
  }

  
  if (currentInput === "") {
    currentInput = String(previousValue);
    previousValue = null;
    operator = null;
    expression = "";
    updateDisplay();
    return;
  }

  currentInput = currentInput.slice(0, -1);

  if (currentInput === "" || currentInput === "-") {
    currentInput = "0";
  }

  justEvaluated = false;
  updateDisplay();
}


function handleNegate() {
  if (errorState || currentInput === "" || currentInput === "0") {
    return;
  }

  if (currentInput.charAt(0) === "-") {
    currentInput = currentInput.slice(1);
  } else {
    currentInput = "-" + currentInput;
  }

  updateDisplay();
}


var numberButtons = document.querySelectorAll("[data-number]");

numberButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleNumber(button.getAttribute("data-number"));
  });
});

var operatorButtons = document.querySelectorAll("[data-operator]");

operatorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleOperator(button.getAttribute("data-operator"));
  });
});


var actionButtons = document.querySelectorAll("[data-action]");

actionButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var action = button.getAttribute("data-action");

    switch (action) {
      case "clear":
        handleClear();
        break;
      case "backspace":
        handleBackspace();
        break;
      case "negate":
        handleNegate();
        break;
      case "decimal":
        handleDecimal();
        break;
      case "equals":
        handleEquals();
        break;
    }
  });
});



document.addEventListener("keydown", function (event) {
  var key = event.key;

  if (key >= "0" && key <= "9") {
    handleNumber(key);
  } else if (key === ".") {
    handleDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault();          
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();          
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape" || key === "c" || key === "C") {
    handleClear();
  }
});

updateDisplay();
