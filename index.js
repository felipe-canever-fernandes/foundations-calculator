let result = 0;
let currentValue = 0;
let currentOperation = "+";

const digits = Array.from(document.querySelectorAll(".digit"));
setUpDigits(digits);

const operations = Array.from(document.querySelectorAll(".operation"));
setUpOperations(operations);

const display = document.querySelector("#display");
displayValue(result);

function setUpDigits() {
	for (let digit of digits) {
		digit.addEventListener("click", () => {
			const content = digit.textContent;
			const value = Number(content);
			updateValue(value);
		});
	}
}

function setUpOperations() {
	for (let operationButton of operations) {
		operationButton.addEventListener("click", () => {
			const operation = operationButton.textContent;
			startNewValue(operation);
		});
	}
}

function updateValue(digit) {
	currentValue *= 10;
	currentValue += digit;

	displayValue(currentValue);
}

function startNewValue(newOperation) {
	result = operate(currentOperation, result, currentValue);
	displayValue(result);

	currentValue = 0;
	currentOperation = newOperation;
}

function displayValue(value) {
	display.textContent = value;
}

function operate(operation, a, b) {
	switch (operation) {
		case "+":
			return add(a, b);

		case "-":
			return subtract(a, b);

		case "*":
			return multiply(a, b);

		case "/":
			return divide(a, b);

		default:
			break;
	}
}

function add(a, b) {
	return a + b;
}

function subtract(a, b) {
	return a - b;
}

function multiply(a, b) {
	return a * b;
}

function divide(a, b) {
	return a / b;
}
