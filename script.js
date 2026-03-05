let firstOperand;
let operator;
let secondOperand;
let lastAnswer;
let state = 1;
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
    if (b === 0n) {
        console.log("Really?");
        return 0n;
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
        operator = "yeah";
        firstOperand = 0;
        secondOperand = 0;
        state = 1;
        currentNum = "0";
        calcScreen.textContent =  `${currentNum}`;
};

function answerFunc() {
    currentNum = str(lastAnswer);
}

function constructNum(a, b) {
    if (a.length < 19 && a == "0") {
        return b;
    }
    else if (a.length < 19 && a != "0") {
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
        console.log(element.textContent);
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

const calcOperators = document.querySelectorAll("#operator");

calcOperators.forEach(element => {
    if (element.textContent == "=") {
        element.addEventListener('click', function () {
            if (operator != null && firstOperand != null) {
                secondOperand = BigInt(currentNum);
                lastAnswer = operate(firstOperand, secondOperand, operator);
                console.log(operator);
                currentNum = lastAnswer;
                calcScreen.textContent =  `${currentNum}`;
                state = 1
            }
            else {
                console.log("YEP")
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
                firstOperand = BigInt(currentNum);
                currentNum = "0";
            }
            else {
                secondOperand = BigInt(currentNum);
                lastAnswer = operate(firstOperand, secondOperand, operator);
                currentNum = lastAnswer;
                calcScreen.textContent =  `${currentNum}`;
                console.log("now set");
                state = 1
            }
        })
    }

})
