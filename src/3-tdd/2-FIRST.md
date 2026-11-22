# FIRST Principle

## First
- Fast testing
- Tests should be as fast as possible

## Isolate
- Isolated test
- Do not dependence each other
- Tests should not depend on one another
```aiignore
 # do not fragile
 test2()
    register
    login
    unregister
```
### Repeatable
- Tests should run in every environment 
- And, most importantly, their results should be the same on each of them

### Self-Validating
- Each of your tests should be able to auto-detect if it passed or not

### Timely/Thorough
- Timely and state that tests should be written in the correct time—for TDD it means while writing a production code. 
- This should force you to write a cleaner and more testable code. 
- Additionally, they claim that writing tests after your production code can lead to a more dirty and less testable code


### Reference:
- [FIRST Principles as Solid Rules for Tests](https://dzone.com/articles/first-principles-solid-rules-for-tests)