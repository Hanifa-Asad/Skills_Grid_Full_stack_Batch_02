// //function
// function functionName(){
//     //code to execute
// }
// function greet(){
//     console.log("welcome to our website");
    
// }
// greet();
// greet();

// function calculate(){
//     let price = 500;
//     let quantity =3;
//     console.log("Total",price*quantity);
    
// }
// calculate()
// function grretStudent(name){
//     console.log("Welcome", name);
    
// }
// grretStudent("ali")
// grretStudent("Sara")
// grretStudent("Ahmed")
// function calculateTotal(price, quantity){
//     console.log("total", price*quantity);
    
// }
// calculateTotal(500,3)
// calculateTotal(200,5)
// function addNumbers(a,b){
//     return a + b;
// }
// let result = addNumbers(10,20);
// console.log(result);
// // addNumbers(50,30);
// function showMessage(){
//     console.log("HEllo world");
    
// }
// function getMessage(){
//     return "HEllo world";
    
// }
// let message = getMessage();
// console.log(message);
// const multiply = function(a,b){
//     return a*b;
// }
// console.log(multiply(4,5));
// const add=(a,b)=>{
//     return a+b;
// };
// console.log(add(10,15));
// const square = num => num*num;
// console.log(square(5));
// const calculateDiscount =(price,discount)=> price-(price*discount/100);
// console.log(calculateDiscount(2000,10));
// function welcome(name="Guest"){
//     console.log("Welcome", name);
    
// }
// welcome("ali");
// welcome();

function calculateBill(price,quantity,discount=0){
    let total= price*quantity;
    let discountAmount = total*discount/100;
    let finalAmount= total-discountAmount;
    return finalAmount;

}
let price=Number(prompt("Enter Product Price"));
let quantity=Number(prompt("Enter quantity"));
let discount=Number(prompt("Enter Discount"));
let bill = calculateBill(price,quantity,discount)
console.log("Final Bill",bill);




