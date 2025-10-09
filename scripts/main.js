import { themes } from "./themes.js";
import { watchMutationsFor } from "./debug-functions.js";
// import { themes } from "./themes.js";

const mainContainer = document.querySelector(".main");
const numDisplay = mainContainer.querySelector(".main__calc-display");
const numButtons = mainContainer.querySelectorAll(".main__num-button");
const acButton = mainContainer.querySelector(".main__all-clear-btn");
const clearButton = mainContainer.querySelector(".main__clear-btn");
const operationButtons = Array.from(
  mainContainer.querySelectorAll(".main__operation-button")
);
const resultButton = mainContainer.querySelector(".main__result-button");
const personalizeForm = document.querySelector(".personalize-form");
const selectOptions = document.getElementById("color-theme");
const opaque = document.querySelector(".opaque");
const currentThemePara = document.getElementById("current-theme");
// const loggerContainer = document.querySelector(".logger-container");

let currentNumInDisplay = toString(numDisplay.value);
let operatorsRegExp = /[+\−×÷]/g; /* '//' is key to declare reg exp */
let isMaxInput = false;
let didWeReturnResult = false;
let didWeChangeTheme = false;
let alertParagraph;

let deleteButtons = {
  clear: clearButton,
  allClear: acButton,
};

let numButtonsArray = Array.from(numButtons);
let colorsParagraphs = Array.from(
  document.querySelectorAll(".personalize-form__color-paragraph")
);
let colorInputs = Array.from(
  document.querySelectorAll(".personalize-form__color")
);
document.body.style.overflow = "visible";

/* returns last element from array */
let minusPlusButton = numButtonsArray.pop();
let currentTheme =
  themes[themes.findIndex((t) => t._getThemeName() === "MyCalc Theme")];
let logger = {};

function showHidePersonalizeForm() {
  debugger;
  personalizeForm.classList.toggle("personalize-form__open");
  opaque.classList.toggle("opaque__open");

  // assign colors

  if (colorsParagraphs[0].textContent.split(":").length > 1) {
    colorsParagraphs.forEach((p) => {
      p.textContent = p.textContent.split(":")[0] + ":";
    });
  }
  let colorMap = currentTheme._getColorMap();
  colorsParagraphs[0].textContent =
    colorsParagraphs[0].textContent +
    " " +
    colorMap[currentTheme._getOperatorButtonsColor()];
  colorsParagraphs[1].textContent =
    colorsParagraphs[1].textContent +
    " " +
    colorMap[currentTheme._getDigitsButtonsColor()];
  colorsParagraphs[2].textContent =
    colorsParagraphs[2].textContent +
    " " +
    colorMap[currentTheme._getBackgroundColor()];
  colorsParagraphs[3].textContent =
    colorsParagraphs[3].textContent +
    " " +
    colorMap[currentTheme._getBorderColor()];
  colorsParagraphs[4].textContent =
    colorsParagraphs[4].textContent +
    " " +
    colorMap[currentTheme._getDeleteBtnsAndResultColor()];

  colorInputs[0].value = currentTheme._getOperatorButtonsColor();
  colorInputs[1].value = currentTheme._getDigitsButtonsColor();
  colorInputs[2].value = currentTheme._getBackgroundColor();
  colorInputs[3].value = currentTheme._getBorderColor();
  colorInputs[4].value = currentTheme._getDeleteBtnsAndResultColor();

  currentThemePara.textContent = `Current Theme: ${currentTheme._getThemeName()}`;

  if (document.body.style.overflow === "visible") {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "visible";
  }

  window.scrollTo(0, 0);
}

function updateResultBool() {
  didWeReturnResult = didWeReturnResult ? false : true;
}

function getNewTheme(c) {
  return themes[themes.findIndex((t) => t._getThemeName() === c)];
}

/**
 * function that handles updating the calculator display and also
 * handles situation when there's already a '.' in the display.
 * @param {string} val - symbol inputted by the user
 * @returns {void}
 */
function updateDisplay(val, inputDevice) {
  if (isMaxInput) return;

  if (didWeReturnResult) {
    numDisplay.value = "";
    updateResultBool();
  }

  const input = val;
  let currentNumInDisplayArr = currentNumInDisplay.split(operatorsRegExp);
  if (inputDevice === "buttons") {
    // Si está vacío, simplemente asigna
    if (!numDisplay.value) {
      numDisplay.value = input;
      currentNumInDisplay = input;
      return;
    }

    numDisplay.value += input;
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
  // Si es un número normal, simplemente concatena
  currentNumInDisplay += numDisplay.value;
  console.log(`currentNumInDisplay: ${currentNumInDisplay}`);
  console.log(`numDisplay.value: ${numDisplay.value}`);
}

/**
 * Checks each sign in the expression and computes a result based on it.
 * @returns {number} The result of the operation
 */
function performOperation() {
  debugger;
  console.log(currentNumInDisplay);
  const numbers = currentNumInDisplay.split(operatorsRegExp);
  let operators = Array.from(
    currentNumInDisplay.matchAll(operatorsRegExp),
    (m) => m[0]
  );

  if (numbers.length === 1) return Number(numDisplay.value);

  let operatorIndx = 0;
  let result = Number(numbers[0]);

  if (result === undefined) throw new Error("Expected two numbers");

  for (let n = 1; n < numbers.length; n++) {
    let right = Number(numbers[n]);
    let operator = operators[operatorIndx];

    switch (operator) {
      case "+":
        result = result + right;
        break;
      case "−":
        result = result - right;
        break;
      case "×":
        result = result * right;
        break;
      case "÷":
        if (result === 0 && right === 0) throw new Error("0/0 is undefined");
        if (right === 0) throw new Error("division by zero");
        result = result / right;
        break;
      default:
        console.log("Unexpected error.");
        break;
    }
    operatorIndx += 1;
  }
  return result;
}

/**
 * Deletes last number or operation sign in the current expression.
 */
function deleteLastNum() {
  currentNumInDisplay = currentNumInDisplay.slice(
    0,
    currentNumInDisplay.length - 1
  );
  numDisplay.value = currentNumInDisplay;
  isMaxInput = false;

  if (alertParagraph !== undefined && !isMaxInput) alertParagraph.remove();
}

/**
 * Clears the display of the calculator.
 */
function doAllClear() {
  currentNumInDisplay = "";
  numDisplay.value = currentNumInDisplay;
  isMaxInput = false;

  if (alertParagraph !== undefined && !isMaxInput) alertParagraph.remove();
}

/**
 * Appends operation sign to the current expression in display.
 * @param {string} val - Operation sign to be appended
 */
function appendOperationSign(val) {
  if (didWeReturnResult) {
    numDisplay.value = "0" + val.trim();
    return;
  }
  const trimmedString = val.trim();
  numDisplay.value += trimmedString;
  currentNumInDisplay += trimmedString;
}

/**
 * checks whether we have exactly 6 numbers in an expression
 * and based on that computes an alert paragraph for the user.
 */
function handleMaxInput() {
  if (currentNumInDisplay.split(operatorsRegExp).length === 6) {
    isMaxInput = true;
    alertParagraph = document.createElement("p");
    alertParagraph.textContent = "Max input reached";
    alertParagraph.classList.add("main__alert-paragraph");
    numDisplay.insertAdjacentElement("afterend", alertParagraph);
  }
}

/**
 * Gets an array with classes made for styling each element.
 * @returns {Array} Array containing classes for each theme
 */
function getStylesClasses() {
  return {
    "iOS Classic": [
      "main__ios-classic-operation-button",
      "main__ios-classic-num-button",
      "main__ios-classic-calc-background",
      "main__ios-classic-border",
    ],
    "Night Mode": [
      "main__night-mode-operation-button",
      "main__night-mode-num-button",
      "main__night-mode-calc-background",
      "main__night-mode-border",
    ],
    "Monokai Dev": [
      "main__monokai-dev-operation-button",
      "main__monokai-dev-num-button",
      "main__monokai-dev-calc-background",
      "main__monokai-dev-border",
    ],
    "Matrix Hacker": [
      "main__matrix-hacker-operation-button",
      "main__matrix-hacker-num-button",
      "main__matrix-hacker-calc-background",
      "main__matrix-hacker-border",
    ],
    "Pastel Dream": [
      "main__pastel-dream-operation-button",
      "main__pastel-dream-num-button",
      "main__pastel-dream-calc-background",
      "main__pastel-dream-border",
    ],
    "GameBoy Retro": [
      "main__gameboy-retro-operation-button",
      "main__gameboy-retro-num-button",
      "main__gameboy-retro-calc-background",
      "main__gameboy-retro-border",
    ],
    "Solarized Light": [
      "main__solarized-light-operation-button",
      "main__solarized-light-num-button",
      "main__solarized-light-calc-background",
      "main__solarized-light-border",
    ],
  };
}

function getAllThemeClasses() {
  const styles = getStylesClasses();
  return Object.values(styles).flat();
}

/**
 * Utility function that handles cases to ensure that x variable is always an array of elements
 * @param {Element | Element[] | NodeList | HTMLCollection} elemOrList - List or single element which will be evaluated whether its a node list or array of elements
 * @returns {Element[]}
 */
function toNodeArray(elemOrList) {
  if (!elemOrList) return [];
  if (elemOrList instanceof NodeList || elemOrList instanceof HTMLCollection)
    return Array.from(elemOrList);
  if (Array.isArray(elemOrList)) return elemOrList;
  return [elemOrList];
}

/**
 * Configures styles for every given element
 * @param {Element[] | Element} elem - One or various DOM elements to modify
 * @param {string[] | string} newClasses - New classes to be applied
 * @param {Themes[]} allThemes - List or set of available themes
 * @returns {void}
 */
function setUpStyleClasses(elem, newClasses, allThemes = []) {
  const nodes = toNodeArray(elem);
  const classes = Array.isArray(newClasses) ? newClasses : [newClasses];

  nodes.forEach((el) => {
    if (allThemes.length) el.classList.remove(...allThemes);
    el.classList.add(...classes);
    console.log("[setUpStyleClasses] applied ->", el, el.className);
  });
}

/**
 * Setups a consistent path to set up a selected theme by the user
 * @param {string} newT
 * @returns {void}
 */
function setNewStyles(newT) {
  debugger;
  if (newT === undefined || newT === null) {
    console.log("No object found");
    return;
  }

  // exclude styling for default theme
  const stylesClasses = getStylesClasses();
  const stylesArray = stylesClasses[newT];

  const allThemes = getAllThemeClasses();

  const opButtons = toNodeArray(operationButtons);
  let numBtns = toNodeArray(numButtonsArray);
  numBtns = numBtns.concat([minusPlusButton]);
  const main = document.querySelector(".main__calc-container");

  setUpStyleClasses(opButtons, stylesArray[0], allThemes);
  setUpStyleClasses(numBtns, stylesArray[1], allThemes);
  setUpStyleClasses(main, [stylesArray[2], stylesArray[3]], allThemes);
  didWeChangeTheme = true;
  console.log("theme applied correctly");
}

function getTemplate(id) {
  return document.getElementById(id).content.cloneNode(true);
}

function getCurrentOptionIndex() {
  return selectOptions.options.selectedIndex;
}

function getChosenOption() {
  return selectOptions.options[selectOptions.selectedIndex].text;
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

// start to add eventListeners
numButtons.forEach((val) => {
  val.addEventListener("click", () => {
    updateDisplay(val.textContent, "buttons");
  });
});

deleteButtons.clear.addEventListener("click", () => {
  if (didWeReturnResult) {
    doAllClear();
    updateResultBool();
    currentNumInDisplay = "";
  } else {
    deleteLastNum();
  }
});
deleteButtons.allClear.addEventListener("click", () => {
  if (didWeReturnResult) {
    updateResultBool();
    currentNumInDisplay = "";
  }
  doAllClear();
});

operationButtons.forEach((val) => {
  val.addEventListener("click", () => {
    appendOperationSign(val.textContent);
    handleMaxInput();
  });
});

document
  .getElementById("personalize")
  .addEventListener("click", showHidePersonalizeForm);

resultButton.addEventListener("click", () => {
  let result;
  try {
    result = performOperation();
  } catch (error) {
    numDisplay.value = error;
    updateResultBool();
    return;
  }
  numDisplay.value = result;
  updateResultBool();
  sendToLogger(result, currentNumInDisplay);
  currentNumInDisplay = "";
});

let selected;
let chosen;

selectOptions.addEventListener("change", () => {
  debugger;
  chosen = getChosenOption();
  // case there's already appended text
  if (colorsParagraphs[0].textContent.split(":").length > 1) {
    colorsParagraphs.forEach((p) => {
      p.textContent = p.textContent.split(":")[0] + ":";
    });
  }

  let selectedTheme = themes.find((t) => t._getThemeName() === chosen);
  let colorMap = selectedTheme._getColorMap();
  colorsParagraphs[0].textContent =
    colorsParagraphs[0].textContent +
    " " +
    colorMap[selectedTheme._getOperatorButtonsColor()];
  colorsParagraphs[1].textContent =
    colorsParagraphs[1].textContent +
    " " +
    colorMap[selectedTheme._getDigitsButtonsColor()];
  colorsParagraphs[2].textContent =
    colorsParagraphs[2].textContent +
    " " +
    colorMap[selectedTheme._getBackgroundColor()];
  colorsParagraphs[3].textContent =
    colorsParagraphs[3].textContent +
    " " +
    colorMap[selectedTheme._getBorderColor()];

  colorInputs[0].value = selectedTheme._getOperatorButtonsColor();
  colorInputs[1].value = selectedTheme._getDigitsButtonsColor();
  colorInputs[2].value = selectedTheme._getBackgroundColor();
  colorInputs[3].value = selectedTheme._getBorderColor();
  selected = getCurrentOptionIndex();
});

const applyBttn = document.getElementById("apply");
const resetBttn = document.getElementById("reset");
const cancelBttn = document.getElementById("cancel");
const form = document.querySelector(".personalize-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
});

applyBttn.addEventListener("click", () => {
  showHidePersonalizeForm();
  const newTheme = getNewTheme(chosen);
  let confirm = window.confirm(
    `Are you sure that you want to apply ${newTheme._getThemeName()}?`
  );
  debugger;
  if (!confirm) {
    return;
  }
  watchMutationsFor();
  setNewStyles(newTheme._getThemeName());
  currentTheme = newTheme;
  console.log(currentTheme);
});

function isValid(val) {
  // this regExp looks up for any digits and '.' character
  return /^\d*\.?\d*$/.test(val);
}

console.log(selectOptions.options);

resetBttn.addEventListener("click", () => {
  currentTheme =
    themes[themes.findIndex((t) => t._getThemeName() === "My Calc Theme")];
  selectOptions.options[selected] = selectOptions.options[0].text;
});

cancelBttn.addEventListener("click", showHidePersonalizeForm);
document.addEventListener("DOMContentLoaded", () => {
  numDisplay.focus();
});

numDisplay.addEventListener("keydown", (e) => {
  let keyPressed = e.key;

  numDisplay.addEventListener("input", () => {
    let value = numDisplay.value;

    // 'backspace' breaks this condition so another guard had to be added
    if (!isValid(value) && keyPressed !== "Backspace") {
      console.log("input 'prevenido'");
      numDisplay.value = numDisplay.value.slice(0, numDisplay.value.length - 1);
      return;
    }
  });
  console.log(keyPressed);
  if (keyPressed === "Backspace") {
    deleteLastNum();
  } else if (
    keyPressed === "/" ||
    keyPressed === "+" ||
    keyPressed === "-" ||
    keyPressed === "*"
  ) {
    let operationMap = {
      "/": "÷",
      "+": "+",
      "-": "−",
      "*": "×",
    };
    appendOperationSign(operationMap[keyPressed]);
  } else if (/^\d*\.?\d*$/.test(keyPressed))
    updateDisplay(keyPressed, "keyboard");
});
