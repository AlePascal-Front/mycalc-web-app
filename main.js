import { themes } from "./themes.js";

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
let alertParagraph;

let deleteButtons = {
  clear: clearButton,
  allClear: acButton,
};

let numButtonsArray = Array.from(numButtons);
document.body.style.overflow = "visible";

/* returns last element from array */
let minusPlusButton = numButtonsArray.pop();
let currentTheme =
  themes[
    themes.findIndex((t) => t._getThemeName() === "MyCalc Theme")
  ]._getThemeName();

function showHidePersonalizeForm() {
  personalizeForm.classList.toggle("personalize-form__open");
  opaque.classList.toggle("opaque__open");
  currentThemePara.textContent = `Current Theme: ${currentTheme}`;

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
  return themes[
    themes.findIndex((t) => t._getThemeName() === c)
  ]._getThemeName();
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

  // Si es un número normal, simplemente concatena
  numDisplay.value += input;
  currentNumInDisplay += input;
}

function performOperation() {
  debugger;
  const numbers = currentNumInDisplay.split(operatorsRegExp);
  let operators = Array.from(
    currentNumInDisplay.matchAll(operatorsRegExp),
    (m) => m[0]
  );

  if (numbers.length === 1) return Number(numDisplay.value);

  if (operators.length === 0) return 0;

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
  const curatedString = val.textContent.trim();
  numDisplay.value += curatedString;
  currentNumInDisplay += curatedString;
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
      "main__ios-classic-digits",
      "main__ios-classic-calc-background",
      "main__ios-classic-border",
    ],
    "Night Mode": [
      "main__night-mode-operation-button",
      "main__night-mode-digits",
      "main__night-mode-calc-background",
      "main__night-mode-boder",
    ],
    "Monokai Dev": [
      "main__monokai-dev-operation-button",
      "main__monokai-dev-digits",
      "main__monokai-dev-calc-background",
      "main__monokai-dev-border",
    ],
    "Matrix Hacker": [
      "main__matrix-hacker-operation-button",
      "main__matrix-hacker-digits",
      "main__matrix-hacker-calc-background",
      "main__matrix-hacker-border",
    ],
    "Pastel Dream": [
      "main__pastel-dream-operation-button",
      "main__pastel-dream-digits",
      "main__pastel-dream-calc-background",
      "main__pastel-dream-border",
    ],
    "Gameboy Retro": [
      "main__gameboy-retro-operation-button",
      "main__gameboy-retro-digits",
      "main__gameboy-retro-calc-background",
      "main__gameboy-retro-border",
    ],
    "Solarized Light": [
      "main__solarized-light-operation-button",
      "main__solarized-light-digits",
      "main__solarized-light-calc-background",
      "main__solarized-light-border",
    ],
  };
}

function setUpStyleClasses(elArr, newClass) {
  elArr.forEach((el) => {
    el.classList.toggle(newClass);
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

  // set new class to operations buttons
  // use toggle ???
  let opBttnsClasses = operationButtons.map((bttn) => {
    return bttn.classList;
  });
  console.log(opBttnsClasses);

  /* assume that it is safe to toggle class names */
  let readyToSwitch = true;
  opBttnsClasses.forEach((clss) => {
    if (clss === stylesArray[0]) readyToSwitch = false;
    else if (clss === stylesArray[1]) readyToSwitch = false;
    else if (clss === stylesArray[2]) readyToSwitch = false;
    else if (clss === stylesArray[3]) readyToSwitch = false;
  });

  if (readyToSwitch) {
    setUpStyleClasses(operationButtons, stylesArray[0]);
    setUpStyleClasses(numButtonsArray, stylesArray[1]);
    setUpStyleClasses(
      document.querySelector(".main__calc-container"),
      stylesArray[2]
    );
    setUpStyleClasses(
      document.querySelector(".main__calc-container"),
      stylesArray[3]
    );
  }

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
  } else {
    deleteLastNum();
  }
});
deleteButtons.allClear.addEventListener("click", () => {
  if (didWeReturnResult) {
    updateResultBool();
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
});

let selected;
let chosen;

selectOptions.addEventListener("change", () => {
  chosen = getChosenOption();
  let colorsParagraphs = Array.from(
    document.querySelectorAll(".personalize-form__color-paragraph")
  );
  currentTheme = themes.find((t) => t._getThemeName() === chosen);

  colorsParagraphs[0].textContent =
    colorsParagraphs[0].textContent +
    currentTheme._getColorMap()[currentTheme._getOperatorButtonsColor()];
  colorsParagraphs[1].textContent =
    colorsParagraphs[1].textContent +
    currentTheme._getColorMap()[currentTheme._getDigitsButtonsColor()];
  colorsParagraphs[2].textContent =
    colorsParagraphs[2].textContent +
    currentTheme._getColorMap()[currentTheme._getBackgroundColor()];
  colorsParagraphs[3].textContent =
    colorsParagraphs[3].textContent +
    currentTheme._getColorMap()[currentTheme._getBorderColor()];

  selected = getCurrentOptionIndex();
});

const applyBttn = document.getElementById("apply");
const resetBttn = document.getElementById("reset");
const cancelBttn = document.getElementById("cancel");

applyBttn.addEventListener("click", () => {
  console.log(chosen);
  const newTheme = getNewTheme(chosen);
  setNewStyles(newTheme);
});

console.log(selectOptions.options);

resetBttn.addEventListener("click", () => {
  currentTheme =
    themes[themes.findIndex((t) => t._getThemeName() === "My Calc Theme")];
  selectOptions.options[selected] = selectOptions.options[0].text;
});

cancelBttn.addEventListener("click", showHidePersonalizeForm);

// might as well introduce parenthesis (PEMDAS order)
