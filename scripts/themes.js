/**
 * Represents available themes for the user.
 * @class
 * @param {string} themeName - The name of the theme
 * @param {string} operatorButtonsColor - Hex code color for operator buttons
 * @param {string} digitsButtonsColor - Hex code color digits buttons
 * @param {string} backgroundColor - Hex code color for background color
 * @param {string} borderColor - Hex code color for border color
 * @param {string} deleteBtnsAndResultColor - Hex code color for delete buttons and result
 * @param {Map} cMap - Map with keys that represent the hex code of x color and then a value which points to its name
 */
class Themes {
  constructor(
    themeName,
    operatorButtonsColor,
    digitsButtonsColor,
    backgroundColor,
    borderColor,
    deleteBtnsAndResultColor,
    cMap
  ) {
    this.themeName = themeName;
    this.operatorButtonsColor = operatorButtonsColor;
    this.digitsButtonsColor = digitsButtonsColor;
    this.backgroundColor = backgroundColor;
    this.borderColor = borderColor;
    this.deleteBtnsAndResultColor = deleteBtnsAndResultColor;
    this.colorMap = cMap;
  }

  _getThemeName() {
    return this.themeName;
  }

  _getOperatorButtonsColor() {
    return this.operatorButtonsColor;
  }

  _getDigitsButtonsColor() {
    return this.digitsButtonsColor;
  }

  _getBackgroundColor() {
    return this.backgroundColor;
  }

  _getBorderColor() {
    return this.borderColor;
  }

  _getDeleteBtnsAndResultColor() {
    return this.deleteBtnsAndResultColor;
  }

  _getColorMap() {
    return this.colorMap;
  }

  // _displayColors() {
  //   document.getElementById("op-bttns-color").value =
  //     this._getOperatorButtonsColor();
  //   document.getElementById("digit-bttns-color").value =
  //     this._getDigitsButtonsColor();
  //   document.getElementById("background-color").value =
  //     this._getBackgroundColor();
  //   document.getElementById("border-color").value = this._getBorderColor();
  // }
}

/* default theme */
const myCalcTheme = new Themes(
  "MyCalc Theme",
  "#ffdb58",
  "#ffffff",
  "#f0f0f0",
  "#8d8d8d",
  "#dc143c",
  {
    "#ffdb58": "Mustard",
    "#ffffff": "White",
    "#f0f0f0": "Anti-Flash White",
    "#8d8d8d": "Suva Grey",
    "#dc143c": "Crimson"
  }
);

const iosTheme = new Themes(
  "iOS Classic",
  "#f1a33c",
  "#505050",
  "#000000",
  "#1c1c1c",
  "#ff6347",
  {
    "#f1a33c": "Bright Orange",
    "#505050": "Matterhorn",
    "#000000": "Black",
    "#1c1c1c": "Eerie Black",
    "#ff6347": "Tomato"
  }
);

const nightModeTheme = new Themes(
  "Night Mode",
  "#8f93a2",
  "#2e2e2e",
  "#121212",
  "#2b2b2b",
  "#ffa500",
  {
    "#8f93a2": "Dark Grayish Blue",
    "#2e2e2e": "Dark Charcoal",
    "#121212": "Chinese Black",
    "#2b2b2b": "Charleston Green",
    "#ffa500": "Orange"
  }
);

const monokaiDevTheme = new Themes(
  "Monokai Dev",
  "#f92672",
  "#66d9ef",
  "#272822",
  "#75715e",
  "#ff69b4",
  {
    "#f92672": "Bright Pink",
    "#66d9ef": "Cyan",
    "#272822": "Dark Yellow Olive",
    "#75715e": "Dark Grayish Yellow",
    "#ff69b4": "Hot Pink"
  }
);

const matrixHackerTheme = new Themes(
  "Matrix Hacker",
  "#39ff14",
  "#0aff0a",
  "#000000",
  "#006400",
  "#ff8c00",
  {
    "#39ff14": "Neon Green",
    "#0aff0a": "Vivid Lime Green",
    "#000000": "Black",
    "#006400": "Dark Green",
    "#ff8c00": "Bright Orange"
  }
);

const pastelDreamTheme = new Themes(
  "Pastel Dream",
  "#ffc8dd",
  "#bde0fe",
  "#fef6f9",
  "#d8e2dc",
  "#ff7f50",
  {
    "#ffc8dd": "Pale Pink",
    "#bde0fe": "Soft Blue",
    "#fef6f9": "Rose White",
    "#d8e2dc": "Light Grayish Cyan",
    "#ff7f50": "Coral"
  }
);

const gameboyRetroTheme = new Themes(
  "GameBoy Retro",
  "#9bbc0f",
  "#8bac0f",
  "#0f380f",
  "#306230",
  "#ff0000",
  {
    "#9bbc0f": "Strong Yellow",
    "#8bac0f": "Dark Yellow",
    "#0f380f": "Phthalo Green",
    "#306230": "Mughal Green",
    "#ff0000": "Red"
  }
);

const solarizedLightTheme = new Themes(
  "Solarized Light",
  "#268bd2",
  "#2aa198",
  "#fdf6e3",
  "#eee8d5",
  "#d75f00",
  {
    "#268bd2": "Cyan Cornflower Blue",
    "#2aa198": "Dark Cyan",
    "#fdf6e3": "Old Lace",
    "#eee8d5": "Light Grayish Yellow",
    "#d75f00": "Dark Orange"
  }
);

export const themes = [
  myCalcTheme,
  iosTheme,
  nightModeTheme,
  monokaiDevTheme,
  matrixHackerTheme,
  pastelDreamTheme,
  gameboyRetroTheme,
  solarizedLightTheme,
];
