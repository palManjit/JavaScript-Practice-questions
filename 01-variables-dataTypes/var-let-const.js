/*
Q: Declare variables using var, let, and const. What’s the difference?

Explanation:
JavaScript provides three ways to declare variables:
1. var  → Function scoped (old way, before ES6)
2. let  → Block scoped (introduced in ES6)
3. const → Block scoped + cannot be reassigned
*/


// -------------------- var --------------------
var name = "manjit";

// var can be reassigned
name = "pal";

// var is function-scoped (not block-scoped)
// It can also be redeclared (which can cause bugs)


// -------------------- let --------------------
let a = 8;

// let can be reassigned
a = 10;

// let is block-scoped
// It cannot be redeclared in the same scope


// -------------------- const --------------------
const b = 9;

// const cannot be reassigned
// b = 7; ❌ This will throw an error

// const is also block-scoped


// -------------------- Output --------------------
console.log("var name:", name);
console.log("let a:", a);
console.log("const b:", b);
