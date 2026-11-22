# Untestable Code
- Read this Reference
- Use against those title 

## Make Your Own Dependencies
- check code ./test-untestabe.ts

## Heavy Duty Constructors
- hard to do unit test
- check ./test-heavy-duty.ts

## Depend on Concrete Classes
- check code ./test-depend-concrete.ts

## Conditional Slalom
- check code ./text-conditonal-slatom

## Depend on Large Context Objects
- check code ./test-depend-large-context

## Use Statics
- Statics, statics everywhere! 
- They put a great big crunch in testability. 
- They can't be mocked, and are a smell that you've got a method without a home

## Use More Statics
- check ./test-use-statics.test

## Use Global Flags
- Everyone can change value
- So, reduce using global

## Use Singletons Everywhere
- Singleton is using statics that's why, it should not use a lot
- check ./test-singleton
- Not easy testing

## Be Defensive - They're out to Get Your Code!
- Defensively assert about the state of parameters passed in methods, constructors, and mid-method.

## Use Primitives Wherever Possible
- Instead of using a "cookie object," pass in primitives and do all the parsing you need, every time you need a value

## Look for Everything You Need
- By Looking for things you are asserting your objects dominance as the object which knows where everything is

## Use static initializes
- Hard to doing mock

## Couple functional code directly to the external systems it depends on
- check ./test-couple-functional-code

## Mix Object Lifecycles
- kind of singleton, it should not use

## Side Effects are the Way to Go
- solution should use pure function

## Create Utility Classes and Functions/Methods
- mean god class, god function
- should not use since hard to test

## Create Managers and Controllers

## Do Complicated Creation Work in Objects

## Greenlight if-branches and switch statements

## Utils, Utils, Utils!

## Use "Refactoring" whenever you need to get away with something

## Reference:
- [How to Write 3v1L, Untestable Code](https://testing.googleblog.com/2008/07/how-to-write-3v1l-untestable-code.html)