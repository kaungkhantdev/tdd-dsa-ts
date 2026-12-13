import isSorted from "../3-is-sorted/is-sorted.ts";
import bubbleSort from "./bubble-sort.ts";
import generateRandomArray from "../generate-random-array.ts";

describe('bubble-sort', () => {
    test('base case', () => {
        let arr: number[] = []
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true)
    })

    test('single case', () => {
        let arr: number[] = [10]
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true)
    })

    test('single case', () => {
        let arr: number[] = [10, 2]
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true)
    })

    test('multiple case', () => {
        let arr: number[] = generateRandomArray(50)
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true)
    })

    const testCases: { items: number[] }[] = []
    for (let i = 0; i < 10; i++) {
        testCases.push({
            items: generateRandomArray(100)
        })
    }

    test.each(testCases)(
        'repeated test case',
        ({ items }) => {
            bubbleSort(items);
            expect(isSorted(items)).toEqual(true)
        }
    )
})