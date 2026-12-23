import Stack from "../../6-algorithm-stack/1-stack/stack.ts";

type Precedence = {
    [index: string]: number
}
let precedence: Precedence = {
    '+': 1,
    '-': 1,
    '*': 2,
    '/': 2
}

function isSamePrecedence(op1:string, op2:string) {
    let prece1: number = precedence[op1];
    let prece2: number = precedence[op2];
    return prece1 === prece2;
}

function isHigherPrecedence(op1:string, op2:string) {
    let prece1: number = precedence[op1];
    let prece2: number = precedence[op2];
    return prece1 < prece2;
}

let operators =  ['+', '-', '*', '/']

export function isOperator(ch: string)
{
    return operators.includes(ch);
}

function isVariable(ch: string)
{
    return !isOperator(ch) && ch !== ')' && ch !== '(';
}

export default function toPostFix(infix: string) {
    let stack = new Stack<string>()
    let postFix: string = "";

    for (let i = 0; i < infix.length; i++) {
        let ch = infix.charAt(i);

        if (isVariable(ch)) {
            postFix += ch;
        }
        else if (isOperator(ch)) {
            if (stack.isEmpty())
            {
                stack.push(ch);
            }
            else if (isSamePrecedence(ch, stack.peek()))
            {
                while (isSamePrecedence(ch, stack.peek()))
                {
                    postFix += stack.pop();
                }
                stack.push(ch);
            }
            else if (isHigherPrecedence(ch, stack.peek()))
            {
                while (isHigherPrecedence(ch, stack.peek()))
                {
                    postFix += stack.pop();
                }
                stack.push(ch);
            }

            else
            {
                stack.push(ch);
            }
        }
        else if (ch == '(')
        {
            stack.push(ch);
        }
        else if (ch == ')')
        {
            while (stack.peek() != '(')
            {
                postFix += stack.pop();
            }
            stack.pop();
        }


    }

    console.log(stack.items);

    while (!stack.isEmpty()) {
        postFix += stack.pop();
    }

    return postFix;
}