//Import functions from other files
const {add,subtract} = require('./modules.js');
const times = require('./modules.js').default;

console.log(add(5, 3)); 
console.log(subtract(5, 3)); 
console.log(times(5, 3));