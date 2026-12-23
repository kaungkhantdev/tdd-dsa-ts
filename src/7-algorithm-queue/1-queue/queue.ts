export default class Queue {
    noOfElement = 0;
    items: number[] = [];
    front = -1;
    rear = 0;

    add(item: number) {
        this.items[++this.front] = item;
        this.noOfElement++;
    }

    remove() {
        if (this.noOfElement > 0) {
            this.noOfElement--;
            return this.items[this.rear++]
        } else {
            throw new Error('Empty queue');
        }
    }

    isEmpty() {
        return this.noOfElement === 0;
    }

    peek() {
        return this.items[this.rear];
    }

    get size() {
        return this.noOfElement;
    }
}