//nested if else
// if (condition1) {
//     if (condition2) {
//         // both conditions are true
//     }else{
//         //first true second false

//     }
// }else{
// // first condition is false
// }

// let age = Number(prompt("Enter Your Age:"));

// if(age>=18){
//     let marks = Number(prompt("Enter Your Marks:"));
//     if(marks>=60){
//         console.log("Admission Approved");
        
//     }else{
//         console.log("insufficient Marks");
        
//     }
// }else{
//     console.log("Age requirement is not met");
    
// }
// let experience = 3;


// if(experience>=2){
//     let perfomanceRating= Number(prompt("Enter your performance rating"));
//     if(perfomanceRating>=4){
//         let attendance = Number(prompt("Enter your Attendance")); 
//         if(attendance>=80){
//             console.log("Bonus Approved");
            

//         }else{
//             console.log("Attendance is too low");
            
//         }
    
        
//     }else{
//         console.log("Perfomance Rating is Too Low");
        
//     }
// }else{
//     console.log("expreince requirement is not met");
    
// }

//   let perfomanceRating= Number(prompt("Enter your performance rating"));
// if(experience>=3 && perfomanceRating>=4){
//     console.log("Bonus Approved");
    
// }else{
//     console.log("Bonus not approved");
    
// }
//switch statemnets;
// switch ( key expression) {
//     case value1:
//         code
//         break;
//     case value2:
//         code
//         break;
//     case value3:
//         code
//         break;

//     default:
//         break;
// }
let day = 5;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        //   break;
    case 4:
        console.log("Thursday");
        //   break;
    case 5:
        console.log("Friday");
        //   break;
    case 6:
        console.log("Saturday");
        //   break;
    case 7:
        console.log("Sunday");
        //   break;
    default:
        console.log("Invalid Day");
              
        
}