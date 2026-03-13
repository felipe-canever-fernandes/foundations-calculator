let currentValue = 0;

const digits = Array.from(document.querySelectorAll(".digit"));
setUpDigits(digits);

const display = document.querySelector("#display");
displayCurrentValue();

function setUpDigits() {
	for (let digit of digits) {
		digit.addEventListener("click", (event) => {
			const content = digit.textContent;
			const value = Number(content);
			updateValue(value);
		});
	}
}

function updateValue(digit) {
	currentValue *= 10;
	currentValue += digit;

	displayCurrentValue();
}

function displayCurrentValue() {
	display.textContent = currentValue;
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
