
// Get the display element
const display = document.getElementById("display");

// Get all calculator buttons
const buttons = document.querySelectorAll(".buttons button");

// Variables
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let shouldReset = false;

// Function to perform calculation
function calculate(a, b, op) {

    switch (op) {

        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b === 0) {
                return "Error";
            }
            return a / b;

        default:
            return b;
    }
}

// Function to handle number input
function enterNumber(number) {

    if (display.value === "Error" || shouldReset) {
        display.value = number;
        shouldReset = false;
        return;
    }

    if (waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
    } else {
        display.value =
            display.value === "0"
                ? number
                : display.value + number;
    }
}

// Function to handle decimal
function enterDecimal() {

    if (display.value === "Error" || shouldReset) {
        display.value = "0.";
        shouldReset = false;
        waitingForSecondNumber = false;
        return;
    }

    if (waitingForSecondNumber) {
        display.value = "0.";
        waitingForSecondNumber = false;
        return;
    }

    if (!display.value.includes(".")) {
        display.value += ".";
    }
}

// Function to select operator
function selectOperator(nextOperator) {

    if (display.value === "Error") return;

    const inputValue = parseFloat(display.value);

    if (operator && !waitingForSecondNumber) {

        const result = calculate(
            firstNumber,
            inputValue,
            operator
        );

        if (result === "Error") {
            display.value = "Error";
            firstNumber = null;
            operator = null;
            shouldReset = true;
            return;
        }

        display.value = String(result);
        firstNumber = result;

    } else {
        firstNumber = inputValue;
    }

    operator = nextOperator;
    waitingForSecondNumber = true;
}

// Function to calculate final result
function showResult() {

    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = parseFloat(display.value);

    const result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    display.value = result === "Error"
        ? "Error"
        : String(Number(result.toFixed(8)));

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    shouldReset = true;
}

// Function to clear calculator
function clearCalculator() {

    display.value = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    shouldReset = false;
}

// Function to delete last digit
function deleteDigit() {

    if (display.value === "Error" || shouldReset) {
        clearCalculator();
        return;
    }

    if (waitingForSecondNumber) return;

    display.value = display.value.length > 1
        ? display.value.slice(0, -1)
        : "0";
}

// Function to change sign
function changeSign() {

    if (display.value === "Error") return;

    if (shouldReset) shouldReset = false;

    if (display.value !== "0") {
        display.value = String(-Number(display.value));
    }
}

// Add event listeners to buttons
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {

            if (!isNaN(Number(value)) && value !== "") {
                enterNumber(value);
            } else if (value === ".") {
                enterDecimal();
            } else {
                selectOperator(value);
            }

        } else {

            switch (action) {

                case "clear":
                    clearCalculator();
                    break;

                case "delete":
                    deleteDigit();
                    break;

                case "calculate":
                    showResult();
                    break;

                case "sign":
                    changeSign();
                    break;
            }
        }

    });

});