import isSorted from "../3-is-sorted/is-sorted";
import insertionSort from "./insertion-sort";
import generateRandomArray from "../generate-random-array.ts";

describe('insertion-sort', () => {
    test('base case', () => {
        let arr: number[] = [];
        insertionSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })

    test('single case', () => {
        let arr: number[] = [10];
        insertionSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })

    test('multiple case', () => {
        let arr: number[] = [10,2];
        insertionSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })

    test('multiple case many', () => {
        let arr: number[] = [1,5,2,10];
        insertionSort(arr);
        expect(isSorted(arr)).toEqual(true);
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
            insertionSort(items);
            expect(isSorted(items)).toEqual(true)
        }
    )
})