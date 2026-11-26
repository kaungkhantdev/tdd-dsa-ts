function showHello() {
    console.log('Setup Hello')
}
function hideHello() {
    console.log('Remove Hello')
}

describe("10 Setup test", () => {
    beforeEach(() => {
        showHello()
    })
    afterAll(() => {
        hideHello()
    })

    test('one plus one', () => {
        expect(1 + 1).toBe(2)
    })

    test('two plus one', () => {
        expect(2 + 1).toBe(3)
    })
})