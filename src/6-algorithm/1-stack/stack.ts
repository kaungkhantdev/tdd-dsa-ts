export default class Stack<T> {
    top = -1;
    items: T[] = [];

    get size() {
        return this.top + 1;
    }

    push(item: T) {
        this.items[++this.top] = item;
    }

    peek() {
        return this.items[this.top];
    }

    pop() {
        if (this.top == -1) {
            throw new Error('Cannot pop empty')
        } else {
            return this.items[this.top--];
        }
    }

    isEmpty() {
        return this.size === 0;
    }

}