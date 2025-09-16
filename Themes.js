class Themes {
    constructor(themeName, operatorButtonsColor, digitsButtonsColor, backgroundColor, borderColor) {
        this.themeName = themeName;
        this.operatorButtonsColor = operatorButtonsColor;
        this.digitsButtonsColor = digitsButtonsColor;
        this.backgroundColor = backgroundColor;
        this.borderColor = borderColor;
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
    "#8d8d8d"
)

const iosTheme = new Themes(
    "iOS Classic",
    "#f1a33c",
    "#505050",
    "#000",
    "#1c1c1c"
)

const nightModeTheme = new Themes(
    "Night Mode",
    "#8f93a2",
    "#2e2e2e",
    "#121212",
    "#2b2b2b"
)

const monokaiDevTheme = new Themes(
    "Monokai Dev",
    "#f92672",
    "#66d9ef",
    "#272822",
    "#75715e"
)

const matrixHackerTheme = new Themes(
    "Matrix Hacker",
    "#39ff14",
    "#0aff0a",
    "#000",
    "#006400"
)

const pastelDreamTheme = new Themes(
    "Pastel Dream",
    "ffc8dd",
    "#bde0fe",
    "#fef6f9",
    "#d8e2dc"
)

const gameboyRetroTheme = new Themes(
    "Gameboy Retro",
    "#9bbc0f",
    "#8bac0f",
    "#0f380f",
    "#306230"
)

const solarizedLightTheme = new Themes(
    "Solarized Light",
    "#268bd2",
    "#2aa198",
    "#fdf6e3",
    "#eee8d5"
)

export const themes = [
    myCalcTheme, iosTheme, nightModeTheme, 
    monokaiDevTheme, matrixHackerTheme, pastelDreamTheme,
    gameboyRetroTheme, solarizedLightTheme
]