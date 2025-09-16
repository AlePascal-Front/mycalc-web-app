class Themes {
    constructor(themeName, operatorButtonsColor, digitsButtonsColor, backgroundColor, borderColor, cMap) {
        this.themeName = themeName;
        this.operatorButtonsColor = operatorButtonsColor;
        this.digitsButtonsColor = digitsButtonsColor;
        this.backgroundColor = backgroundColor;
        this.borderColor = borderColor;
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

    _getColorMap() {
        return this.colorMap;
    }

    _displayColors() {
        document.getElementById("op-bttns-color").value = this._getOperatorButtonsColor();
        document.getElementById("digit-bttns-color").value = this._getDigitsButtonsColor();
        document.getElementById("background-color").value = this._getBackgroundColor();
        document.getElementById("border-color").value = this._getBorderColor();
    }
}

/* default theme */
const myCalcTheme = new Themes(
    "MyCalc Theme",
    "#ffdb58ff",
    "#fff",
    "#f0f0f0",
    "#8d8d8d",
    {
        "#ffdb58ff" : "Mustard",
        "#fff" : "White",
        "#f0f0f0" : "Anti-Flash White",
        "#8d8d8d" : "Suva Grey"
    }
)

const iosTheme = new Themes(
    "iOS Classic",
    "#f1a33c",
    "#505050",
    "#000",
    "#1c1c1c",
    {
        "#f1a33c" : "Bright Orange",
        "#505050" : "Matterhorn",
        "#000" : "Black",
        "#1c1c1c" : "Eerie Black"
    }
)

const nightModeTheme = new Themes(
    "Night Mode",
    "#8f93a2",
    "#2e2e2e",
    "#121212",
    "#2b2b2b",
    {
        "#8f93a2" : "Dark Grayish Blue",
        "#2e2e2e" : "Dark Charcoal",
        "#121212" : "Chinese Black",
        "#2b2b2b" : "Charleston Green"
    }
)

const monokaiDevTheme = new Themes(
    "Monokai Dev",
    "#f92672",
    "#66d9ef",
    "#272822",
    "#75715e",
    {
        "#f92672" : "Bright Pink",
        "#66d9ef" : "Cyan",
        "#272822" : "Dark Yellow Olive",
        "#75715e" : "Dark Grayish Yellow"
    }
)

const matrixHackerTheme = new Themes(
    "Matrix Hacker",
    "#39ff14",
    "#0aff0a",
    "#000",
    "#006400",
    {
        "#39ff14" : "Neon Green",
        "#0aff0a" : "Vivid Lime Green",
        "#000" : "Black",
        "#006400" : "Dark Green"
    }
)

const pastelDreamTheme = new Themes(
    "Pastel Dream",
    "ffc8dd",
    "#bde0fe",
    "#fef6f9",
    "#d8e2dc",
    {
        "#ffc8dd" : "Pale Pink",
        "#bde0fe" : "Soft Blue",
        "#fef6f9" : "Rose White",
        "#d8e2dc" : "Light Grayish Cyan"
    }
)

const gameboyRetroTheme = new Themes(
    "Gameboy Retro",
    "#9bbc0f",
    "#8bac0f",
    "#0f380f",
    "#306230",
    {
        "#9bbc0f" : "Strong Yellow",
        "#8bac0f" : "Dark Yellow",
        "#0f380f" : "Phthalo Green",
        "#306230" : "Mughal Green"
    }
)

const solarizedLightTheme = new Themes(
    "Solarized Light",
    "#268bd2",
    "#2aa198",
    "#fdf6e3",
    "#eee8d5",
    {
        "#268bd2" : "Cyan Cornflower Blue",
        "#2aa198" : "Dark Cyan",
        "#fdf6e3" : "Old Lace",
        "#eee8d5" : "Light Grayish Yellow"
    }
)

export const themes = [
    myCalcTheme, iosTheme, nightModeTheme, 
    monokaiDevTheme, matrixHackerTheme, pastelDreamTheme,
    gameboyRetroTheme, solarizedLightTheme
]