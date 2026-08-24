// ================================
// CALCULATOR VARIABLES
// ================================

let currentNumber = "";
let previousNumber = "";
let selectedOperator = null;


// ================================
// DISPLAY ELEMENTS
// ================================

const currentDisplay =
    document.getElementById("current-display");

const previousDisplay =
    document.getElementById("previous-display");


// ================================
// NUMBER BUTTONS
// ================================

const numberButtons =
    document.querySelectorAll("[data-number]");


numberButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const number =
            button.getAttribute("data-number");

        addNumber(number);

    });

});


// ================================
// OPERATOR BUTTONS
// ================================

const operatorButtons =
    document.querySelectorAll("[data-operator]");


operatorButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const operator =
            button.getAttribute("data-operator");

        chooseOperator(operator);

    });

});


// ================================
// ADD NUMBER
// ================================

function addNumber(number) {


    // Prevent multiple decimal points

    if (number === "." && currentNumber.includes(".")) {

        return;

    }


    // If current number is 0

    if (currentNumber === "0" && number !== ".") {

        currentNumber = number;

    }

    else {

        currentNumber += number;

    }


    updateDisplay();

}


// ================================
// CHOOSE OPERATOR
// ================================

function chooseOperator(operator) {


    if (currentNumber === "" && previousNumber === "") {

        return;

    }


    // If an operator already exists,
    // calculate previous operation first

    if (
        selectedOperator !== null &&
        currentNumber !== ""
    ) {

        calculate();

    }


    if (currentNumber !== "") {

        previousNumber = currentNumber;

        currentNumber = "";

    }


    selectedOperator = operator;


    updateDisplay();

}


// ================================
// CALCULATE
// ================================

function calculate() {


    if (
        previousNumber === "" ||
        currentNumber === "" ||
        selectedOperator === null
    ) {

        return;

    }


    const previous =
        parseFloat(previousNumber);

    const current =
        parseFloat(currentNumber);


    let result;


    // =========================
    // IF - ELSE OPERATIONS
    // =========================

    if (selectedOperator === "+") {

        result = previous + current;

    }

    else if (selectedOperator === "-") {

        result = previous - current;

    }

    else if (selectedOperator === "*") {

        result = previous * current;

    }

    else if (selectedOperator === "/") {


        // Division by zero

        if (current === 0) {

            currentDisplay.textContent =
                "Cannot divide by 0";

            previousDisplay.textContent = "";

            currentNumber = "";

            previousNumber = "";

            selectedOperator = null;

            return;

        }


        result = previous / current;

    }

    else if (selectedOperator === "%") {

        result = previous % current;

    }


    // Convert result to string

    currentNumber =
        Number(result.toFixed(10)).toString();


    previousNumber = "";

    selectedOperator = null;


    updateDisplay();

}


// ================================
// CLEAR ALL
// ================================

const clearButton =
    document.getElementById("clear");


clearButton.addEventListener("click", function () {

    currentNumber = "";

    previousNumber = "";

    selectedOperator = null;

    updateDisplay();

});


// ================================
// DELETE LAST CHARACTER
// ================================

const deleteButton =
    document.getElementById("delete");


deleteButton.addEventListener("click", function () {


    if (currentNumber !== "") {

        currentNumber =
            currentNumber.slice(0, -1);

    }


    updateDisplay();

});


// ================================
// EQUAL BUTTON
// ================================

const equalsButton =
    document.getElementById("equals");


equalsButton.addEventListener("click", function () {

    calculate();

});


// ================================
// UPDATE DISPLAY
// ================================

function updateDisplay() {


    if (currentNumber === "") {

        currentDisplay.textContent = "0";

    }

    else {

        currentDisplay.textContent =
            currentNumber;

    }


    if (
        previousNumber !== "" &&
        selectedOperator !== null
    ) {

        let operatorSymbol =
            selectedOperator;


        if (selectedOperator === "*") {

            operatorSymbol = "×";

        }

        else if (selectedOperator === "/") {

            operatorSymbol = "÷";

        }

        else if (selectedOperator === "-") {

            operatorSymbol = "−";

        }


        previousDisplay.textContent =
            previousNumber +
            " " +
            operatorSymbol;

    }

    else {

        previousDisplay.textContent = "";

    }

}


// ================================
// KEYBOARD SUPPORT
// ================================

document.addEventListener(
    "keydown",
    function (event) {


        const key = event.key;


        // Numbers

        if (
            key >= "0" &&
            key <= "9"
        ) {

            addNumber(key);

        }


        // Decimal

        else if (key === ".") {

            addNumber(".");

        }


        // Operators

        else if (
            key === "+" ||
            key === "-" ||
            key === "*" ||
            key === "/" ||
            key === "%"
        ) {

            chooseOperator(key);

        }


        // Enter / Equal

        else if (
            key === "Enter" ||
            key === "="
        ) {

            calculate();

        }


        // Backspace

        else if (key === "Backspace") {

            currentNumber =
                currentNumber.slice(0, -1);

            updateDisplay();

        }


        // Escape / Clear

        else if (key === "Escape") {

            currentNumber = "";

            previousNumber = "";

            selectedOperator = null;

            updateDisplay();

        }

    }
);


// ================================
// INITIAL DISPLAY
// ================================

updateDisplay();

console.log(
    "CodSoft Calculator Loaded Successfully!"
);