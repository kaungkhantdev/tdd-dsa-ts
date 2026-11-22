class TestEngine
{
    start() {
        console.log("TestEngine started");
    }
}

class TestCar
{
    engine: TestEngine;
    constructor(engine: TestEngine) {
        this.engine = engine;
    }

    // use static: then can't override or mock
    // static start() {}
    start()
    {
        console.log("Starting");
        this.engine.start();
    }
}

describe("Without Mock", () => {
    test("Without test Car", () => {
        let started = false;
        class MockEngine extends TestEngine {
            start() {
                started = true;
                console.log("Mock TestEngine started");
            }
        }

        let engine = new MockEngine();
        let car = new TestCar(engine);
        car.start();

        expect(started).toBe(true);
    })
})
