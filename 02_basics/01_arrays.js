// =====================================
// 1. CREATING ARRAYS
// =====================================

let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits);
// Output: ["Apple", "Banana", "Mango", "Orange"]

// Accessing elements using index (starts from 0).

console.log(fruits[0]); // Output: Apple
console.log(fruits[1]); // Output: Banana
console.log(fruits.length); // Output: 4


// =====================================
// 2. ADDING AND REMOVING ELEMENTS
// =====================================

let numbers = [10, 20, 30];

// 1. push() - Adds element at the END.
numbers.push(40);
console.log(numbers); // Output: [10, 20, 30, 40]

// 2. pop() - Removes the LAST element.
numbers.pop();
console.log(numbers); // Output: [10, 20, 30]

// 3. unshift() - Adds element at the BEGINNING.
numbers.unshift(5);
console.log(numbers); // Output: [5, 10, 20, 30]

// 4. shift() - Removes the FIRST element.
numbers.shift();
console.log(numbers); // Output: [10, 20, 30]


// =====================================
// 3. SEARCHING ARRAY ELEMENTS
// =====================================

let colors = ["Red", "Green", "Blue", "Green"];

// 5. indexOf() - Returns the first index.
console.log(colors.indexOf("Green")); // Output: 1

// 6. lastIndexOf() - Returns the last matching index.
console.log(colors.lastIndexOf("Green")); // Output: 3

// 7. includes() - Checks whether an element exists.
console.log(colors.includes("Blue")); // Output: true
console.log(colors.includes("Yellow")); // Output: false


// =====================================
// 4. ARRAY EXTRACTION AND CONVERSION
// =====================================

let animals = ["Dog", "Cat", "Lion", "Tiger"];

// 8. slice() - Extracts part of an array.
// Original array does NOT change.
// Ending index is excluded.

let selected = animals.slice(1, 3);

console.log(selected); // Output: ["Cat", "Lion"]
console.log(animals);  // Output: ["Dog", "Cat", "Lion", "Tiger"]


// 9. splice() - Adds, removes, or replaces elements.
// Original array CHANGES.

let subjects = ["Math", "English", "Science"];

subjects.splice(1, 1, "JavaScript");

console.log(subjects);
// Output: ["Math", "JavaScript", "Science"]


// 10. join() - Converts array into a string.

let words = ["JavaScript", "is", "awesome"];

console.log(words.join(" "));
// Output: "JavaScript is awesome"


// =====================================
// 5. OTHER USEFUL ARRAY METHODS
// =====================================

// 11. concat() - Combines two or more arrays.
// Returns a NEW array.

let boys = ["Rahul", "Aman"];
let girls = ["Priya", "Neha"];

let students = boys.concat(girls);

console.log(students);
// Output: ["Rahul", "Aman", "Priya", "Neha"]


// 12. Array.isArray() - Checks whether a value is an array.

console.log(Array.isArray([10, 20])); // Output: true
console.log(Array.isArray("Hello"));  // Output: false


// 13. flat() - Flattens nested arrays.

let nestedArray = [1, 2, [3, 4], [5, 6]];

console.log(nestedArray.flat());
// Output: [1, 2, 3, 4, 5, 6]


// 14. fill() - Fills array elements with a given value.
// Original array CHANGES.

let values = [1, 2, 3, 4];

values.fill(0, 1, 3);

console.log(values);
// Output: [1, 0, 0, 4]


// =====================================
// 6. REAL-WORLD EXAMPLES
// =====================================

// Example 1: Check if a student exists.

let studentList = ["Surya", "Rahul", "Aman"];

console.log(studentList.includes("Surya"));
// Output: true


// Example 2: Calculate total shopping bill.

let cart = [500, 200, 300];

let total = cart.reduce((sum, price) => sum + price, 0);

console.log(total);
// Output: 1000


// =====================================
// 7. IMPORTANT REVISION
// =====================================

// push()          = Add at the end
// pop()           = Remove from the end
// unshift()       = Add at the beginning
// shift()         = Remove from the beginning
// indexOf()       = Find first index
// lastIndexOf()   = Find last index
// includes()      = Check if element exists
// slice()         = Extract elements (original unchanged)
// splice()        = Add/remove/replace elements
// join()          = Convert array to string
// concat()        = Combine arrays
// Array.isArray() = Check whether value is an array
// flat()          = Flatten nested arrays
// fill()          = Fill array with a value