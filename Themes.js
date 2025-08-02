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

    _setTheme(oldBackgroundColor, oldOperatorButtonsColor, oldDigitsButtonsColor, oldBorderColor) {
        oldBackgroundColor = this.backgroundColor;
        oldOperatorButtonsColor = this.operatorButtonsColor;
        oldDigitsButtonsColor = this.digitsButtonsColor;
        oldBorderColor = this.borderColor;
    }
}

/* default theme */
let myCalcTheme = new Themes(
    "MyCalc Theme",
    "#ffdb58",
    "#fff",
    "#f0f0f0",
    "#8d8d8d"
)

let iosTheme = new Themes(
    "iOS Classic",
    "#f1a33c",
    "#505050",
    "#000",
    "#1c1c1c"
)

let nightModeTheme = new Themes(
    "Night Mode",
    "#8f93a2",
    "#2e2e2e",
    "#121212",
    "#2b2b2b"
)

let monokaiDevTheme = new Themes(
    "Monokai Dev",
    "#f92672",
    "#66d9ef",
    "#272822",
    "#75715e"
)

let matrixHackerTheme = new Themes(
    "Matrix Hacker",
    "#39ff14",
    "#0aff0a",
    "#000",
    "#006400"
)

let pastelDreamTheme = new Themes(
    "Pastel Dream",
    "ffc8dd",
    "#bde0fe",
    "#fef6f9",
    "#d8e2dc"
)

let gameboyRetroTheme = new Themes(
    "Gameboy Retro",
    "#9bbc0f",
    "#8bac0f",
    "#0f380f",
    "#306230"
)

let solarizedLightTheme = new Themes(
    "Solarized Light",
    "#268bd2",
    "#2aa198",
    "#fdf6e3",
    "#eee8d5"
)

let themes = [
    myCalcTheme, iosTheme, nightModeTheme, 
    monokaiDevTheme, matrixHackerTheme, pastelDreamTheme,
    gameboyRetroTheme, solarizedLightTheme
]

export { themes }; 