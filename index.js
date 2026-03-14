let result = 0;
let currentValue = 0;

const START_OPERATION = "+";
let currentOperation = "";

const displayParagraph = document.querySelector("#display");

setUp();
setUpDigits();
setUpOperations();
setUpEqual();
setUpClear();

function setUp() {
	result = 0;
	currentValue = 0;
	currentOperation = START_OPERATION;

	displayValue(result);
}

function setUpDigits() {
	const buttons = Array.from(document.querySelectorAll(".digit"));

	for (let button of buttons) {
		button.addEventListener("click", () => {
			const content = button.textContent;
			const value = Number(content);
			updateValue(value);
		});
	}
}

function setUpOperations() {
	const buttons = Array.from(document.querySelectorAll(".operation"));

	for (let button of buttons) {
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

function setUpClear() {
	const button = document.querySelector("#clear");

	button.addEventListener("click", () => {
		setUp();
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
	if (b === 0) {
		alert("Tried to divide by 0, didn't ya!");
		return 0;
	}

	return a / b;
}
