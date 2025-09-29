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

function updateDisplay(val) {
  if (isMaxInput) return;

  if (didWeReturnResult) {
    numDisplay.value = "";
    updateResultBool();
  }

  const input = val.textContent;

  // Si está vacío, simplemente asigna
  if (!numDisplay.value) {
    numDisplay.value = input;
    currentNumInDisplay = input;
    return;
  }

  let currentNumInDisplayArr = currentNumInDisplay.split(operatorsRegExp);

  if (currentNumInDisplayArr.length > 0 && input.trim() === ".") {
    if (
      currentNumInDisplayArr[currentNumInDisplayArr.length - 1].includes(".")
    ) {
      return;
    }
  }

  // Si es un número normal, simplemente concatena
  numDisplay.value += input;
  currentNumInDisplay += input;
}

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

function deleteLastNum() {
  currentNumInDisplay = currentNumInDisplay.slice(
    0,
    currentNumInDisplay.length - 1
  );
  numDisplay.value = currentNumInDisplay;
  isMaxInput = false;

  if (alertParagraph !== undefined && !isMaxInput) alertParagraph.remove();
}

function doAllClear() {
  currentNumInDisplay = "";
  numDisplay.value = currentNumInDisplay;
  isMaxInput = false;

  if (alertParagraph !== undefined && !isMaxInput) alertParagraph.remove();
}

function appendOperationSign(val) {
  if (didWeReturnResult) {
    numDisplay.value = "0" + val.textContent.trim();
    return;
  }
  const trimmedString = val.textContent.trim();
  numDisplay.value += trimmedString;
  currentNumInDisplay += trimmedString;
}

function handleMaxInput() {
  if (currentNumInDisplay.split(operatorsRegExp).length === 6) {
    isMaxInput = true;
    alertParagraph = document.createElement("p");
    alertParagraph.textContent = "Max input reached";
    alertParagraph.classList.add("main__alert-paragraph");
    numDisplay.insertAdjacentElement("afterend", alertParagraph);
  }
}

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

function toNodeArray(elemOrList) {
  if (!elemOrList) return [];
  if (elemOrList instanceof NodeList || elemOrList instanceof HTMLCollection)
    return Array.from(elemOrList);
  if (Array.isArray(elemOrList)) return elemOrList;
  return [elemOrList];
}

function setUpStyleClasses(elem, newClasses, allThemes = []) {
  const nodes = toNodeArray(elem);
  const classes = Array.isArray(newClasses) ? newClasses : [newClasses];

  nodes.forEach((el) => {
    if (allThemes.length) el.classList.remove(...allThemes);
    el.classList.add(...classes);
    console.log("[setUpStyleClasses] applied ->", el, el.className);
  });
}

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

  // set new class to operations buttons
  // use toggle ???

  /* assume that it is safe to toggle class names */
  // let readyToSwitch = true;
  // opBttnsClasses.forEach((clss) => {
  //   if (clss === stylesArray[0]) readyToSwitch = false;
  //   else if (clss === stylesArray[1]) readyToSwitch = false;
  //   else if (clss === stylesArray[2]) readyToSwitch = false;
  //   else if (clss === stylesArray[3]) readyToSwitch = false;
  // });

  setUpStyleClasses(opButtons, stylesArray[0], allThemes);
  setUpStyleClasses(numBtns, stylesArray[1], allThemes);
  setUpStyleClasses(main, [stylesArray[2], stylesArray[3]], allThemes);
  didWeChangeTheme = true;
  console.log("theme applied correctly");
  // numButtons.forEach((numBtn) => {
  //   numBtn.style.backgroundColor = newT;
  // });

  // operationButtons.forEach((opBtn) => {
  //   opBtn.style.backgroundColor = newT._getOperatorButtonsColor();
  // });

  // mainContainer.style.backgroundColor = newT._getBackgroundColor();
}

function getCurrentOptionIndex() {
  return selectOptions.options.selectedIndex;
}

function getChosenOption() {
  return selectOptions.options[selectOptions.selectedIndex].text;
}

// start to add eventListeners
numButtons.forEach((val) => {
  val.addEventListener("click", () => {
    updateDisplay(val);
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
    appendOperationSign(val);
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

console.log(selectOptions.options);

resetBttn.addEventListener("click", () => {
  currentTheme =
    themes[themes.findIndex((t) => t._getThemeName() === "My Calc Theme")];
  selectOptions.options[selected] = selectOptions.options[0].text;
});

cancelBttn.addEventListener("click", showHidePersonalizeForm);

// might as well introduce parenthesis (PEMDAS order)
