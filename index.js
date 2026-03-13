let result = 0;
let currentValue = 0;

const START_OPERATION = "+";
let currentOperation = START_OPERATION;

setUpDigits();
setUpOperations();
setUpEqual();

const displayParagraph = document.querySelector("#display");
displayValue(result);

function setUpDigits() {
	const digitButtons = Array.from(document.querySelectorAll(".digit"));

	for (let button of digitButtons) {
		button.addEventListener("click", () => {
			const content = button.textContent;
			const value = Number(content);
			updateValue(value);
		});
	}
}

function setUpOperations() {
	const operationButtons = Array.from(
		document.querySelectorAll(".operation"),
	);

	for (let button of operationButtons) {
		button.addEventListener("click", () => {
			const operation = button.textContent;
			startNewValue(operation);
		});
	}
}

function setUpEqual() {
	const button = document.querySelector("#equal");

	button.addEventListener("click", () => {
		startNewValue(START_OPERATION);
	});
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
	displayParagraph.textContent = value;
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
