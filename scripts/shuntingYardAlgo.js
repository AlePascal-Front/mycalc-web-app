const Operator = {
	PLUS: "+",
	MINUS: "−",
	MULT: "×",
	DIV: "÷",
};

function checkPrecedence(currentOperator, topOperator) {
	let hasCurrLowerPrecedence = false;
	switch (currentOperator) {
		case Operator.PLUS:
		case Operator.MINUS:
			if (topOperator === Operator.MULT || topOperator === Operator.DIV) {
				hasCurrLowerPrecedence = true;
			}
			break;
		case Operator.MULT:
		case Operator.DIV:
			if (topOperator === Operator.MULT || topOperator === Operator.DIV) {
				hasCurrLowerPrecedence = false;
			}
			break;
	}
	return hasCurrLowerPrecedence;
}

export function shuntingYardAlgo(input) {
	const outputQueue = [];
	const operatorsStack = [];

	const operators = Object.values(Operator);
	const noSpacesInput = Array.from(input).filter((val) => val !== " ");
	for (let i = 0; i < noSpacesInput.length; i++) {
		let currentSymbol = noSpacesInput[i];
		if (!isNaN(currentSymbol)) {
			outputQueue.push(currentSymbol);
			continue;
		}

		if (currentSymbol === "(") {
			operatorsStack.push(currentSymbol);
			continue;
		}

		if (currentSymbol === ")") {
			let leftParenthesis;
			while (
				operatorsStack.length !== 0 &&
				operatorsStack[operatorsStack.length - 1] !== "("
			) {
				let topOperator = operatorsStack.pop();
				outputQueue.push(topOperator);

				if (operatorsStack[operatorsStack.length - 1] === "(") {
					leftParenthesis = operatorsStack[operatorsStack.length - 1];
				}
			}
			// missmatched parenthesis case
			if (leftParenthesis === undefined) return;
			continue;
		}

		if (operators.includes(currentSymbol)) {
			const currentOperator = currentSymbol;
			let topOperator =
				operatorsStack.length !== 0
					? operatorsStack[operatorsStack.length - 1]
					: undefined;
			while (
				topOperator !== undefined &&
				checkPrecedence(currentOperator, topOperator) &&
				topOperator !== "("
			) {
				topOperator = operatorsStack.pop();
				if (topOperator !== undefined) {
					outputQueue.push(topOperator);
				}
			}
			operatorsStack.push(currentOperator);
			continue;
		}
	}

	while (operatorsStack.length !== 0) {
		const topOperator = operatorsStack.pop();
		outputQueue.push(topOperator);
	}

	return executeReversePolishNotation(outputQueue.join(" "));
}

function executeReversePolishNotation(expression) {
	let stack = [];
	let expressionSplitted = expression.split(" ");
	let operators = Object.values(Operator);
	for (let i = 0; i < expressionSplitted.length; i++) {
		if (operators.includes(expressionSplitted[i])) {
			let operation = expressionSplitted[i];
			let b = parseInt(stack.pop());
			let a = parseInt(stack.pop());
			if (operation === Operator.PLUS) {
				stack.push(a + b);
				continue;
			}
			if (operation === Operator.MINUS) {
				stack.push(a - b);
				continue;
			}
			if (operation === Operator.DIV) {
				stack.push(a / b);
				continue;
			}
			if (operation === Operator.MULT) {
				stack.push(a * b);
				continue;
			}
		}
		else {
			stack.push(expressionSplitted[i]);
		}
	}
	console.assert(stack.length === 1, "Stack does not have length of one.");
	return stack[0];
}
