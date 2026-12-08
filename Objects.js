let studentData = {
  name: "John Doe",
  age: 20,  
  class: "12th Grade",
  subjects: ["Math", "Science", "English"],
  isEnrolled: true,    
}
console.log(studentData);

// Accessing properties
let student = {
  name: "Jane Smith",
  age: 22,
  class: "10th Grade",
  subjects: ["History", "Geography", "Art"],
  isEnrolled: false,    
}
console.log(student.name); // Accessing name property
console.log(student.age); // Accessing age property
console.log(student.class); // Accessing class property
console.log(student.subjects); // Accessing subjects property
console.log(student.isEnrolled); // Accessing isEnrolled property

//accessing with bracket notation
console.log(student["name"]); // Accessing name property
console.log(student["age"]); // Accessing age property
console.log(student["class"]); // Accessing class property
console.log(student["subjects"]); // Accessing subjects property
console.log(student["isEnrolled"]); // Accessing isEnrolled property


//naming conventions in javascript

// 1. Use camelCase or snake_case for property names (variable names) and function names. For example: firstName, lastName, calculateTotal.

// 2. Use PascalCase for class names. For example: Person, Car, Student.

// 3. Use UPPERCASE for constants. For example: MAX_VALUE, PI, API_KEY.

// 4. Avoid using special characters or spaces in names. Stick to letters, numbers, and underscores.

// 5. Be descriptive and meaningful with your names to improve code readability.


let phone = {
  brand: "Apple",
  model: "iPhone 13",
  color: "Black",
  storage: "128GB",
  isUnlocked: true,
}
console.log(phone);

// Accessing properties
console.log(phone.brand); // Accessing brand property
console.log(phone.model); // Accessing model property
console.log(phone.color); // Accessing color property
console.log(phone.storage); // Accessing storage property
console.log(phone.isUnlocked); // Accessing isUnlocked property

//accessing with bracket notation
console.log(phone["brand"]); // Accessing brand property
console.log(phone["model"]); // Accessing model property
console.log(phone["color"]); // Accessing color property
console.log(phone["storage"]); // Accessing storage property
console.log(phone["isUnlocked"]); // Accessing isUnlocked property    


//deleting a property from an object
let car = {
  make: "Toyota",
  model: "Camry",
  year: 2020,
  color: "Silver",
}
console.log(car);

// Deleting a property
delete car.color;
console.log(car); // The color property is removed from the object

//adding a new property to an object
let laptop = {
  brand: "Dell",
  model: "XPS 13",
  processor: "Intel Core i7",
}
console.log(laptop);

// Adding a new property
laptop.ram = "16GB";
console.log(laptop); // The ram property is added to the object 
//updating a property in an object
let book = {
  title: "The Great Gatsby",    
  author: "F. Scott Fitzgerald",
  year: 1925,
}
console.log(book);

// Updating a property
book.year = 1926;
console.log(book); // The year property is updated in the object  

//object destructuring
let person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  city: "New York",
}
console.log(person);




let employee = {
  name: "Alice Johnson",
  position: "Software Engineer",
  department: "IT",
  salary: 80000,
}
console.log(employee);

// Object destructuring
const { name, position, department, salary } = employee;
console.log(name); // Accessing name property
console.log(position); // Accessing position property
console.log(department); // Accessing department property
console.log(salary); // Accessing salary property 


const { name : employeeName, position : employeePosition, department : faculty, salary : wage } = employee;
console.log(employeeName); // Accessing name property
console.log(employeePosition);      
