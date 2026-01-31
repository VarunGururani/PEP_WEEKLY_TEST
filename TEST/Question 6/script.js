// console.log(a);
// console.log(b);
// var a = 10;
// let b = 20;
// function test() {
//   console.log(c);
//   var c = 30;
// }
// test();

// This problem is a classic demonstration of Hoisting and the Temporal Dead Zone (TDZ) in JavaScript.
// When you run this code, it will not complete because it hits a "ReferenceError" early on. Here is the sequence:

// undefined (from console.log(a))

// Uncaught ReferenceError: Cannot access 'b' before initialization (at console.log(b))

// The rest of the code (the assignments and the function call) will not execute because the error on the second line stops the script.

// Why a prints undefined?
// This is due to Var Hoisting. When JavaScript compiles your code, it moves the declaration of var a to the top of its scope but leaves the assignment (= 10) where it is. To the browser, it looks like this:
// Why b throws an error?
// Variables declared with let and const are also hoisted, but they are placed in a Temporal Dead Zone (TDZ). They exist in memory, but you are strictly forbidden from touching them until the code execution reaches the line where they are defined. Accessing them early results in a ReferenceError.

// Why c is undefined inside the function?
// The variable c is subject to Function-Level Hoisting. Just like a in the global scope, var c is hoisted to the top of the test() function. Inside the function, c is known to exist, but the value 30 hasn't been assigned to it yet when the console.log(c) runs.
// The error is caused by: console.log(b);

// In JavaScript, a ReferenceError is a "blocking" error. Unlike some other languages that might skip a bad line, JavaScript will stop the entire execution thread here.

// 1. Initialize variables before logging

// Correct code
var a = 10;
let b = 20;

console.log(a); // Output: 10
console.log(b); // Output: 20

function test() {
    // 2. Initialize c before logging inside the function
    var c = 30;
    console.log(c); // Output: 30
}

test();
