import Stack from "./stack.ts";

describe('stack', () => {
    test('push empty', () => {
        let stack = new Stack();
        let size = stack.size;

        stack.push(10)
        expect(stack.size).toBe(size + 1);
        expect(stack.peek()).toBe(10);
    })

    test('push multiple', () => {
        let stack = new Stack();
        let size = stack.size;

        for (let i = 0; i < 10; i++) {
            stack.push(i);
            expect(stack.peek()).toBe(i);
        }

        expect(stack.size).toBe(10);
        expect(stack.peek()).toBe(9);
    })

    test('pop empty', () => {
        let stack = new Stack();

        expect(() => {
            stack.pop()
        }).toThrow('');
    })

    test('pop single', () => {
        let stack = new Stack();
        stack.push(10)

        let ele = stack.pop()
        let size = stack.size;

        expect(stack.size).toBe(0);
        expect(ele).toBe(10);
        expect(stack.peek()).toBe(undefined);

    })

    test('pop multiple', () => {
        let stack = new Stack<number>();

        for (let i = 0; i < 10; i++) {
            stack.push(i)
        }
        console.log(stack.size)
        for (let i = 0; i < 10; i++) {
            expect(stack.pop()).toBe(9 - i);
        }
    })

    test('test mixed behaviour', () => {
        let stack = new Stack();

        stack.push(10)
        stack.push(20)

        expect(stack.peek()).toBe(20)
        expect(stack.pop()).toBe(20)
        expect(stack.pop()).toBe(10)
        expect(stack.size).toBe(0)
        stack.push(30)
        expect(stack.peek()).toBe(30)
    })
})