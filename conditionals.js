//if statements
let age = 20;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

//if else statements
let score = 40;

if (score >= 90) {
    console.log("You got an A!");
} else if (score >= 80) {
    console.log("You got a B+.");
} else if (score >= 70) {
    console.log("You got a C.");
} else if (score >= 60 && score < 70) {
    console.log("You passed.");
} else {
    console.log("You need to rewrite the papers.");
}


let signUpName = "Zink";
let signUpPassword = "1234567890";

if (signUpName === "Zink" && signUpPassword === "1234567890") {
    console.log(`Welcome, ${signUpName}!`);
} else if (signUpName === "Zink" && signUpPassword !== "1234567890") {
    console.log("Invalid password.");
} else if (signUpName !== "Zink" && signUpPassword === "1234567890") {
    console.log("Invalid  username.");
} else {
    console.log("Invalid sign-up details.");
}


let votersCard = true;
let citizen = true;

if (votersCard && citizen) {
    console.log("You are eligible to vote.");
} else if (!votersCard && citizen) {
    console.log("You need a voter's card to vote.");
} else if (votersCard && !citizen) {
    console.log("You need to be a citizen to vote.");
} else {
    console.log("You are not eligible to vote.");
}   