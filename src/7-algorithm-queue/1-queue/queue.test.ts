import Queue from './queue';

describe('Queue', () => {
    test('test base queue add', () => {
        let queue = new Queue();
        queue.add(1);

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(1);
        expect(queue.size).toBe(1);
    })

    test('test multiple add', () => {
        let queue = new Queue();
        queue.add(1);
        queue.add(10);

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(1);
        expect(queue.size).toBe(2);
    })

    test('test 10 times', () => {
        let queue = new Queue();
        for (let i = 0; i < 10; i++) {
            queue.add(i);
        }

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(0);
        expect(queue.size).toBe(10);
    })

    test('test base queue remove', () => {
        let queue = new Queue();
        queue.add(1);

        expect(queue.remove()).toBe(1);
        expect(queue.size).toBe(0);
    })

    test('test multiple remove', () => {
        let queue = new Queue();
        queue.add(1);
        queue.add(10);

        expect(queue.remove()).toBe(1);
        expect(queue.remove()).toBe(10);
        expect(queue.isEmpty()).toBe(true);
        expect(queue.size).toBe(0);
    })

    test('test 10 times remove', () => {
        let queue = new Queue();
        for (let i = 0; i < 10; i++) {
            queue.add(i);
        }
        for (let i = 0; i < 10; i++) {
            expect(queue.remove()).toBe(i);
        }

        expect(queue.size).toBe(0);
    })

    test('test base queue remove when empty', () => {
        let queue = new Queue();

        expect(() => {
            queue.remove()
        }).toThrow('Empty queue');
    })

})