import { calc, mainContainer } from "./dom.js";
import { shuntingYardAlgo } from "./shuntingYardAlgo.js";

// const loggerContainer = document.querySelector(".logger-container");

const STATE = {
	currentNumInDisplay: toString(calc.numDisplay.value),
	isMaxInput: false,
	didWeReturnResult: false,
	didWeChangeTheme: false,
	logger: {},
}
const operatorsRegExp = /[+\−×÷]/g;
let alertParagraph;

// why? 
// dont remember what is this for
document.body.style.overflow = "visible";


function main() {
	document.addEventListener("DOMContentLoaded", () => {
		calc.numDisplay.focus();
	});
	setEventListenersOnCalc();
}


function updateResultBool() {
	STATE.didWeReturnResult = STATE.didWeReturnResult ? false : true;
}

/**
 * function that handles updating the calculator display and also
 * handles situation when there's already a '.' in the display.
 * @param {string} val - symbol inputted by the user
 * @returns {void}
 */
function updateDisplay(input, inputDevice) {
	if (STATE.isMaxInput) return;

	const numDisplay = calc.numDisplay;
	if (STATE.didWeReturnResult) {
		numDisplay.value = "";
		updateResultBool();
	}

	let currentNumInDisplayArr = STATE.currentNumInDisplay.split(operatorsRegExp);
	if (inputDevice === "buttons") {
		numDisplay.value += input;
		STATE.currentNumInDisplay = numDisplay.value;
		// handle case when user is about to enter a '.' symbol more than one time
		if (currentNumInDisplayArr.length > 0 && input.trim() === ".") {
			if (
				currentNumInDisplayArr[currentNumInDisplayArr.length - 1].includes(".")
			) {
				return;
			}
		}
	} else if (inputDevice === "keyboard") {
		if (!numDisplay.value) {
			numDisplay.value = numDisplay.value;
		}
	}

	if (currentNumInDisplayArr.length > 0 && input.trim() === ".") {
		if (
			currentNumInDisplayArr[currentNumInDisplayArr.length - 1].includes(".")
		) {
			return;
		}
	}
	console.log(`currentNumInDisplay: ${STATE.currentNumInDisplay}`);
	console.log(`numDisplay.value: ${calc.numDisplay.value}`);
}

/**
 * Checks each sign in the expression and computes a result based on it.
 * @returns {number} The result of the operation
 */
function performOperation(input) {
	return shuntingYardAlgo(input);
}

/**
 * Deletes last number or operation sign in the current expression.
 */
function deleteLastNum() {
	STATE.currentNumInDisplay = STATE.currentNumInDisplay.slice(
		0,
		STATE.currentNumInDisplay.length - 1
	);
	calc.numDisplay.value = STATE.currentNumInDisplay;
	STATE.isMaxInput = false;

	if (alertParagraph && !isMaxInput) alertParagraph.remove();
}

/**
 * Clears the display of the calculator.
 */
function doAllClear() {
	STATE.currentNumInDisplay = "";
	calc.numDisplay.value = STATE.currentNumInDisplay;
	STATE.isMaxInput = false;

	if (alertParagraph !== undefined && !isMaxInput) alertParagraph.remove();
}

/**
 * Appends operation sign to the current expression in display.
 * @param {string} val - Operation sign to be appended
 */
function appendOperationSign(val) {
	if (STATE.didWeReturnResult) {
		calc.numDisplay.value = "0" + val.trim();
		return;
	}
	const trimmedString = val.trim();
	calc.numDisplay.value += trimmedString;
	STATE.currentNumInDisplay += trimmedString;
}

/**
 * checks whether we have exactly 6 numbers in an expression
 * and based on that computes an alert paragraph for the user.
 */
function handleMaxInput() {
	if (STATE.currentNumInDisplay.split(operatorsRegExp).length === 10) {
		STATE.isMaxInput = true;
		alertParagraph = document.createElement("p");
		alertParagraph.textContent = "Max input reached";
		alertParagraph.classList.add("main__alert-paragraph");
		calc.numDisplay.insertAdjacentElement("afterend", alertParagraph);
	}
}

function getTemplate(id) {
	return document.getElementById(id).content.cloneNode(true);
}

// function handleScrollReset(currentScrollbotto) {
//   const scrollable = document.getElementById("scrollable-logger");
// }

function sendToLogger(result, expression) {
	const scrollable = document.getElementById("scrollable-logger");
	const loggerTemplate = getTemplate("log-template");
	const expressionParagraph = loggerTemplate.querySelector(
		".logger-container__expression"
	);
	const loggerResult = loggerTemplate.querySelector(
		".logger-container__result"
	);
	const loggerWrapper = mainContainer.querySelector(
		".logger-container__wrapper"
	);

	// case where user clicks again result bttn after having logged the answer
	if (expression === "") return;

	expressionParagraph.textContent = expression;
	loggerResult.textContent = `${result} =`;
	loggerWrapper.insertAdjacentElement(
		"beforeend",
		loggerTemplate.firstElementChild
	);
	scrollable.scrollTo({
		top: scrollable.scrollHeight,
		left: 0,
		behavior: "smooth",
	});
}

calc.clearButton.addEventListener("click", () => {
	if (STATE.didWeReturnResult) {
		doAllClear();
		updateResultBool();
		currentNumInDisplay = "";
	} else {
		deleteLastNum();
	}
});

calc.acButton.addEventListener("click", () => {
	calc.numDisplay.value = "";
});

calc.operationButtons.forEach((button) => {
	button.addEventListener("click", (e) => {
		appendOperationSign(e.target.textContent);
		handleMaxInput();
	});
});

calc.resultButton.addEventListener("click", () => {
	let result;
	try {
		console.log(STATE.currentNumInDisplay);
		result = performOperation(STATE.currentNumInDisplay);
	} catch (error) {
		calc.numDisplay.value = error;
		updateResultBool();
		return;
	}
	calc.numDisplay.value = result;
	updateResultBool();
	sendToLogger(result, STATE.currentNumInDisplay);
	STATE.currentNumInDisplay = result;
});

function isDigitOrDot(val) {
	// this regExp looks up for a digit or '.' character
	return /^\d{1}|\.$/.test(val);
}

function setEventListenersOnCalc() {
	const numDisplay = calc.numDisplay;
	numDisplay.addEventListener("keydown", (e) => {
		let keyPressed = e.key;

		numDisplay.addEventListener("input", () => {
			let value = numDisplay.value;

			// 'backspace' breaks this condition so another guard had to be added
			if (!isDigitOrDot(value) && keyPressed !== "Backspace") {
				console.log("input 'prevenido'");
				numDisplay.value = numDisplay.value.slice(0, numDisplay.value.length - 1);
				return;
			}
		});

		console.log(keyPressed);
		if (keyPressed === "Backspace") {
			deleteLastNum();
		} else if (
			/\/|\+|\-|\*/.test(keyPressed)
		) {
			let operationMap = {
				"/": "÷",
				"+": "+",
				"-": "−",
				"*": "×",
			};
			appendOperationSign(operationMap[keyPressed]);
		} else if (isDigitOrDot(keyPressed)) {
			updateDisplay(keyPressed, "keyboard")
		}
		else console.error(`Unkwown key pressed: ${keyPressed}`);
	});

	calc.numButtons.forEach((bttn) => {
		bttn.addEventListener("click", (e) => {
			updateDisplay(e.target.textContent.trim(), "buttons");
		});
	});
}

main();
