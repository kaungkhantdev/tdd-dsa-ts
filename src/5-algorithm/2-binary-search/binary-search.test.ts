import binarySearch from './binary-search';

describe('Binary Search', () => {
    test('base test', () => {
        expect(binarySearch([], 10)).toBe(-1);
    })

    test('single test', () => {
        expect(binarySearch([10], 10)).toBe(0);
        expect(binarySearch([20], 20)).toBe(0);
    })

    test('multiple test middle', () => {
        expect(binarySearch([10,20,30], 20)).toBe(1);
    })

    test('multiple test move left', () => {
        expect(binarySearch([10,20,30], 10)).toBe(0);
        expect(binarySearch([5,20,30], 5)).toBe(0);
    })

    test('multiple test move right', () => {
        expect(binarySearch([10,20,30], 30)).toBe(2);
        expect(binarySearch([10,20,50], 50)).toBe(2);
    })

    test('multiple test not found move left', () => {
        expect(binarySearch([10,20,30], 5)).toBe(-1);
    })

    test('multiple test not found move right', () => {
        expect(binarySearch([10,20,30], 35)).toBe(-1);
    })

    test('multiple test ', () => {
        expect(binarySearch([10,20], 10)).toBe(0);
        expect(binarySearch([10,20], 20)).toBe(1);
        expect(binarySearch([10,20,30,40,50,60,70], 20)).toBe(1);
        expect(binarySearch([10,20,30,40,50,60,70], 25)).toBe(-1);
        expect(binarySearch([10,20,30,40,50,60,70], 60)).toBe(5);
        expect(binarySearch([10,20,30,40,50,60,70], 50)).toBe(4);
        expect(binarySearch([10,20,30,40,50,60,70], 65)).toBe(-1);
    })
})