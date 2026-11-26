describe('6-mock implementation', () => {
    test('test mock implementation', async () => {
        const myMockFn = jest.fn(cb => cb(null, true));
        myMockFn((err, val) => console.log(val));
        // > true
    })

    test('test mock implementation with file', async () => {
        jest.mock('./foo.ts')
        const foo = require('./foo.ts');

        foo.mockImplementationOnce(() => 42);
        foo()
    })

    test('test mock implementation with name', async () => {
        const myMockFn = jest.fn()
            .mockImplementationOnce(cb => cb(null, true))
            .mockImplementationOnce(cb => cb(null, false));

        myMockFn((err, val) => console.log(val));
        myMockFn((err, val) => console.log(val));
    })

    test('test mock implementation with name order', async () => {
        const myMockFn = jest
            .fn(() => 'default')
            .mockImplementationOnce(() => 'first call')
            .mockImplementationOnce(() => 'second call');

        console.log(myMockFn(), myMockFn(), myMockFn(), myMockFn());
    })
})
