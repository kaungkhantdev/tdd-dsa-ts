import validDelimiter from './stack-delimiter'

describe('stack delimiter', () => {
    test('base case', () => {
        expect(validDelimiter('c[d]')).toBe(true);
        expect(validDelimiter('c[d')).toBe(false);
        expect(validDelimiter('cd]')).toBe(false);
    })

    test('complex case', () => {
        expect(validDelimiter('c[d[e]]')).toBe(true);
        expect(validDelimiter('c[d]e]')).toBe(false);
        expect(validDelimiter('cd]')).toBe(false);
    })

    test('mixed case', () => {
        expect(validDelimiter('a{b[c]d}e')).toBe(true);
        expect(validDelimiter('a{b[c]de')).toBe(false);
        expect(validDelimiter('a{b[c](c){d}d}e')).toBe(true);
        expect(validDelimiter('ab[c](c){d}d}e')).toBe(false);

    })


})