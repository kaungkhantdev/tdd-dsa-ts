describe("Using Matchers test", () => {
    test("Two plus two is four", () => {
        expect(2 + 2).toBe(4);
    })

    test("Object Assignment", () => {
        const data = { one: 1 };
        data['two'] = 2;
        expect(data).toEqual({one: 1, two: 2});
    })

    test("Adding positive number is not zero", () => {
        for (let i = 1; i < 10; i++) {
            for (let j = 1; j < 10; j++) {
                expect( i + j ).not.toBe(0);
            }
        }
    })
})