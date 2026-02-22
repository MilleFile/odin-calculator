let firstOperand = 0;
let operator;
let secondOperand;
let lastAnswer = 0;

let currentNum = "";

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
    return a/b;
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

// function addDecimal(a) {
//     to be completed
//     return;
// };

// to be added
// function percentFunc(a) {
//     if (a != "0") {
//     }
// }

function cancelFunc() {
        operator = undefined;
        firstOperand = 0;
        secondOperand = 0;
        currentNum = "0";
        calcScreen.textContent =  `${currentNum}`;
};

function constructNum(a, b) {
    if (a.length < 19 && a == "0") {
        return b;
    }
    else if (a.length < 19 && a != "0") {
        return a+b;
    }
    else {
        return a;
    }
};

const calcScreen = document.querySelector("div.calcDisplay");

const calcNums = document.querySelectorAll("#num");

calcNums.forEach(element => {
    element.addEventListener('click', function () {
        currentNum = constructNum(currentNum, element.textContent);
        calcScreen.textContent =  `${currentNum}`;
    })
});

const cancelButton = document.querySelector("#cancel");

cancelButton.addEventListener('click', cancelFunc);

const negativeButton = document.querySelector("#negate");

negativeButton.addEventListener('click', function () {
    currentNum = negativeFunc(currentNum);
    calcScreen.textContent =  `${currentNum}`;
});


