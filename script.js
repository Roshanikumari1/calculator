const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

let memory = 0;
let isDegree = true;

/* =========================
   BASIC FUNCTIONS
========================= */

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value =
    display.value.slice(0,-1);
}

/* =========================
   CALCULATE
========================= */

function calculate(){

    try{

        let expression =
        display.value;

        let result =
        eval(expression);

        saveHistory(
        expression,
        result
        );

        display.value = result;

    }

    catch{

        display.value = "Error";

    }

}

/* =========================
   CONSTANTS
========================= */

function appendPi(){

    display.value += Math.PI;

}

function appendE(){

    display.value += Math.E;

}

/* =========================
   POWER FUNCTIONS
========================= */

function square(){

    try{

        display.value =
        Math.pow(
        eval(display.value),
        2
        );

    }
    catch{

        display.value = "Error";

    }

}

function cube(){

    try{

        display.value =
        Math.pow(
        eval(display.value),
        3
        );

    }
    catch{

        display.value = "Error";

    }

}

function power(){

    let exponent =
    prompt(
    "Enter Power"
    );

    if(exponent===null)
    return;

    try{

        display.value =
        Math.pow(
        eval(display.value),
        Number(exponent)
        );

    }
    catch{

        display.value = "Error";

    }

}

/* =========================
   ROOT FUNCTIONS
========================= */

function squareRoot(){

    try{

        display.value =
        Math.sqrt(
        eval(display.value)
        );

    }
    catch{

        display.value = "Error";

    }

}

function cubeRoot(){

    try{

        display.value =
        Math.cbrt(
        eval(display.value)
        );

    }
    catch{

        display.value = "Error";

    }

}

/* =========================
   RECIPROCAL
========================= */

function reciprocal(){

    try{

        display.value =
        1 /
        eval(display.value);

    }
    catch{

        display.value = "Error";

    }

}

/* =========================
   FACTORIAL
========================= */

function factorial(){

    try{

        let num =
        parseInt(
        eval(display.value)
        );

        if(num < 0){

            display.value =
            "Error";

            return;

        }

        let result = 1;

        for(
            let i=2;
            i<=num;
            i++
        ){

            result *= i;

        }

        display.value =
        result;

    }

    catch{

        display.value =
        "Error";

    }

}

/* =========================
   ABSOLUTE VALUE
========================= */

function absValue(){

    try{

        display.value =
        Math.abs(
        eval(display.value)
        );

    }

    catch{

        display.value =
        "Error";

    }

}

/* =========================
   RANDOM NUMBER
========================= */

function randomValue(){

    display.value =
    Math.random()
    .toFixed(6);

}

/* =========================
   MEMORY FUNCTIONS
========================= */

function memoryStore(){

    try{

        memory =
        Number(
        eval(display.value)
        );

    }

    catch{}

}

function memoryRecall(){

    display.value +=
    memory;

}

function memoryClear(){

    memory = 0;

}

function memoryAdd(){

    try{

        memory +=
        Number(
        eval(display.value)
        );

    }

    catch{}

}

function memorySubtract(){

    try{

        memory -=
        Number(
        eval(display.value)
        );

    }

    catch{}

}

/* =========================
   DEG / RAD MODE
========================= */

function setDegree(){

    isDegree = true;

    document
    .getElementById("degBtn")
    .classList.add("active");

    document
    .getElementById("radBtn")
    .classList.remove("active");

}

function setRadian(){

    isDegree = false;

    document
    .getElementById("radBtn")
    .classList.add("active");

    document
    .getElementById("degBtn")
    .classList.remove("active");

}

/* =========================
   HISTORY
========================= */

function saveHistory(
expression,
result
){

    let history =
    JSON.parse(
    localStorage
    .getItem(
    "calculatorHistory"
    )
    ) || [];

    history.unshift(
    expression +
    " = " +
    result
    );

    localStorage.setItem(
    "calculatorHistory",
    JSON.stringify(history)
    );

    loadHistory();

}

function loadHistory(){

    let history =
    JSON.parse(
    localStorage
    .getItem(
    "calculatorHistory"
    )
    ) || [];

    historyList.innerHTML =
    "";

    history.forEach(item=>{

        let p =
        document.createElement(
        "p"
        );

        p.innerText =
        item;

        historyList
        .appendChild(p);

    });

}

function clearHistory(){

    localStorage.removeItem(
    "calculatorHistory"
    );

    loadHistory();

}

function toggleHistory(){

    document
    .getElementById(
    "historyPanel"
    )
    .classList
    .toggle("show");

}

/* =========================
   LOAD HISTORY
========================= */

loadHistory();

/* =========================
   TAB FUNCTIONS
========================= */

function showCalculator(){

    document.getElementById(
    "calculatorSection"
    ).style.display = "block";

    document.getElementById(
    "converterSection"
    ).style.display = "none";

    document.getElementById(
    "calcTab"
    ).classList.add("active");

    document.getElementById(
    "convertTab"
    ).classList.remove("active");

}

function showConverter(){

    document.getElementById(
    "calculatorSection"
    ).style.display = "none";

    document.getElementById(
    "converterSection"
    ).style.display = "block";

    document.getElementById(
    "convertTab"
    ).classList.add("active");

    document.getElementById(
    "calcTab"
    ).classList.remove("active");

}

/* =========================
   UNIT CONVERTER
========================= */

function convertValue(){

    const type =
    document.getElementById(
    "converterType"
    ).value;

    const value =
    parseFloat(
    document.getElementById(
    "converterInput"
    ).value
    );

    const result =
    document.getElementById(
    "converterResult"
    );

    if(isNaN(value)){

        result.innerHTML =
        "Enter a valid number";

        return;
    }

    let output;

    switch(type){

        case "cmToM":
            output = value / 100;
            break;

        case "mToCm":
            output = value * 100;
            break;

        case "mToKm":
            output = value / 1000;
            break;

        case "kmToM":
            output = value * 1000;
            break;

        case "gToKg":
            output = value / 1000;
            break;

        case "kgToG":
            output = value * 1000;
            break;

        case "kgToTon":
            output = value / 1000;
            break;

        case "tonToKg":
            output = value * 1000;
            break;

        case "cToF":
            output = (value * 9/5) + 32;
            break;

        case "fToC":
            output = (value - 32) * 5/9;
            break;

        case "cToK":
            output = value + 273.15;
            break;

        case "kToC":
            output = value - 273.15;
            break;

        default:
            output = value;

    }

    result.innerHTML =
    "Result: " + output;

}