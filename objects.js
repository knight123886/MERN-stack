// let person = {
//   name: "Prajwal",
//   age: 20,
//   city: "Bangalore"
// };

// console.log(person.name); // Prajwal
// console.log(person.age);  // 20
// console.log(person.city); // Bangalore

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", function(a) {
  rl.question("Enter second number: ", function(b) {
    let sum = parseFloat(a) + parseFloat(b);
    console.log("Sum is: " + sum);
    rl.close();
  });
});
