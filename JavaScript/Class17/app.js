//slice
// array.slice(start,end)
//starting index
// ending index not included
// //original array unchanged
// let fruits = ["Apple", "Banana", "Mango", "Orange","Grapes"];
// let selectedFruits = fruits.slice(1,4);
// console.log(fruits);
// console.log(selectedFruits);
// console.log(fruits.slice(-2));
//splice
//array.splice(start,deletecount,item1,item2)
// let fruits = ["Apple", "Banana", "Mango", "Orange"];
// console.log(fruits);

// fruits.splice(1,2);
// console.log(fruits);
// let fruits = ["Apple", "Banana", "Orange","Grapes"];
// console.log(fruits);

// fruits.splice(2,0,"Mango","Cherry","Kiwi")
// console.log(fruits);
// let removed = fruits.splice(1,2,"Kiwi")
// console.log(fruits);
// console.log(removed);
// let students = ["Ali","Sara","Ahmed","Ayesha"]
// let searchName="Sara";
// if(students.includes(searchName)){
//     let index =students.indexOf(searchName);
//     console.log("Student found at Index",index);
//     students[index]="Hamza";
//     console.log("UPDATED LIST",students);
    
    
// }else{
//     console.log("Student Not Found");
    
// }
//nested array 2D array
// let students = [
//     ["Ali", 85],
//     ["Sara", 90],
//     ["Ahmed",75]
// ];
// console.log(students);
// console.log(students[1][0]);
let classRoom =[
    ["Ali","Sara","Ahmed"],
    ["Ayesha","Hamza","Noor"],
    ["Usman","Hina","Zain"]

]
console.log(classRoom[0][0]);
console.log(classRoom[1][2]);
console.log(classRoom[2][1]);
classRoom[1][1] ="Fatima"
console.log(classRoom);
let students=[
    [


    ["Ahmed","Ali"],
    ["Sara","Noor"]
],
[
    ["Hamza","Aysha"],
    ["Usman","Hina"]
]
]
console.log(students);
console.log(students[0][0][0]);
console.log(students[1][1][0]);













