import expEvaluation from "./exp-evaluation.ts";

describe("test evaluation", () => {
    test(" test evaluation", () => {
        expect(expEvaluation("A*(B+(C-D))")).toEqual(1);
    })
})