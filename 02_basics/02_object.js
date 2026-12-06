// =====================================
// 1. CREATING AN OBJECT
// =====================================

// Object stores data in key-value pairs.

let student = {
    name: "Surya",
    age: 20,
    college: "RVITM",
    course: "CSE"
};

console.log(student);
// Output: { name: "Surya", age: 20, college: "RVITM", course: "CSE" }


// =====================================
// 2. ACCESSING OBJECT PROPERTIES
// =====================================

// 1. Dot notation - Access using the property name.

console.log(student.name); // Output: Surya
console.log(student.age);  // Output: 20


// 2. Bracket notation - Access using square brackets.

console.log(student["college"]); // Output: RVITM
console.log(student["course"]);  // Output: CSE


// =====================================
// 3. ADDING AND UPDATING PROPERTIES
// =====================================

// Adding a new property.

student.city = "Bangalore";

console.log(student.city); // Output: Bangalore


// Updating an existing property.

student.age = 21;

console.log(student.age); // Output: 21


// =====================================
// 4. DELETING OBJECT PROPERTIES
// =====================================

// delete - Removes a property from an object.

delete student.course;

console.log(student.course); // Output: undefined

console.log(student);
// Output: { name: "Surya", age: 21, college: "RVITM", city: "Bangalore" }


// =====================================
// 5. IMPORTANT OBJECT METHODS
// =====================================

let employee = {
    name: "Rahul",
    age: 25,
    salary: 50000
};


// 1. Object.keys() - Returns all property names as an array.

console.log(Object.keys(employee));
// Output: ["name", "age", "salary"]


// 2. Object.values() - Returns all property values as an array.

console.log(Object.values(employee));
// Output: ["Rahul", 25, 50000]


// 3. Object.entries() - Returns key-value pairs as nested arrays.

console.log(Object.entries(employee));
// Output: [["name", "Rahul"], ["age", 25], ["salary", 50000]]


// 4. Object.assign() - Copies properties into a target object.

let extraDetails = {
    city: "Bangalore"
};

Object.assign(employee, extraDetails);

console.log(employee.city); // Output: Bangalore


// 5. Object.hasOwn() - Checks whether an object has its own property.

console.log(Object.hasOwn(employee, "name")); // Output: true
console.log(Object.hasOwn(employee, "email")); // Output: false


// 6. Object.freeze() - Prevents adding, deleting, or changing properties.

let user = {
    username: "Surya",
    age: 20
};

Object.freeze(user);

user.age = 25; // This change will not happen.

console.log(user.age); // Output: 20


// 7. Object.seal() - Allows updating existing properties,
// but prevents adding or deleting properties.

let product = {
    name: "Laptop",
    price: 50000
};

Object.seal(product);

product.price = 45000; // Allowed
product.color = "Black"; // Not allowed
delete product.name; // Not allowed

console.log(product);
// Output: { name: "Laptop", price: 45000 }


// =====================================
// 6. NESTED OBJECTS
// =====================================

// An object inside another object is called a nested object.

let person = {
    name: "Surya",
    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
};

// Accessing nested object properties.

console.log(person.address.city);
// Output: Bangalore

console.log(person.address.state);
// Output: Karnataka


// =====================================
// 7. OBJECT DESTRUCTURING
// =====================================

// Extract properties from an object into variables.

let studentInfo = {
    name: "Surya",
    age: 20,
    branch: "CSE"
};

let { name, age, branch } = studentInfo;

console.log(name);   // Output: Surya
console.log(age);    // Output: 20
console.log(branch); // Output: CSE


// =====================================
// 8. SPREAD OPERATOR
// =====================================

// Copies properties from one object into another object.

let original = {
    name: "Surya",
    age: 20
};

let copied = { ...original };

console.log(copied);
// Output: { name: "Surya", age: 20 }

// Changing the copied object does not change the original
// for these top-level primitive properties.

copied.age = 25;

console.log(original.age); // Output: 20
console.log(copied.age);   // Output: 25


// =====================================
// 9. OBJECT METHODS (FUNCTION INSIDE OBJECT)
// =====================================

// A function inside an object is called a method.

let userProfile = {
    name: "Surya",
    greet: function() {
        return "Hello " + this.name;
    }
};

console.log(userProfile.greet());
// Output: Hello Surya

// this.name refers to the name property of userProfile.


// =====================================
// 10. OPTIONAL CHAINING
// =====================================

// ?. safely accesses a property that may not exist.
// It returns undefined instead of throwing an error.

let studentData = {
    name: "Surya"
};

console.log(studentData.address?.city);
// Output: undefined


// =====================================
// 11. IMPORTANT REVISION
// =====================================

// Object             = Stores key-value pairs
// Dot notation       = object.name
// Bracket notation   = object["name"]
// Add property       = object.city = "Bangalore"
// Update property    = object.age = 21
// Delete property    = delete object.age
// Object.keys()      = Returns property names
// Object.values()    = Returns property values
// Object.entries()   = Returns key-value pairs
// Object.assign()    = Copies properties
// Object.hasOwn()    = Checks own property
// Object.freeze()    = Prevents object changes
// Object.seal()      = Prevents adding/deleting properties
// Destructuring      = Extracts properties into variables
// Spread (...)       = Copies properties into a new object
// Optional chaining  = Safely accesses nested properties