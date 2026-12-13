import isSorted from "./is-sorted.ts";

describe('isSorted', () => {
    test('should return true when sorted', () => {
        let arr = []
        for (let i = 0; i < 30; i++) {
            arr.push(Math.floor(Math.random() * 100))
        }
        console.log(arr)
        arr.sort((a, b) => a - b)
        console.log(arr)
        expect(isSorted(arr)).toBe(true)
    })
})