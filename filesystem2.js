//"fs" — Node.js లో ఉన్న built-in File System module.
//require() — Module ని import చేయడానికి ఉపయోగించే function.
const fs = require("fs");
fs.writeFileSync("test2.txt", "Hello world sabaku namaskaram");
let data1 = fs.readFileSync("test2.txt", "utf8");
console.log(data1);
fs.appendFileSync("test2.txt", " naa favourite player peddi");
let data2 = fs.readFileSync("test2.txt", "utf8");
console.log(data2);

/*
UTF-8 (Unicode Transformation Format – 8-bit) అనేది ఒక character encoding format.
Computer files లో text అనేది bytes రూపంలో store అవుతుంది. 
ఆ bytes ని మనకు అర్థమయ్యే characters గా మార్చడానికి UTF-8 ఉపయోగపడుతుంది.
*/


/*
Synchronous execution means tasks are executed
 one after another. The next task waits until 
 the current task is completed.
 */ 

 /*
 Asynchronous
Asynchronous execution allows other tasks
 to continue without waiting for the current 
 asynchronous task to complete.*/