
// Question 1: Movie Ticket Price Based on Age
let age = 18;
if (age <12){
    console.log("Ticket price is  ₦1,000");
} else if (age >= 12 && age < 18){
    console.log("Ticket price is  ₦1,500");
} else if (age >= 18){
    console.log("Ticket price is  ₦2,500");
} else {
    console.log("Ticket price is  not defined");
}


// Question 2: Temperature Checker
let temperature = 30;
if (temperature < 20) {
    console.log("It's cold outside.");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("The weather is warm.");
} else if (temperature > 30 ) {
    console.log("It's hot.");
} else {
    console.log("It's a nice day.");
}

//Question 3: Delivery Fee Calculator
let orderAmount = 50000;
if (orderAmount >= 50000) {
    console.log("Free Delivery.");
} else if (orderAmount >= 20000 && orderAmount <= 49999) {
    console.log("₦1,000 delivery fee.");
} else if (orderAmount <20000) {
    console.log("₦2,000 delivery fee.");
} else {
    console.log("Delivery fee is not defined.");
}

//Question 4: Employee Salary Bonus based on year of service
let yearsOfService = 6;
let employeeSalary = 100000;
if (yearsOfService >= 10) {
    let bonus = employeeSalary * 0.20;
    let totalSalary = employeeSalary + bonus;
    console.log(`You have earned a 20% bonus. Your total salary is ₦${totalSalary}.`);
} else if (yearsOfService >= 5 && yearsOfService <= 9 ) {
    let bonus = employeeSalary * 0.10;
    let totalSalary = employeeSalary + bonus;
    console.log(`You have earned a 10% bonus. Your total salary is ₦${totalSalary}.`);
} else if (yearsOfService < 5) {
    console.log("You are not eligible for a bonus.");
} else {
    console.log("Shishi no dey for you at all.");
}


//Question 5: Water Tank Status
let waterLevel = 75;
if (waterLevel >= 0 && waterLevel <= 20) {
    console.log("Water level is low.");
} else if (waterLevel >= 21 && waterLevel <= 70) {
    console.log("Water level is moderate.");
} else if (waterLevel >= 71 && waterLevel <= 100) {
    console.log("Water tank is almost full.");
} else {
    console.log("Invalid water level.");
}

//THE END...

