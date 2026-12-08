//sum of even numbers
// let evenSum = 0;
// for(let i =1; i<=10; i++){
//     if(i%2===0){
//         evenSum += i;
//         console.log("evenSum:", evenSum, "i:", i);
//     }
// }
// console.log(`The sum of even numbers from 1 to 10 is: ${evenSum}`);
// evenSum= evenSum + i; 
// 0+2=2;
// 2+4=6;
// 6+6=12;
// 12+8=20;
// 20+10=30;
// sum off odd numbers
// let oddSum = 0;
// for(let i =1; i<=10; i++){
//     if(i%2!==0){
//         oddSum += i;
//         console.log("oddSum:", oddSum, "i:", i);
//     }
// }
// console.log(`The sum of odd numbers from 1 to 10 is: ${oddSum}`);
// oddSum= oddSum + i; 
// 0+1=1;
// 1+3=4;
// 4+5=9;
// 9+7=16;
// 16+9=25;
// let evenSum = 0;
// let oddSum = 0;
// for(let i =1; i<=10; i++){
//     if(i%2===0){
//          evenSum += i;
//          console.log("evenSum:", evenSum, "i:", i);
//    }else{
//     oddSum += i;
//     console.log("oddSum:", oddSum, "i:", i);
//    }
// }
// console.log(`The sum of odd numbers from 1 to 10 is: ${oddSum}`);
// console.log(`The sum of even numbers from 1 to 10 is: ${evenSum}`);
// console.log(`Grand Total:${evenSum + oddSum}`);
// counter variable
// let count = 0;
// for(let i =1; i<=5; i++){
//     count++;
// }
// console.log(count);
// let evenCount = 0;
// for(let i =1; i<=20; i++){
//     if(i%2===0){
//         evenCount++;
//     }
// }
// console.log(evenCount);
// let evenCount = 0;
// let oddCount = 0;
// for(let i =1; i<=15; i++){
//     if(i%2===0){
//          evenCount++;
//         //  console.log("evenCount:", evenCount, "i:", i);
//    }else{
//     oddCount++;
//     // console.log("oddCount:", oddCount, "i:", i);
//    }
// }
// console.log(`The count of odd numbers from 1 to 15 is: ${oddCount}`);
// console.log(`The count of even numbers from 1 to 15 is: ${evenCount}`);
// console.log(`Grand Total:${evenCount + oddCount}`)
// factorial
// const number= 5;
// let factorial = 1;
// for(let i =1; i<=number; i++){
//     factorial *= i;
//     console.log("factorial:", factorial, "i:", i);
// }
// factorial= factorial * i;
// 1*1=1;
// 1*2=2;   
// 2*3=6;
// 6*4=24;
// 24*5=120;
// const input = prompt("Enter a number to calculate its factorial:");
// if(input === null || input.trim() === "") {
//     console.log("No input provided.");
// }else{
//     const number = Number(input);
//     if(!Number.isInteger(number) || number < 0 || number > 18) {
//         console.log("Please enter a valid non-negative integer between 0 and 18.");
//     }else{
//         let factorial = 1;
//         for(let i = 1; i <= number; i++){
//             factorial *= i;
//             console.log("factorial:", factorial, "i:", i);
//         }
//         console.log(`The factorial of ${number} is: ${factorial}`);
//     }
// }
// nubers divisible by 3 and 5
let count = 0;
let sum = 0;
for(let i = 1; i <= 50; i++){
    if(i % 3 === 0 && i % 5 !== 0){
        console.log(i);
        count++;
        sum += i;
        
}
}
console.log(`Count: ${count}`);
console.log(`Sum: ${sum}`);