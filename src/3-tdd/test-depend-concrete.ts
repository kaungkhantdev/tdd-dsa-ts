
class Engine {}

// Concrete Class
class CarConcrete
{
    engine = new Engine();
}

// Solution: use Dependency Inversion
class Car
{
    engine: Engine;
    constructor(engine: Engine) {
        this.engine = engine;
    }
}