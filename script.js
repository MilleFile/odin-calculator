let firstOperand = 0;
let operator;
let secondOperand = 0;

const additionFunc = function add(a, b) {
    return a+b;
}

const subtractionFunc = function subtract(a, b) {
    return a-b;
}

const multiplicationFunc = function multiply(a, b) {
    return a*b;
}

const divisionFunc = function divide(a, b) {
    return a/b;
}

function negativeFunc(a) {
    return a*(-1);
}

function operate(a, b, func) {
    return func(a, b);
}