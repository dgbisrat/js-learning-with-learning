// // // let car = {
// // //   model: "Golf",
// // //   make: "Volkswagen",
// // //   year: 1999,
// // //   color: "black",
// // // };

// // // let arrEntries = Object.entries(car);

// // // for(let [key, value] of arrEntries){
// // //     console.log(key + ": " + value);
// // // }

// // let user = {
// //     name: 'Bisrat',
// //     age: 17,
// //     isStudent: true
// // };

// // console.log(Object.keys(user));

// // for(let key of Object.keys(user)){
// //     console.log(key);
// // };

// // console.log(Object.values(user));

// // for(let value of Object.values(user)){
// //     console.log(value);
// // }

// // console.log(Object.entries(user));
// // for(let [key , value] of Object.entries(user)){
// //     console.log(key + ': ' + value)
// // }

// // let numbers = [10,20,30];

// // for(let num of numbers){
// //     console.log(num);
// // };

// // let number = {
// //     ten: 10,
// //     twenty: 20,
// //     thirty: 30
// // }
// // for(let num in number){
// //     console.log(num);
// // }

// // for(let i = 0; i < 10 ; i++){

// //     if(i === 4){
// //         break;
// //     }
// //     console.log(i);
// // }

// // for(let i = 0; i < cars.length ; i ++ ){
// //     if(cars[i].year >= 2020){
// //         if(cars[i].color === 'black'){
// //             console.log("I found my new car ", cars[i]);
// //             break;
// //         }
// //     }
// // }

// // let superLongArray = [1,2,3,45,42];

// // while(true){
// //     if(superLongArray[0] !== 42 && superLongArray.length > 0){
// //         superLongArray.shift();
// //     } else{
// //         console.log('I found it');
// //         break
// //     }
// // }

// // console.log(superLongArray);

// // while (superLongArray[0] !== 42 && superLongArray.length > 0){
// //     superLongArray.shift();

// //     if(superLongArray[0] === 42 ){
// //         console.log('I found it ', superLongArray[0]);
// //     }
// // }

// // let cars = [
// //   {
// //     model: "Golf",
// //     make: "Volkswagen",
// //     year: 1999,
// //     color: "black",
// //   },
// //   {
// //     model: "Picanto",
// //     make: "Kia",
// //     year: 2020,
// //     color: "red",
// //   },
// //   {
// //     model: "Peugeot",
// //     make: "208",
// //     year: 2021,
// //     color: "black",
// //   },
// //   {
// //     model: "Fiat",
// //     make: "Punto",
// //     year: 2020,
// //     color: "black",
// //   },
// // ];

// // for(let car of cars ){
// //     if(car.color !== 'black'){
// //         continue;
// //     }

// //     if(car.year >= 2020){
// //         console.log('we could get this one: ', car);
// //     }
// // }

// // let i = 0

// // while (i < 50){
// //     i++

// //     if((i - 1) % 2 === 0 ){
// //         continue;
// //     }

// //     console.log(i - 1);
// // }

// // for(let i = 1; i < 50; i += 2){
// //     console.log(i);
// // };

// /* let string = '';
// let number8 = 8;

// for(let i = 1; i <= 10; i++){
//     if(i === number8){
//         break
//     }
//     console.log(i);
// }
//  */

// let groups = [
//   ["Martin", "Daniel", "Keith"],
//   ["Margot", "Marina", "Ali"],
//   ["Helen", "Jonah", "Sambikos"],
// ];

// for (let i = 0; i < groups.length; i++) {
//   let matches = 0;

//   for (let j = 0; j < groups[i].length; j++) {
//     if (groups[i][j].startsWith("M")) {
//       matches++;
//     } else {
//       continue;
//     }

//     if (matches === 2) {
//       console.log("Found a group with two names string with an M:");
//       console.log(groups[i]);
//       break;
//     }
//   }
// }

// const myArray = [1, 5, 7];
// for (el in myArray) {
//   console.log(Number(el));
//   el = Number(el) + 5;
//   console.log(el);
// }
// console.log(myArray);

/* 
let table = [];
let rowValue = 12;
let columnValue = 12;

for(let i = 0; i < rowValue ; i++){
    let temp = [];
    temp.push(i);
    table.push(temp);

    for(let j = 0; j< col )
}
console.log(table) */

