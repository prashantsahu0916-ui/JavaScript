//##  Pure & Impure Functions

//###  Pure Function
//A **pure function** always gives the same output for the same input and does not modify anything outside its scope.

//```js
// Pure Function Example
function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5 (Same input → same output)

//###  Impure Function
//An **impure function** changes external variables or depends on them.

//```js
let count = 0;

function increase() {
  count++; // modifies external variable
  return count;
}

console.log(increase()); // 1
console.log(increase()); // 2 (Changes external state)
