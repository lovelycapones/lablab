let display = document.getElementById("display");

function Value(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        if (display.value.includes("/0")) {
            display.value = "Error";
            return;
        }

        let result = Function('"use strict";return (' + display.value + ')')();
        display.value = result;
    } catch {
        display.value = "Error";
    }
} 


