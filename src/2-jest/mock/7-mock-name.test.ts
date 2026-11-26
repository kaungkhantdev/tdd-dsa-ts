describe("7 Mock name test", () => {
    test("test mock names", () => {
        const myMockFn = jest
            .fn()
            .mockReturnValue('default')
            .mockImplementation(scalar => 42 + scalar)
            .mockName('add42');
        myMockFn();
    })
})