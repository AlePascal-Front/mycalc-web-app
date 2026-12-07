const mainContainer = document.querySelector(".main");

const calc = {
	container: document.querySelector(".main__calc-container"),
	numDisplay: document.querySelector(".main__calc-display"),
	numButtons: Array.from(document.querySelectorAll(".main__num-button")),
	acButton: document.querySelector(".main__all-clear-btn"),
	clearButton: document.querySelector(".main__clear-btn"),
	operationButtons: Array.from(document.querySelectorAll(".main__operation-button")),
	resultButton: document.querySelector(".main__result-button"),
}

export { calc, mainContainer };
