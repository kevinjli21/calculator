let output = document.getElementById("output");


function changeOutput(value) {
    let currentOutput = output.innerText;
    if (value === '+' || value === '-' || value === '*' || value === '/') {
        let lastChar = currentOutput[currentOutput.length - 1];
        if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/') {
            output.innerText = currentOutput.slice(0, -1) + value;
        } else {
            output.innerText += value;
        }
    } else if (output.innerText === "0" || currentOutput === "NaN") {
        output.innerText = value;
    } else {
        output.innerText += value;
    }
} 

function clearOutput() {
    output.innerText = "0";
}

function calculateResult() {
    let operators = [];
    let numbers = [];
    let expression = output.innerText;
    let num = "";
    let i = 0;
    while (i < expression.length) {
        if (expression[i] == '+' || expression[i] == '-' || expression[i] == '*' || expression[i] == '/') {
            if (num !== "") {
            numbers.push(parseFloat(num));
            num = "";
            }
            if (operators.length > 0) {
                let topOp = operators[operators.length - 1]
                while (operators.length > 0 && ((topOp == '*' || topOp == '/') || (expression[i] == '+' || expression[i] == '-'))) {
            
                    let right = numbers.pop();
                    let left = numbers.pop();
                    let op = operators.pop();
                    let result = 0;
                    switch (op) {
                        case '+':
                            result = left + right;
                            break;
                        case '-':
                            result = left - right;
                            break;
                        case '*':
                            result = left * right;
                            break;
                        case '/':
                            result = left / right;
                            break;
                    }
                    numbers.push(result);
                    topOp = operators[operators.length - 1];
                }
            }
            operators.push(expression[i]);
        } else {
            num += expression[i];
        }
        i++;
    }
    if (num !== "") {
        numbers.push(parseFloat(num));
    }   
    while (operators.length > 0) {
        let right = numbers.pop();
        let left = numbers.pop();
        let op = operators.pop();
        let result = 0;
        switch (op) {
            case '+':
                result = left + right;
                break;
            case '-':
                result = left - right;
                break;
            case '*':
                result = left * right;
                break;
            case '/':
                result = left / right;
                break;
        }
        numbers.push(result);
    }
    output.innerText = numbers.pop();
    console.log(output.innerText);
}