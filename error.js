try {   

let result = 10/0;
console.log(result); // Output: Infinity
undefinedFunction(); // This will throw a ReferenceError because undefinedFunction is not defined   
} catch (error) {  
console.error("An error occurred:", error.message);
}