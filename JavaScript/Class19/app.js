// //scope
// //global scope
// let website = "My Website"; //global
// function showWwebsite(){
//     console.log(website);
    
// }
// showWwebsite();
// console.log(website);
// //function scope
// function calculate(){
//     let total = 500;
//     console.log(total); //function scope
    
// }
// calculate();
// // console.log(total);
// //block scope
// if(true){
//     let age=23;//block
//     const Fname="ali";//block
//     var city="karachi"
    
// }
// console.log(city);
// console.log(age);
// console.log(Fname);
// console.log(a);
// var a =10;
// console.log(a);
// let a =10;
// console.log(a);
// const a =10;
// greet();
// function greet(name){
//     console.log("Hello", name);
    
// }
// function processUser(callback){
//     let userName ="Ali";
//     callback(userName);
// }
// processUser(greet);
// function calculate (a,b,callback){
//     let result = a+b;
//     callback(result);
// }
// calculate(10,20,(answer)=>{
//     console.log("result", answer);
    
// })
//forEach
// let students = ["ali","sara","ahmed"];
// students.forEach((student)=>{
//     console.log(student);
    

// })
// //map
// let numbers =[2,4,6,8];
// let doubled = numbers.map((num)=>{
//     return num*2
// })
// console.log(doubled);
// console.log(numbers);

// //filter
// let marks = [45,80,32,90,65];
// let passed =marks.filter((mark)=>{
//     return mark >=50;
// })

// console.log(passed);
// let students = [
//     {name: "ali", marks:70},
//     {name: "sara", marks:90},
//     {name: "ahmed", marks:80}
// ];
// let result = students.find((student)=>{
//     return student.marks >=75;
// })



// console.log(result);
//objects
// let student = {
//     name: "Ali",
//     age: 20,
//     course: "JavaScript",
//     marks: 85
// };

// console.log(student);
// console.log(student.name);
// console.log(student.age);
// console.log(student.name);
// console.log(student["course"]);

// student.city = "Karachi";

// student.marks = 90;
// console.log(student);

// delete student.age;

// console.log(student);

// let user = {
//     name: "Sara",

//     greet: function() {
//         console.log("Welcome " + this.name);
//     }
// };

// user.greet();

let student = {
    name: "Ahmed",
    age: 22,
    course: "MERN Stack"
};

let { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);

let { name: studentName } = student;

console.log(studentName);

let colors = ["Red", "Green", "Blue"];

let [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);


