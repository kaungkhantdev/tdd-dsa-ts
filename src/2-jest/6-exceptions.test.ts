function compileAndroidCode() {
    throw new Error('you are using the wrong JDK!');
}

describe("6 Exceptions test", () => {
    test('compiling android goes as expected', () => {
        expect(() => compileAndroidCode()).toThrow();
        expect(() => compileAndroidCode()).toThrow(Error);

        expect(() => compileAndroidCode()).toThrow('you are using the wrong JDK!');
        expect(() => compileAndroidCode()).toThrow(/JDK/);

        // expect(() => compileAndroidCode()).toThrow(/^you are using the wrong JDK$/); // Test fails
        expect(() => compileAndroidCode()).toThrow(/^you are using the wrong JDK!$/); // Test pass
    })
})