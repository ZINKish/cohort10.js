//For loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}


for (let x = 0; x<=12;x++) { 
    console.log(x);
}


for (let x = 0; x<=12;x++) { 
    console.log("count: " + x);
}

for(let y = 0; y <=20; y++) {
    console.log(`2 * ${y} = ${2 * y}`);
}

//Array iteration using for loop
let arrayOfNames = ["zink", "trump", "mike", "ye", "west"];
console.log(arrayOfNames);
console.log(arrayOfNames.length);
console.log(arrayOfNames[0]);
console.log(arrayOfNames[1]);
console.log(arrayOfNames[2]);
console.log(arrayOfNames[3]);
console.log(arrayOfNames[4]);


for (let names=0; names <=arrayOfNames.length; names++) {
    console.log(arrayOfNames[names]);
}


//While loop
let attempts = 0;
while (attempts < 3) {
    console.log(`Attempt number: ${attempts + 1}`);
    attempts++;
}

let wave = 0;
while (wave <= 5) {
    console.log("wave");
    wave++;
}

let number = 10;
while (number >= 0) {
    console.log(number);
    number--;
}


let count = 1;
while (count <= 10) {
    console.log(`5 x ${count} = ${5 * count}`);
    count++;
}

let students = ["esther", "bimps", "mike", "ye", "west"];
let i=0;
while (i < students.length) {
    console.log(students[i]);
    i++;
}