let result = "0";

const MAXIMUM_STRING_SIZE = 15;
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
	displayValue(String(result));
}

function setUpDigits() {
	const buttons = Array.from(document.querySelectorAll(".digit"));

	for (let button of buttons) {
		const digit = button.textContent;

		button.addEventListener("click", () => {
			addDigitToValue(digit);
			displayValue(currentString);
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === digit) {
				button.click();
			}
		});
	}
}

function setUpOperations() {
	const buttons = Array.from(document.querySelectorAll(".operation"));

	for (let button of buttons) {
		const symbol = button.textContent;
		const operation = mapFromSymbolToOperation(symbol);

		button.addEventListener("click", () => {
			startNewValue(operation);
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === operation) {
				button.click();
			}
		});
	}
}

function setUpEqual() {
	const button = document.querySelector("#equal");

	button.addEventListener("click", () => {
		startNewValue(START_OPERATION);
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			button.click();
		}
	});
}

function setUpBackspace() {
	const button = document.querySelector("#backspace");

	button.addEventListener("click", () => {
		removeDigitFromValue();
		displayValue(currentString);
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Backspace") {
			button.click();
		}
	});
}

function setUpClear() {
	const button = document.querySelector("#clear");

	button.addEventListener("click", () => {
		setUp();
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			button.click();
		}
	});
}

function cleanUp() {
	result = 0;
	currentString = START_STRING;
	hasPoint = false;
	currentOperation = START_OPERATION;
}

function addDigitToValue(digit) {
	if (currentString.length === MAXIMUM_STRING_SIZE) {
		return;
	}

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

	if (currentString[length - 1] === ".") {
		hasPoint = false;
	}

	currentString = currentString.slice(0, length - 1);
}

function startNewValue(newOperation) {
	const currentValue = Number(currentString);
	result = operate(currentOperation, result, currentValue);
	displayValue(String(result));

	currentString = START_STRING;
	hasPoint = false;
	currentOperation = newOperation;
}

function mapFromSymbolToOperation(symbol) {
	switch (symbol) {
		case "−":
			return "-";

		case "×":
			return "*";

		case "÷":
			return "/";

		default:
			return symbol;
	}
}

function displayValue(value) {
	value = value.slice(0, MAXIMUM_STRING_SIZE);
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
