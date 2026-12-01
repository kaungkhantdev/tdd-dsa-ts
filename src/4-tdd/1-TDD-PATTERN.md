# TDD Pattern
- Test Behavior, Not implementation
- Public API are behavior, so test the public API

## Isolated Test
- Tests are isolated
- Tests are order independent

## Test List
- Write a list of all tests you know you will have to write
- Scenario 
  - case
  - positive
    - not empty , not full
  - negative
    - full
  - boundary
    - empty, full

## Test First
- Write test first

## Assert First
- Validate like using except
- Mean self-validation

## Test coverage
- Mean: it is through all line 
```js
function doSomething(a)
{
    if (a > 0) {}
    else {}
}

// this function need two test case at least, 
// so it full test coverage since it is through all line
```
- Important is test data including edge case
- Test should handle all possible inputs

## Evident Data
- Clear result data

## Red Bar Patterns
- RED, GREEN, REFRACTOR
- Pick minimal code first since not to be complicated, and easy to digest

## Regression Test
- Test all features

## Child Test
- Break down huge test with child test

## Mock test
- SUT - subject under test
- Isolated
- Mock Dependency like engine and car

## Green Bar Pattern
- Fake it till you make it
- To gain more test data