//A function is a block of resuable code that carries  out an action

//function with parameters
function add (){
    let a = 10;
    let b = 20;
    let sum = a + b;
    console.log(sum);
}
add(); //calling the function

//function with parameters
function add2 (a, b){
    let c = a + b;
    console.log(c);
}
add2(10, 20); //calling the function with arguments
add2(30, 40); //calling the function with arguments


function displayName(name){
    console.log(`My name is ${name}`);
}
displayName("Temitope");
displayName("Zink");    
displayName("Trump");


function multiply(x, y){
    let z = x * y;
    console.log(z);
}
multiply(5, 10);
multiply(3, 7);     

function divide(x, y){
    let z = x / y;
    console.log(z);
}
divide(10, 2);
divide(20, 4);

function subtract(x, y){
    let z = x - y;
    console.log(z);
}
subtract(10, 5);
subtract(20, 10);

function modulus(x, y){
    let z = x % y;
    console.log(z);
}
modulus(10, 3); 
modulus(20, 6);



//return statement
function greet(name){
    return `Hello, ${name}!`;
}
let greeting = greet("Temitope");
console.log(greeting);

let greeting2 = greet("Zink");
console.log(greeting2);       



function greet2(name){
    return `Hi, ${name}!`;
}
console.log(greet2("Temitope"));
console.log(greet2("Zink"));

function ageChecker(age){
    if (age >= 18) {
        return "You BE EGBOON.";
    } else {
        return "You BE SMALL PIKIN.";
    }
}
console.log(ageChecker(20));
console.log(ageChecker(15));   


//Function expression
const greet4 = function(name) { 
    return  "Hi" + name;
 };     
 console.log(greet("Esther"));


 function isAgeNumber(age) {
    if (age >= 18) {
        return "You are an adult.";
    } else if (age <= 4 && age >= 1) {
        return "You are a toddler.";
    } else if (age === 0) {
        return "You are a ghsot in heaven.";
    } else {
        return "You are a minor.";
    }
}
console.log(isAgeNumber(20));
console.log(isAgeNumber(15));
console.log(isAgeNumber(3));
console.log(isAgeNumber(4.2));
console.log(isAgeNumber(0));


//Arrow function
const greet5 = (name) => {
    return `Hello, ${name}!`;
}
console.log(greet5("Temitope"));
console.log(greet5("Zink"));

const multiply2 = (p,q) => { return p*q;}
console.log(multiply2(5, 10));
console.log(multiply2(3, 7));


//Arrow function

const multiply3 = (x, y) => x * y;
const oneLine = (name) => `Hello, ${name}!`;
const double = (num) => num * 2;
console.log(multiply3(5, 10));
console.log(oneLine("Temitope"));
console.log(double(4)); 


const grader = (score) => {
    if (score >= 90) {
        return "You got an A+";
    } else if (score >= 80) {
        return "You got a A.";
    } else if (score >= 70) {
        return "You got a B.";
    } else if (score >= 60 && score < 70) {
        return "You got a C.";
    } else {
        return "You are stupid.";
    }

   
}
 console.log(grader(95))   
    console.log(grader(85))
    console.log(grader(75))
    console.log(grader(65))
    console.log(grader(55))


//Global scope
let schoolFees;
const payFees = () => {
    schoolFees = 50000;
    return schoolfees;
}
console.log(`Your school fees is ₦${schoolFees}`);

//Local scope
const payFees2 = () => {
    let schoolFees2 = 50000;
    return schoolFees2;
}   

console.log(payFees2());


