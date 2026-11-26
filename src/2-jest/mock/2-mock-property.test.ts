import { jest } from '@jest/globals';
describe("2 Mock property", () => {
    test("test mock property", () => {
        const myMock1 = jest.fn();
        const a = new myMock1();
        console.log(myMock1.mock.instances);
    })

    test("test mock contexts", () => {
        const myMock2 = jest.fn();
        const b = {};
        const bound = myMock2.bind(b);
        bound();
        console.log(myMock2.mock.contexts);
    })
})
