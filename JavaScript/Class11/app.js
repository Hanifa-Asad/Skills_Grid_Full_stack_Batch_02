// odd numbers
// for(let i=1; i<=20;i+=2){
//     console.log(i);
// }
// for(let i=2; i<=20; i+=2){
//     console.log(i)
// }
// for(let i=1; i<=10; i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }
// for(let i=1; i<=10; i++){
//    
//         cons if(i%2!==0){ole.log(i);
//     }
// }
// for(let i=1; i<=10; i++){
//     if(i%2===0){
//         console.log("Even number: ", i);
//     }else{
//         console.log("Odd number: ", i);
//     }
// }
// for(let i=1; i<=30;i++){

//     if(i%3===0 && i%5===0){
//         console.log(i);
//     }
// }
// let nuber=7;
// for(let i=1; i<=10; i++){
//     console.log(`${nuber} * ${i} = ${nuber*i}`);
// }
// let numberInput=prompt("Enter a  Table number: ");
// let limitInput=prompt("Enter a limit number: ");
// if(numberInput === null || limitInput === null || numberInput.trim() === "" || limitInput.trim() === ""){
//     console.log("both inputs are required");
    
// }else{
//     let number = Number(numberInput);
//     let limit = Number(limitInput);
//     if(!Number.isInteger(number) || !Number.isInteger(limit) ||number<1 || number>100 || limit<1 || limit>100){
//         console.log("Please enter valid integers between 1 and 100.");
//     }else{
//         console.log(`Multiplication Table of ${number} up to ${limit}:`);
//         for(let i=1; i<=limit; i++){
//             console.log(`${number} * ${i} = ${number*i}`);
//         }
//     }
// }
let sum = 0;
for(let i=1; i<=5; i++){
    
    sum += i;
    console.log(sum);
}
console.log(`The sum of numbers from 1 to 5 is: ${sum}`);
// sum+i=sum
// 0+1=1
// 1+2=3
// 3+3=6
// 6+4=10
// 7+5=15