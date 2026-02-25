/*
Q: Write a program to check the type of a variable.

Explanation:
We use the 'typeof' operator in JavaScript to check the data type of a value.
Syntax:
    typeof value
*/


const name = "Manjit";     // string
const a = 5;               // number (integer)
const b = 8.5456786;       // number (decimal)
const c = undefined;       // undefined
const d = null;            // special value
const fail = true;         // boolean


console.log(typeof name);   // string
console.log(typeof a);      // number
console.log(typeof b);      // number
console.log(typeof c);      // undefined
console.log(typeof d);      // object  (⚠ Important)
console.log(typeof fail);   // boolean

