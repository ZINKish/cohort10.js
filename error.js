try {
    // Code that might fail goes here
    let result = 10 / 0;
    console.log(result);

    undefinedFunction(); // This will cause an error!

    console.log("This line will NOT run.");

} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occurred: " + error.message);
    console.log("Error name is : " + error.name);

    // console.log("Error stack trace: " + error.stack);

} finally {
    console.log("Loading complete. Closing connection.");
    // ALWAYS runs
}

console.log("The program continues here."); 


function registerStudent(name, age) {
    try {
        if (!name || name.trim() === "") {
            throw new Error("Name cannot be empty!");
        }

        if (age < 18) {
            throw new Error("Age must be 18 or above!");
        }

        console.log("Student registered: " + name);

    } catch (error) {
        console.log("Registration failed: " + error.message);
    }
}

// Test cases
registerStudent("Bola Okafor", 22);
// Student registered: Bola Okafor

registerStudent("", 22);
// Registration failed: Name cannot be empty!

registerStudent("Kemi", 12);
// Registration failed: Age must be 18 or above!mit 