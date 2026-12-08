//Higher order function
let fruits = ["apple", "banana", "orange", "mango"];
//Print each fruit in the array using forEach
fruits.forEach(function(fruit){
    console.log("I love " + fruit);
});
//Print each fruit in the array using forEach and arrow function
fruits.forEach(fruit => console.log("I like " + fruit));

let arrOfNum = [1, 2, 3, 4, 5];
arrOfNum.forEach(num => console.log(num * 2));

//Map method
let doubledNums = arrOfNum.map(num => num * 2);
console.log(doubledNums);






const studentScores = [80, 90, 70, 60, 85, 95];
const passingScores = studentScores.filter(function(score){
    return score >= 80;
});
console.log(passingScores);


const studentGrades = [100, 20, 30, 40, 50];
const passingGrades = studentGrades.filter(function(num){
    return num >= 50;
});
console.log(passingGrades);
const failingGrades = studentGrades.filter(function(num){
    return num < 50;
});
console.log(failingGrades);

const topStudent = studentScores.find(function(score){
    return score >= 90;
});
console.log(topStudent);

//Find top student index
const topStudentIndex = studentScores.findIndex(function(score){
    return score >= 90;
});
console.log(topStudentIndex);



let myNumbers = [10,15,20,25,3,35,40,45,50];
console.log(myNumbers[0]);
console.log(myNumbers[myNumbers.length - 1]);


myNumbers.push(55);
console.log(myNumbers);


myNumbers.shift();
console.log(myNumbers);

myNumbers.unshift(5);
console.log(myNumbers);


myNumbers.forEach(num => console.log(num * 3)); 


let doubledNumbers = myNumbers.map(num => num * 2);
console.log(doubledNumbers);    


let numbersGreaterThan25 = myNumbers.filter(num => num > 25);
console.log(numbersGreaterThan25);  


let firstNumberGreaterThan30 = myNumbers.find(num => num > 30);
console.log(firstNumberGreaterThan30);  


let firstNumberGreaterThan30Index = myNumbers.findIndex(num => num > 30);
console.log(firstNumberGreaterThan30Index);

console.log(myNumbers);
console.log(myNumbers.length);