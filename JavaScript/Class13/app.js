//nested loops
// for(let i=1; i<=3; i++) {
//     for(let j=1; j<=2; j++) {
//         console.log(j);
//     }
//     console.log(i);
// }
// 1 1 
// 1 2
// 2 1
// 2 2
// 3 1
// 3 2
//1 2 
//1 1 2 // 2
//2 1 2 //3
3 // 4
//indepandent loops
// for(let i=1; i<=4; i++) {
//     for(let j=1; j<=3; j++) {
//         console.log(i,j);
//     }
// }

//dependent loops
// for(let i=1; i<=4; i++) {
//     for(let j=1; j<=i; j++) {
//         console.log(i,j);
//     }
// }
//i=1 j=1 //i=2
// i=2 j=1 i=2 j=2 //i=3
// i=3 j=1 i=3 j=2 i=3 j=3 //i=4
//i=4 j=1 i=4 j=2 i=4 j=3 i=4 j=4 //i=5 
//reverse triangle pattern
// for(let i=5; i>=1; i--) {
//     let row = '';
//     for(let j=1; j<=i; j++) {
//         row += '*';
//     }
//     console.log(row);
// }
// triangle pattern
// for(let i=1; i<=5; i++) {
//     let row = '';
//     for(let j=1; j<=i; j++) {
//        row += '*';
//     }   
//     console.log(row);
// }

//  for(let i=1; i<=5; i++) {
//     let row = '';
//     for(let j=1; j<=i; j++) {
//   row += j + " ";
//     }   
//     console.log(row);
// }
//  for(let i=1; i<=5; i++) {
//     let row = '';
//     for(let j=1; j<=i; j++) {
//   row += i + " ";
//     }   
//     console.log(row);
// }
//  for(let i=1; i<=5; i++) {
//     let row = '';
//     for(let j=1; j<=i; j++) {
//   row += String.fromCharCode(64+i) + " ";
//     }   
//     console.log(row);
// }

