let firstOperand;
let operator;
let secondOperand;
let lastAnswer;
let state = 1;
let currentNum = "0";
let completeCalc = false;
let freshResult = false;
let decimalFlag = true;

const additionFunc = function add(a, b) {
    return a+b;
};

const subtractionFunc = function subtract(a, b) {
    return a-b;
};

const multiplicationFunc = function multiply(a, b) {
    return a*b;
};

const divisionFunc = function divide(a, b) {
    if (b === 0) {
        console.log("Really?");
        return 0;
    }
    else {
        return a/b;
    }
};

function negativeFunc(a) {
    if (a[0] === "-") {
        return a.slice(1);
    }
    else {
        if (a != "0") {
            return "-" + a;
        }
        else {
            return a;
        }
    }
};

function operate(a, b, func) {
    return func(a, b);
};

function roundNum(a) {
    return parseFloat(a.toFixed(10)).toString();
}

function cancelFunc() {
        operator = null;
        firstOperand = 0;
        secondOperand = 0;
        state = 1;
        currentNum = "0";
        completeCalc = false;
        calcScreen.textContent =  `${currentNum}`;
};

function answerFunc() {
    if (lastAnswer != null) {
        currentNum = String(lastAnswer);
    }
    if (currentNum.includes(".")) {
        decimalFlag = false;
    }
    return
};

function constructNum(a, b) {
    if (a.length < 20 && a == "0") {
        return b;
    }
    else if (a.length < 20 && a != "0") {
        return a+b;
    }
    else {
        console.log("could it be?")
        return a;
    }
};

const calcScreen = document.querySelector("div.calcDisplay");

const calcNums = document.querySelectorAll("#num");

calcNums.forEach(element => {
    element.addEventListener('click', function () {
        if (freshResult) {
            currentNum = "0";
            freshResult = false;
        }
        currentNum = constructNum(currentNum, element.textContent);
        calcScreen.textContent =  `${currentNum}`;
        completeCalc = true;
    })
});

const cancelButton = document.querySelector("#cancel");

cancelButton.addEventListener('click', cancelFunc);

const negativeButton = document.querySelector("#negate");

negativeButton.addEventListener('click', function () {
    currentNum = negativeFunc(currentNum);
    calcScreen.textContent =  `${currentNum}`;
});

const calcOperators = document.querySelectorAll("#operator");

calcOperators.forEach(element => {
    if (element.textContent == "=") {
        element.addEventListener('click', function () {
            if (operator != null && firstOperand != null && completeCalc) {
                secondOperand = parseFloat(currentNum);
                lastAnswer = operate(firstOperand, secondOperand, operator);
                currentNum = roundNum(lastAnswer);
                calcScreen.textContent =  `${currentNum}`;
                state = 1
                completeCalc = false;
                decimalFlag = true;
            }
        })
    }
    

    else {
        element.addEventListener('click', function () {
            let currOperator;
            if (element.textContent == "÷") {
                currOperator = divisionFunc;
            }
            else if (element.textContent == "x") {
                currOperator = multiplicationFunc;
            }
            else if (element.textContent == "-") {
                currOperator = subtractionFunc;
            }
            else if (element.textContent == "+") {
                currOperator = additionFunc;
            }

            if (state==1) {
                operator = currOperator;
                state = 2;
                firstOperand = parseFloat(currentNum);
                currentNum = "0";
                completeCalc = false;
                decimalFlag = true;
            }
            else {
                if (completeCalc) {
                    secondOperand = parseFloat(currentNum);
                    lastAnswer = operate(firstOperand, secondOperand, operator);
                    currentNum = roundNum(lastAnswer);
                    calcScreen.textContent =  `${currentNum}`;
                    firstOperand = parseFloat(currentNum);
                    state = 2
                    completeCalc = 0;
                    freshResult = true;
                    decimalFlag = true;
                }
            }
            operator = currOperator;
        })
    }

});

const decimalSelector = document.querySelector("#decimal");

decimalSelector.addEventListener('click', function () {
    if (decimalFlag && !(currentNum.includes("."))) {
        currentNum += ".";
        decimalFlag = false;
    }
    calcScreen.textContent = `${currentNum}`;
});

const backspaceSelector = document.querySelector('#backspace');

backspaceSelector.addEventListener('click', function () {
    let charErased = currentNum.slice(-1);
    if (charErased == ".") {
        decimalFlag = true;
        currentNum = currentNum.slice(0, (currentNum.length-1))
    }
    else if (currentNum.length < 2) {
        currentNum = "0"
    }
    else if (currentNum.length < 3 && currentNum[0] == "-") {
        currentNum = "0"
    }
    else {
        currentNum = currentNum.slice(0, (currentNum.length-1));
    }
    calcScreen.textContent = `${currentNum}`;
});

const answerButton = document.querySelector('#answer');

answerButton.addEventListener('click', function () {
    answerFunc();
    completeCalc = true;
    calcScreen.textContent = `${currentNum}`;
});
