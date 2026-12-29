
const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;

        if (!expression || !/^[0-9+\-*/().\sA-Za-z]*$/.test(expression)) {
            throw new Error("Invalid input");
        }

        if (/Math\.(?!sin|cos|tan|sqrt|log10|PI)/.test(expression)) {
            throw new Error("Invalid function");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = Number(result.toFixed(8));
    } catch (error) {
        display.value = "Error";
    }
}
