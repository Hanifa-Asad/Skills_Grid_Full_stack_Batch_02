// // number guessing game 
// let secretNumber = Math.floor(Math.random() * 10) + 1;

// let guess = 0;

// while (guess !== secretNumber) {

//     guess = Number(prompt(
//         "Guess A Number Between 1 And 10"
//     ));

//     if (guess === secretNumber) {

//         console.log("Correct U Guessed The Number");

//     } else if (guess < secretNumber) {

//         console.log("Too Low Try Again");6

//     } else {

//         console.log("Too High Try Again");

//     }
// }
// do while loop
// do{
//     // code to exexcute
// }while(condition)
// let secretNumber = Math.floor(Math.random() * 10) + 1;

// let guess ;
// do{
//         guess = Number(prompt(
//         "Guess A Number Between 1 And 10"
//     ));


//             if (guess === secretNumber) {

//             console.log("Correct U Guessed The Number");

//         } else if (guess < secretNumber) {

//             console.log("Too Low Try Again");6

//         } else {

//             console.log("Too High Try Again");

//         }
// }while(guess !== secretNumber);

// let password ;
// do{
//     password = prompt("Enter Your Password");

// }while(password !== "1234")
//     console.log("Correct Password");
// let i=10;
// do{
//     console.log(i);
//     i++;
// }while(i<=5)
// for(let i=1;i<=5;i++){
//     if(i===3){
//         continue;
//     }
//     console.log(i);
// }
// let j = 1;
// while(true){
//     console.log( j);
//     if(j===5){
//         break;
//     }
//     j++;
// }
// login attempt system
const correctPassword = "12345";
const maxAttempts = 3;
let attempts = 0;
let isloggedIn = false;
do{
    let password = prompt("Enter Your Password");
    if(password === null){
        console.log("Login Cancelled");
        break;
    }
    attempts++;
    if(password === correctPassword){
        console.log("Login Successful");
        isloggedIn = true;
        break;
    }else{
        console.log("Incorrect Password");
        console.log("'attempts left: " + (maxAttempts - attempts));
    }
}while(attempts < maxAttempts);
if(!isloggedIn && attempts === maxAttempts){
    console.log("Maximum attempts reached. Access denied.");
}
