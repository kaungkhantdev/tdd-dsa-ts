import toPostFix from "./post-fix-converter.ts";

describe('Infix postfix', () => {
    test('base case', () => {
        expect(toPostFix("A+B")).toEqual("AB+")
        expect(toPostFix("A-B")).toEqual("AB-")
    })

    test('test mixed operator precedence', () => {
        expect(toPostFix("A+B-C")).toEqual("AB+C-")
        expect(toPostFix("A-B+C")).toEqual("AB-C+")
        expect(toPostFix("A-B+C-D")).toEqual("AB-C+D-")
        expect(toPostFix("A/B*C")).toEqual("AB/C*")
        expect(toPostFix("A+B*C")).toEqual("ABC*+")
    })

    test('test mixed operator different precedence', () => {
        expect(toPostFix("A*B+C")).toEqual("AB*C+")
        expect(toPostFix("A+B*C")).toEqual("ABC*+")
        expect(toPostFix("A/B*C-D")).toEqual("AB/C*D-")
    })

    test('test parathesis', () => {
        expect(toPostFix("A*(B+C)")).toEqual("ABC+*")
        expect(toPostFix("A*(B/C)")).toEqual("ABC/*")
        expect(toPostFix("A+(B/C)")).toEqual("ABC/+")
        expect(toPostFix("A+(B-C*D)")).toEqual("ABCD*-+")
    })

    test('test nested parathesis', () => {
        expect(toPostFix("A*(B+(C-D))")).toEqual("ABCD-+*")
        expect(toPostFix("(A+B)*(C-D)")).toEqual("AB+CD-*")
    })
})