const choice = prompt("select food:\n" + "1. burger - Rs500\n" 
    + "2. Pizza - Rs1200\n" +
"3. Fries - Rs300\n" +
"4. Sandwich - Rs400\n") 
let itemName = "";
let price = 0;

switch(choice){
    case "1" : 
    itemName = "Burger";
    price = 500;
    break;
    case "2" : 
    itemName = "Pizza";
    price = 1200;
    break;
    case "3" : 
    itemName = "Fries";
    price = 300;
    break;
    case "4" : 
    itemName = "Sandwich";
    price = 400;
    break;
    default:
        console.log("Invalid selection");
        

}
if(price>0){
    const quantityInput = prompt("Enter Quantity");
  
    if(quantityInput === null || quantityInput.trim()===""){
        console.log("Quantity is required");
        
    }else {
          let fquantity =Number(quantityInput);
        if(!Number.isInteger(fquantity) || fquantity<=0){
            console.log("Invalid Quantity");
            
        }else{
            console.log("Valid quantity")
            let totalBill = price * fquantity;
            let discount = 0;
if (totalBill>=3000){
    discount= totalBill* 0.10;
}
let finalbill = totalBill - discount;
console.log("-----Order Summary------");
console.log(`item:${itemName}`);
console.log(`Unit Price:${price}`);
console.log(` Quantity:${fquantity}`);
console.log(`Total Bill:${totalBill}`);
console.log(`Final Bill:${finalbill}`);
console.log(`Discount:${discount}`);
console.log("Thank u for your order");

        }
    }
 
    
}
// const totalBill = price * fquantity;
// console.log("-----Order Summary------");
// console.log(`item:${itemName}`);
// console.log(`Unit Price:${price}`);
// console.log(` Quantity:${fquantity}`);
// console.log(`Total Bill:${totalBill}`);

// let discount = 0;
// if (totalBill>=3000){
//     discount= totalBill* 0.10;
// }