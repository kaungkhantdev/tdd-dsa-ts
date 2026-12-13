import linearSearch from "./linear-search.ts";

// follow TDD Transformations
describe('LinearSearch', () => {
    test('base nil test', () => {
        expect(linearSearch([], 10)).toBe(-1);
    })

    test('base single test', () => {
        expect(linearSearch([10], 10)).toBe(0);
        expect(linearSearch([20], 20)).toBe(0);
    })

    test('base single negative test', () => {
        expect(linearSearch([20], 10)).toBe(-1);
    })

    test('multiple test', () => {
        expect(linearSearch([20, 10], 10)).toBe(1);
        expect(linearSearch([20, 10], 20)).toBe(0);
        expect(linearSearch([20, 10], 30)).toBe(-1);
    })
})