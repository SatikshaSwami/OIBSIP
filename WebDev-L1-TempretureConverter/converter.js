// =====================================================
// converter.js - temperature converter logic
// =====================================================

// ----- Get the elements from the page -----
var form = document.getElementById("converterForm");
var tempInput = document.getElementById("tempInput");
var unitSelect = document.getElementById("unitSelect");
var errorMessage = document.getElementById("errorMessage");
var clearBtn = document.getElementById("clearBtn");

var resultC = document.getElementById("resultC");
var resultF = document.getElementById("resultF");
var resultK = document.getElementById("resultK");

var boxC = document.getElementById("boxC");
var boxF = document.getElementById("boxF");
var boxK = document.getElementById("boxK");




function toCelsius(value, unit) {
  if (unit === "C") {
    return value;
  } else if (unit === "F") {
    return (value - 32) * 5 / 9;
  } else {
    return value - 273.15;     // Kelvin
  }
}

function celsiusToFahrenheit(c) {
  return (c * 9 / 5) + 32;
}

function celsiusToKelvin(c) {
  return c + 273.15;
}


function roundNumber(number) {
  var rounded = Math.round(number * 100) / 100;

  if (rounded === 0) {
    rounded = 0;               
  }

  return rounded;
}




function checkInput() {
  var text = tempInput.value.trim();

  if (text === "") {
    return "Please enter a temperature.";
  }

 
  var number = Number(text);

  if (isNaN(number) || !isFinite(number)) {
    return "Please enter a valid number (digits only).";
  }

  
  var unit = unitSelect.value;
  var celsius = toCelsius(number, unit);

  
  if (celsius < -273.15 - 0.000001) {
    if (unit === "C") {
      return "Not possible! Temperature cannot be below -273.15 °C (absolute zero).";
    } else if (unit === "F") {
      return "Not possible! Temperature cannot be below -459.67 °F (absolute zero).";
    } else {
      return "Not possible! Temperature cannot be below 0 K (absolute zero).";
    }
  }

  return "";                   
}


function showError(message) {
  errorMessage.textContent = message;
  tempInput.classList.add("invalid");
}

function clearError() {
  errorMessage.textContent = "";
  tempInput.classList.remove("invalid");
}


function clearResults() {
  resultC.textContent = "--";
  resultF.textContent = "--";
  resultK.textContent = "--";

  boxC.classList.remove("selected");
  boxF.classList.remove("selected");
  boxK.classList.remove("selected");
}


form.addEventListener("submit", function (event) {
  event.preventDefault();                    

  var error = checkInput();

  if (error !== "") {
    showError(error);
    clearResults();
    return;
  }

  clearError();

  var value = Number(tempInput.value.trim());
  var unit = unitSelect.value;

  var celsius = toCelsius(value, unit);
  var fahrenheit = celsiusToFahrenheit(celsius);
  var kelvin = celsiusToKelvin(celsius);

  
  resultC.textContent = roundNumber(celsius) + " °C";
  resultF.textContent = roundNumber(fahrenheit) + " °F";
  resultK.textContent = roundNumber(kelvin) + " K";

  
  boxC.classList.remove("selected");
  boxF.classList.remove("selected");
  boxK.classList.remove("selected");

  if (unit === "C") {
    boxC.classList.add("selected");
  } else if (unit === "F") {
    boxF.classList.add("selected");
  } else {
    boxK.classList.add("selected");
  }
});



tempInput.addEventListener("input", function () {
  if (tempInput.value.trim() === "") {
    clearError();                            
    return;
  }

  var error = checkInput();

  if (error !== "") {
    showError(error);
  } else {
    clearError();
  }
});


unitSelect.addEventListener("change", function () {
  if (tempInput.value.trim() === "") {
    return;
  }

  var error = checkInput();

  if (error !== "") {
    showError(error);
  } else {
    clearError();
  }
});


// ----- Clear button -----
clearBtn.addEventListener("click", function () {
  tempInput.value = "";
  unitSelect.value = "C";
  clearError();
  clearResults();
  tempInput.focus();
});
