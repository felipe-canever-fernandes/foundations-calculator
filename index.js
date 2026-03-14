let result = 0;

const START_STRING = "0";
let currentString = "";
let hasPoint = false;

const START_OPERATION = "+";
let currentOperation = "";

const displayParagraph = document.querySelector("#display");

setUp();
setUpDigits();
setUpOperations();
setUpEqual();
setUpBackspace();
setUpClear();

function setUp() {
	cleanUp();
	displayValue(result);
}

function setUpDigits() {
	const buttons = Array.from(document.querySelectorAll(".digit"));

	for (let button of buttons) {
		button.addEventListener("click", () => {
			const digit = button.textContent;
			addDigitToValue(digit);
			displayValue(currentString);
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
		cleanUp();
	});
}

function setUpBackspace() {
	const button = document.querySelector("#backspace");

	button.addEventListener("click", () => {
		removeDigitFromValue();
		displayValue(currentString);
	});
}

function cleanUp() {
	result = 0;
	currentString = START_STRING;
	hasPoint = false;
	currentOperation = START_OPERATION;
}

function setUpClear() {
	const button = document.querySelector("#clear");

	button.addEventListener("click", () => {
		setUp();
	});
}

function addDigitToValue(digit) {
	if (digit !== ".") {
		if (
			currentString[0] === "0"
			&& currentString.length === 1
			&& digit !== "."
		) {
			currentString = "";
		}
	} else if (!hasPoint) {
		hasPoint = true;
	} else {
		return;
	}

	currentString += digit;
}

function removeDigitFromValue() {
	const length = currentString.length;
	if (length === 1) {
		currentString = "0";
		return;
	}

	currentString = currentString.slice(0, length - 1);
}

function startNewValue(newOperation) {
	const currentValue = Number(currentString);
	result = operate(currentOperation, result, currentValue);
	displayValue(result);

	currentString = START_STRING;
	hasPoint = false;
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
