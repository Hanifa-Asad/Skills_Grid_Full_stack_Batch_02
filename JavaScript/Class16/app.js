//Arrays
// let student1 = "Ali";
// let student2 = "Ahmed";
// let student3 = "Aisha";
// let student4 = "Fatima";
// let students = ["Ali", "Ahmed", "Aisha", "Fatima"];
// console.log(students);
// let data = ["hanifa", 23, true, null];
// console.log(data);
// let products =[];
// const colors = ["red", "green", "blue"];
// console.log(colors);
// let fruits = ["apple", "banana", "mango", "orange"];
// console.log(fruits);
// //last index= array.length - 1
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits[3]);
// fruits[1] = "grapes";
// console.log(fruits);
// console.log(fruits[10]);
// console.log(fruits.length);
// fruits.push("kiwi");
// console.log(fruits);
// //last mai add==push
// fruits.unshift("strawberry");
// console.log(fruits);
// //first mai add==unshift
// fruits.pop();
// console.log(fruits);
// //last mai remove==pop
// fruits.shift();
// console.log(fruits);
// //first mai remove==shift
// let students = ["Ali", "Ahmed", "Aisha", "Fatima"];
// console.log(students.includes("Ali"));
// console.log(students.includes("Zainab"));
// console.log(students.indexOf("Aisha"));
// console.log(students.indexOf("Zainab"));
// let fruits = ["apple", "banana", "mango", "orange"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }
// //for of loop
// for (let fruit of fruits) {
//     console.log(fruit);
// }
// let marks = [45, 67, 89, 34, 56];
// for(let i = 0; i < marks.length; i++){
//     if(marks[i] >= 50){
//         console.log(marks[i] + " Pass");
//     }
// }//shopping list manager
let shoppingList = [];

let choice;

do {

    choice = prompt(
        "1. Add Item\n" +
        "2. Remove Last Item\n" +
        "3. View Shopping List\n" +
        "4. Exit\n\n" +
        "Enter Your Choice:"
    );

    if (choice === "1") {

        let item = prompt("Enter Item Name:");

        if (item !== null && item.trim() !== "") {

            shoppingList.push(item.trim());

            console.log("Item Added Successfully");

        } else {

            console.log("Invalid Item");

        }

    } else if (choice === "2") {

        if (shoppingList.length > 0) {

            let removedItem = shoppingList.pop();

            console.log(`Removed: ${removedItem}`);

        } else {

            console.log("Shopping List Is Empty");

        }

    } else if (choice === "3") {

        console.log("Your Shopping List:");

        for (let i = 0; i < shoppingList.length; i++) {

            console.log(`${i + 1}. ${shoppingList[i]}`);

        }

    } else if (choice === "4") {

        console.log("Shopping Manager Closed");

    } else if (choice !== null) {

        console.log("Invalid Choice");

    }

} while (choice !== "4" && choice !== null);
