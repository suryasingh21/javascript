// =====================================
// 1. GLOBAL SCOPE
// =====================================

// A variable declared outside a function or block
// has global scope (within its script/module environment).

let name = "Surya";

function greet() {
    console.log(name); // Output: Surya
}

greet();

console.log(name); // Output: Surya

// Global variables can be accessed from inside functions
// and blocks in the same scope.


// =====================================
// 2. FUNCTION SCOPE
// =====================================

// Variables declared with var, let, or const inside
// a function can only be accessed inside that function.

function studentDetails() {

    let age = 20;
    const college = "RVITM";
    var course = "CSE";

    console.log(age);     // Output: 20
    console.log(college); // Output: RVITM
    console.log(course);  // Output: CSE
}

studentDetails();

// console.log(age);     // Error: age is not defined
// console.log(college); // Error: college is not defined
// console.log(course);  // Error: course is not defined

// IMPORTANT:
// var, let, and const are all function-scoped
// when declared inside a function.


// =====================================
// 3. BLOCK SCOPE
// =====================================

// A block is written inside curly braces { }.
// let and const have block scope.
// var does NOT have block scope.

{
    let city = "Bangalore";
    const country = "India";
    var language = "JavaScript";

    console.log(city);     // Output: Bangalore
    console.log(country);  // Output: India
    console.log(language); // Output: JavaScript
}

// console.log(city);    // Error: city is not defined
// console.log(country); // Error: country is not defined

console.log(language); // Output: JavaScript

// IMPORTANT:
// let and const cannot be accessed outside the block.
// var can be accessed outside the block if it is in the same function/global scope.


// =====================================
// 4. SCOPE DIFFERENCE: var, let, const
// =====================================

// var - Function scoped.
if (true) {
    var a = 10;
}

console.log(a); // Output: 10


// let - Block scoped.
if (true) {
    let b = 20;
}

// console.log(b); // Error: b is not defined


// const - Block scoped.
if (true) {
    const c = 30;
}

// console.log(c); // Error: c is not defined


// =====================================
// 5. NESTED SCOPE
// =====================================

// An inner function can access variables
// from its outer function.

function outerFunction() {

    let outerName = "Surya";

    function innerFunction() {

        let innerName = "Rahul";

        console.log(outerName); // Output: Surya
        console.log(innerName); // Output: Rahul
    }

    innerFunction();

    // console.log(innerName);
    // Error: innerName is not accessible here.
}

outerFunction();


// =====================================
// 6. LEXICAL SCOPE
// =====================================

// Lexical scope means a function can access variables
// based on where it is written in the code.

let message = "Hello";

function outer() {

    let greeting = "Welcome";

    function inner() {
        console.log(message);  // Output: Hello
        console.log(greeting); // Output: Welcome
    }

    inner();
}

outer();


// =====================================
// 7. SCOPE CHAIN
// =====================================

// JavaScript searches for a variable in this order:
// 1. Current scope
// 2. Outer scope
// 3. Global scope

let country = "India";

function first() {

    let city = "Bangalore";

    function second() {

        let name = "Surya";

        console.log(name);    // Output: Surya
        console.log(city);    // Output: Bangalore
        console.log(country); // Output: India
    }

    second();
}

first();


// =====================================
// 8. VARIABLE SHADOWING
// =====================================

// When an inner scope declares a variable
// with the same name as an outer variable,
// the inner variable shadows the outer variable.

let username = "Surya";

function showUser() {

    let username = "Rahul";

    console.log(username); // Output: Rahul
}

showUser();

console.log(username); // Output: Surya


// =====================================
// 9. IMPORTANT REVISION
// =====================================

// Global Scope    = Accessible throughout its scope.
// Function Scope  = Accessible only inside the function.
// Block Scope     = Accessible only inside { }.
// Lexical Scope   = Scope depends on where code is written.
// Scope Chain     = Searches current, outer, then global scope.
// Shadowing       = Inner variable hides outer variable.

// var   = Function scoped
// let   = Block scoped
// const = Block scoped