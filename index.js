console.log ("HELLO WORLD")
var container = "JSS CLASS";
let myName = "Esther";
const age = 25;
console.log(container);
console.log(myName);
console.log(age);



//Arithmetic operators
let x = 25;
let y = 4;
console.log(x+y)
console.log(x-y)
console.log(x*y)
console.log(x/y)
console.log(x%y)


//Comparison operators
console.log(x==y)
console.log(x!=y)
console.log(x>y)
console.log(x<y)
console.log(x>=y)
console.log(x<=y)


//Logical operators

let hasId = true;
let userAge = 30;

console.log(hasId && userAge >= 18) // true
console.log(hasId || userAge < 18) // true
console.log(!hasId) // false


//Assigment operators
let a = 10;
let b = 5;
a += b; // a = a + b
console.log(a); // 15

a -= b; // a = a - b
console.log(a); // 10

a *= b; // a = a * b
console.log(a); // 50                           

a /= b; // a = a / b
console.log(a); // 10

a %= b; // a = a % b
console.log(a); // 0    

a **= b; // a = a ** b
console.log(a); // 0        

a++; // a = a + 1
console.log(a); // 1

a--; // a = a - 1
console.log(a); // 0

let name = "Temitope";
let hisAge = 28;
let isEmployed = true;
let skills = ["JavaScript", "SQL", "Python"];
let user = {
    firstName: "Temitope",
    role: "Product Manager"
};


// Displaying the values of the variables in different data types
console.log(name);
console.log(age);
console.log(isEmployed);
console.log(skills);
console.log(user);

//arithmetic operators
let num1=10;
let num2=3;

console.log(num1+num2);
console.log(num1-num2);
console.log(num1*num2);
console.log(num1/num2);
console.log(num1%num2);
console.log(num1++);
console.log(num2--);

//data types
let myString = "Hello, World!";
let myNumber = 42;
let myBoolean = true;
let myArray = [1, 2, 3, 4, 5];
let myObject = { name: "Alice", age: 30 };

console.log(typeof myString); // string
console.log(typeof myNumber); // number
console.log(typeof myBoolean); // boolean
console.log(typeof myArray); // object
console.log(typeof myObject); // object

// Conditional statements
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

// Loops
for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}

let j = 0;
while (j < skills.length) {
    console.log(skills[j]);
    j++;
}   


//data structures
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]); // apple
console.log(fruits[1]); // banana
console.log(fruits[2]); // cherry

let person = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log(person.name); // John
console.log(person.age); // 30
console.log(person.city); // New York   

/* Explain the difference between var, let, and const in JavaScript. Provide examples of when to use each one.
In JavaScript, `var`, `let`, and `const` are used to declare variables, but they have different scopes and behaviors.

/*1. **var**:
   - Scope: Function-scoped. This means that a variable declared with `var` is accessible throughout the entire function in which it is declared.
   - Hoisting: Variables declared with `var` are hoisted to the top of their scope, meaning they can be used before they are declared (though they will be `undefined` until the declaration is reached).
   - Use Case: Use `var` when you need a variable that is function-scoped and you don't mind it being hoisted. However, it's generally recommended to avoid using `var` in modern JavaScript due to its quirks.

   Example:
   ```javascript
   function exampleVar() {
       console.log(x); // undefined (hoisted)
       var x = 10;
       console.log(x); // 10
   }
   
   
   2.**let**:
   - Scope: Block-scoped. This means that a variable declared with `let` is only accessible within the block (e.g., inside a loop or an if statement) in which it is declared.
   - Hoisting: Variables declared with `let` are hoisted but not initialized, so they cannot be accessed before their declaration (this will result in a ReferenceError).
   - Use Case: Use `let` when you need a variable that can change its value and should be limited to a specific block of code.

   Example:
   ```javascript
   function exampleLet() {
       if (true) {
           let y = 20;
           console.log(y); // 20
       }
       // console.log(y); // ReferenceError: y is not defined
   }
   ```      

   3. **const**:
   - Scope: Block-scoped, similar to `let`.
   - Hoisting: Variables declared with `const` are also hoisted but not initialized, so they cannot be accessed before their declaration.
   - Immutability: A variable declared with `const` cannot be reassigned. However, if the variable is an object or array, its properties or elements can still be modified.
   - Use Case: Use `const` when you want to declare a variable that should not be reassigned after its initial value is set.

   Example:
   ```javascript
   function exampleConst() {
       const z = 30;
       console.log(z); // 30
       // z = 40; // TypeError: Assignment to constant variable.
       
       const arr = [1, 2, 3];
       arr.push(4);                 
         console.log(arr); // [1, 2, 3, 4] (allowed)            
    }
*/
