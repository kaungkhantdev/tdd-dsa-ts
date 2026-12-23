import Stack from "../1-stack/stack.ts";

let opening: string[] = ['[', '{', '(']
let closing: string[] = [']', '}', ')']


function isOpening(ch: string) {
    return opening.includes(ch);
}

function isClosing(ch: string) {
    return closing.includes(ch);
}

export default function validDelimiter(input: string) {
    let stack = new Stack<string>();

    for (let i = 0; i < input.length; i++) {
        let ch = input[i];
        if (isOpening(ch)) {
            stack.push(ch);
        } else if (isClosing(ch)) {
            if (stack.isEmpty()) return false;
            else {
                let openingCh = stack.pop();
                let openingIndex = opening.indexOf(openingCh);
                let closingIndex = closing.indexOf(ch);
                if (closingIndex !== openingIndex) {
                    return false;
                }
            }

        }
    }
    console.log('last case',stack.size);
    return stack.isEmpty();
}