const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let operator = null;
let firstValue = null;

function updateDisplay(value) {
    display.value = value;
}

function clearAll() {
    currentInput = "";
    firstValue = null;
    operator = null;
    updateDisplay(0);
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput || "0");
}

function handleNumber(num) {
    currentInput += num;
    updateDisplay(currentInput);
}


function handleOperator(op) {
    if (currentInput === "") return;
    firstValue = Number(currentInput);
    operator = op;
    currentInput = "";
}

function calculate() {
    if (currentInput === "" || operator === null) return;
    const secondValue = Number(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstValue + secondValue;
            break;
        case "-":
            result = firstValue - secondValue;
            break;
        case "*":
            result = firstValue * secondValue;
            break;
        case "/":
            if (secondValue === 0) {
                updateDisplay("error");
                clearAll();
                return;
            }
            result = firstValue / secondValue;
            break;
        case "%":
            result =((firstValue*secondValue)/100);
            break;

    }

    currentInput = result.toString();
    firstValue = null;
    operator = null;
    updateDisplay(currentInput);

}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) {
            if (["+", "-", "*", "/", "%"].includes(value)) {
                handleOperator(value);
            } else {
                handleNumber(value);
            }
        }


        if (action === "clear") clearAll();
        if (action === "equals") calculate();
        if (action === "delete") deleteLast();
    })
})

