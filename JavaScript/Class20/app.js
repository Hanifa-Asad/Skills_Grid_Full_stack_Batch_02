// //template literals
// //normal way
// let name = "John";
// let age = 30;
// console.log("My name is " + name + " and I am " + age + " years old.");
// //template literals way
// console.log(`My name is ${name} and I am ${age} years old.`);
// //spread operator
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let combinedArr = [...arr1, ...arr2];
// console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]
// let student = {
//   name: "Alice",
//   age: 20,
// };
// let updatedStudent = { ...student,
//   course: "Computer Science"
// }; 
// console.log(updatedStudent); // Output: { name: "Alice", age: 20, course: "Computer Science" }
// //rest parameters
// function calculateSum(...numbers) {
//   let total = 0;
//   for(let num of numbers) {
//     total += num;
//   }
//   return total;
// }
// console.log(calculateSum(10, 20, 30, 40)); // Output: 100
// //optional chaining 
// let user = {
//     name: "Bob",
//     address: {
//         city: "New York",
//     }
// };
// console.log(user.address?.city);
// console.log(user.contact?.email); // Output: undefined 
// //nullish coalescing operator
// let input = null;

// let output = input ?? "Default Value";
// console.log(output); // Output: "Default Value"
//JSON
//javaScript Object Notation (JSON) is a lightweight data interchange format that is easy for humans to read and write, and easy for machines to parse and generate. It is often used to transmit data between a server and a web application as text.
// let  student = {
//     name: "John Doe",
//     age: 21,
// };
// console.log(student);
// let studentJSON = JSON.stringify(student);
// console.log(studentJSON);
// console.log(typeof studentJSON);
// let studentObj = JSON.parse(studentJSON);
// console.log(studentObj);
// console.log(typeof studentObj);
// synchronous vs asynchronous
//synchronous code is executed in a sequential manner, meaning that each operation must complete before the next one begins. Asynchronous code, on the other hand, allows multiple operations to run concurrently, enabling tasks to be executed without blocking the main thread. This is particularly useful for tasks that involve I/O operations, such as fetching data from a server or reading files.
// console.log("Start");
// console.log("Synchronous code 1");
// console.log("Synchronous code 2");
// // Asynchronous code using setTimeout
// console.log("Start");
// setTimeout(() => {
//   console.log("this message appears after 2 seconds");
// }, 5000);
// console.log("End");
//promises
//3states
//pending, fulfilled, rejected
let myPromise = new Promise((resolve, reject) => {
    let success = true; // Change this to false to see the rejected state
    if (success) {
        resolve("data fetched successfully!");  
    } else {
        reject("something went wrong!");  
    }
});
// myPromise.then((message) => {
//     console.log(message); // Output: "data fetched successfully!"
// }).catch((error) => {
//     console.error(error); // Output: "something went wrong!"
// });
//async/await
// function getData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data fetched successfully!");
//         }, 5000);
//     });
// }   
// async function displayData() {
//     console.log("Fetching data...");
//     let result = await getData();
//     console.log(result); // Output: "Data fetched successfully!"
// }
// displayData();
// async function getStudent(){
//     try{
//         let response = await promise.reject("something went wrong!");
//         console.log(response);
//     } catch (error) {
//         console.error(error);
//     }

// }
// getStudent();
//fetch api
async function fetchData() {
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!response.ok){
            throw new Error("Network response was not ok");
        }
        let users = await response.json();
        console.log(users);
        users.forEach(user => {
            console.log(`User ID: ${user.id}, Name: ${user.name}`);
        });
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}
fetchData();