 const prompt = require("prompt-sync")();
// let day = prompt("Enter a number (1-7) for the day of the week: ");
// day = Number(day);

// switch(day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day number");
// }

let a = parseFloat(prompt("Enter first number:"));
let b = parseFloat(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

switch(operator) {
  case "+":
    alert("Result: " + (a + b));
    break;
  case "-":
    alert("Result: " + (a - b));
    break;
  case "*":
    alert("Result: " + (a * b));
    break;
  case "/":
    alert("Result: " + (a / b));
    break;
  default:
    alert("Invalid operator!");
}
