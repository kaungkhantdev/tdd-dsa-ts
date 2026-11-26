import { jest} from "@jest/globals";

describe("3 Mock ReturnValue test", () => {
    test("test returnValue", () => {
        const myMock = jest.fn();
        console.log(myMock);

        myMock
            .mockReturnValueOnce(10)
            .mockReturnValueOnce('x')
            .mockReturnValue(true);

        console.log(myMock(), myMock(), myMock(), myMock());
    })

    test("filter returnValue", () => {
        const filterTestFn = jest.fn();

        filterTestFn
            .mockReturnValueOnce(true)
            .mockReturnValueOnce(false);

        const result = [11,12].filter(num => filterTestFn(num));
        console.log(result);

        console.log(filterTestFn.mock.calls[0][0]);
        console.log(filterTestFn.mock.calls[1][0]);
    })
})