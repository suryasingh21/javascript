// =====================================
// 1. BASIC FUNCTION
// =====================================

// A function is a reusable block of code.

function greet() {
    console.log("Hello Surya!");
}

// Calling the function
greet();

// Output: Hello Surya!


// =====================================
// 2. FUNCTION WITH PARAMETERS
// =====================================

// Parameters receive values from function calls.

function welcome(name) {
    console.log("Welcome " + name);
}

welcome("Surya");

// Output: Welcome Surya


// =====================================
// 3. FUNCTION WITH MULTIPLE PARAMETERS
// =====================================

function add(a, b) {
    console.log(a + b);
}

add(10, 20);

// Output: 30


// =====================================
// 4. RETURN STATEMENT
// =====================================

// return sends a value back from the function.
// It also stops function execution.

function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);

// Output: 20


// =====================================
// 5. FUNCTION WITH DEFAULT PARAMETERS
// =====================================

// Default values are used when arguments are not provided.

function sayHello(name = "Guest") {
    console.log("Hello " + name);
}

sayHello("Surya"); // Output: Hello Surya
sayHello();        // Output: Hello Guest


// =====================================
// 6. FUNCTION EXPRESSION
// =====================================

// A function can be stored inside a variable.

const subtract = function(a, b) {
    return a - b;
};

console.log(subtract(20, 5));

// Output: 15


// =====================================
// 7. ARROW FUNCTION
// =====================================

// Arrow functions provide shorter syntax.

const square = (number) => {
    return number * number;
};

console.log(square(5));

// Output: 25


// Short arrow function:
// If there is one expression, return is automatic.

const cube = number => number * number * number;

console.log(cube(3));

// Output: 27


// =====================================
// 8. ANONYMOUS FUNCTION
// =====================================

// A function without a name is called an anonymous function.

setTimeout(function() {
    console.log("Hello after 2 seconds!");
}, 2000);

// Output after 2 seconds:
// Hello after 2 seconds!


// =====================================
// 9. CALLBACK FUNCTION
// =====================================

// A callback is a function passed as an argument
// to another function.

function calculate(a, b, operation) {
    return operation(a, b);
}

function addition(x, y) {
    return x + y;
}

console.log(calculate(10, 20, addition));

// Output: 30


// Using an arrow function as a callback.

console.log(calculate(10, 20, (x, y) => x * y));

// Output: 200


// =====================================
// 10. REST PARAMETERS
// =====================================

// Rest parameters collect multiple arguments into an array.
// Use ... before the parameter name.

function total(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(total(10, 20, 30));

// Output: 60

console.log(total(5, 5, 5, 5));

// Output: 20

// IMPORTANT:
// Rest parameters must be the last parameter.
// They collect all remaining arguments into an array.

function studentDetails(name, ...subjects) {
    console.log(name);
    console.log(subjects);
}

studentDetails("Surya", "HTML", "CSS", "JavaScript");

// Output:
// Surya
// ["HTML", "CSS", "JavaScript"]