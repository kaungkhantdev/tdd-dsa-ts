# Measuring Algorithms
- Time and Space Complexity
- Measuring with Order
- O stands for order of approximation 
- [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## Time Complexity
- Measuring Running time
- Measuring with input size since we got different time complexity based on input size small or hug.
- best case, average case, worst case
- [Take a look](https://leetcode.com/discuss/post/5750835/understanding-time-complexity-a-guide-fo-aqci/)

### Best Case
```
find linear - 10
[10,20,30] then O(1)
```
### Worst Case
```
find linear - 40
[10,20,30] then O(n) based on input size then O(n) since 40 is not found, so it need to find every array
```
### Common big-O orders of functions
- Measuring Worst Case
```
1. O(1) - constatns
2. O(n) - linear search since it need to search in every room
3. O(log(n)) - n > log(n)
4. O(2n) - linear 
5. O(n log n) - O(n) is faster than O(n log n)
6. O(n^2) - quadratic time
7. O(2^n) - exponential time, O(2^n) > O(n^2)
8. O(n!) – factorial Time
```

### Why use log
- Searching power
```
8 = 2^3
log(8) = 3 - it's log's base 2

n > log(n)
8 > log(n) 3
```

## Static Array vs Dynamic Array
- Static array is already defined length
- Dynamic array can add dynamic

```js
// pros - working with index, that's why fast
// cons - search is not good
let arr = new Array(10);
// add - O(1)
arr[4] = 10

// read - O(1)
console.log(arr[4])
```


## Space Complexity
- Measuring Memory

