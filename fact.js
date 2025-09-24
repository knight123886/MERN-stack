// let n=4;

// function factorial(n){
//       if(n<=1){
//         return 1;
//       }else{
//         return n*factorial(n-1);
//       }
// }

// console.log("factorial of",n,"is",factorial(n));

// for(let i=0;i<10;i++){
//     console.log(i);
// }
const prompt = require("prompt-sync")();

let a=prompt("enter a number:");
let b=prompt("enter another number:");
a=Number(a);
b=Number(b);


let sum=a+b;

console.log("the sum is",sum);
