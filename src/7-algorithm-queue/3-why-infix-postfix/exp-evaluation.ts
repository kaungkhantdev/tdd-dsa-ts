import toPostFix, {isOperator} from "../3-Infix-postfix/post-fix-converter.ts";
import Stack from "../../6-algorithm-stack/1-stack/stack.ts";

type Variable = {
    [index: string]: number
}
let variables: Variable = {
    "A": 1,
    "B": 2,
    "C": 3,
    "D": 4,
    "E": 5,
    "F": 6,
}
// ABCD-+*
// A*(B+(C-D)) = 1

// stack
//     case variable
//         stack
//     case operator
//         stack pop  -> op 2
//         stack pop  -> op 1
//         operation
//             result stack

export default function expEvaluation(infix: string) {
    let postFix = toPostFix(infix);
    let stack = new Stack<number>();

    for (let i = 0; i < postFix.length; i++) {
        let ch = postFix.charAt(i);
        if (isOperator(ch)) {
            let op2 = stack.pop();
            let op1 = stack.pop();

            switch(ch)
            {
                case "+":
                    stack.push(op1 + op2);
                    break;
                case "-":
                    stack.push(op1 - op2);
                    break;
                case "*":
                    stack.push(op1 * op2);
                    break;
                case "/":
                    stack.push(op1 / op2);
                    break;
            }
        }
        else // variable
        {
            stack.push(variables[ch])
        }
    }
    return stack.pop();

}