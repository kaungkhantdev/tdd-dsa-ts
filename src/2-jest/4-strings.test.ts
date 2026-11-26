describe("4 String test", () => {
    test("There is no I in team", () => {
        expect('team').not.toMatch(/I/);
    })

    test('There is no "stop" in Christoph', () => {
        expect('Christoph').toMatch(/stop/);
    })
})