// let arr1 = new Array('purple', 'green','Yellow','orange');
// let arr2 = ['black', 'orange', 'pink'];

// let arr3 = ["hi there", 5, true];
// console.log(typeof arr3[0]);
// console.log(typeof arr3[1]);
// console.log(typeof arr3[2]);

// /* const name = 'bisrat';
// name = 'Asres'
// console.log(name); */

// const array = ['bisrat', 'shimelis']
// array[0] = 'Asres';
// console.log(array);
// array[1] = 'Abera';
// console.log(array);

// /* array = ['Hi am here'];
// console.log(array);

// this causes an error because we are trying to assign a new array to our constant variable, 

// since constant variable value couldnot change we cannot change the constant array value;*/

// /* Accessing array's values */
// let cars = ['Toyota', 'Renault', 'Voltswagen'];
// console.log(cars[0]);
// console.log(cars[1]);
// console.log(cars[2]);
// console.log(cars[3]);/* this will log undefined because there is nothing in the position 3 , js doesn't throw an error */

// console.log(cars[cars.length - 1])
// console.log(cars[cars.length - 2]);
// console.log(cars[cars.length -3]);
// console.log(cars[-1]);

// cars[0] = 'BYD'
// console.log(cars);
// cars[3] = 'Higer'; /* it bad practice */
// console.log(cars)
// cars[-1] = 'Velocity';/* it bad practice */
// console.log(cars);
// console.log(cars[-1]);

// cars[5] ='Bisrat';
// console.log(cars.length);
// console.log(cars)

// let cars = ['Toyota', 'Honda', 'Marcedes','Tesla', 'Byd'];
// console.log(cars)
// cars.push('volcewagan');
// console.log(cars);

// let lengthOfCars = cars.push('kai');/* this line first add kai to the cars array secretly it is hidden but the visible part is when we log itit show how many elements are in the array and it returns in number form. 1,2,3... */
// console.log(lengthOfCars);

// cars.splice(2,2,'bisrat','asres');
// console.log(cars);


// let names = ['bisrat', 'asres','adonay', 'ermiyas'];

// names.splice(0,0, 'bereket','nebiyu');
// console.log(names);

// names.splice(0,1,'olbana');
// console.log(names);
// names.splice(0,2,'fitsum', 'dawit')
// console.log(names);

// let cart = ['Milk','Bread','Eggs','Butter'];
// console.log(cart);

// cart.splice(2,1);/* removing eggs */
// console.log(cart);

// cart.splice(2,0,'Cheese');/* adding cheese after bread */
// console.log(cart);

// cart.splice(3,1,'yogurt');/* replacing butter with yogurt */
// console.log(cart);

// /* STUDENT LIST */
// let students = ["Ali", "Sara","John","Emma"];
// console.log(students);

// students.splice(2,1);/* removing John */
// console.log(students)

// students.splice(1,0,"Lina");/* adding Lina at index 1 */
// console.log(students);

// let removedName = students.splice(0,1,'Alex');
// console.log(removedName);
// console.log(students);

// let numbers = [10,20,30,40,50];
// console.log(numbers);

// numbers.splice(1,2,25,35);/* adding 25 and 35 in place of 20 and 30 */
// console.log(numbers);

// console.log(numbers.length)

// let numbers2 = [10, 20, 30, 40, 50];
// numbers2.splice(2,12,35,45);
// console.log(numbers2)
// console.log(numbers2.length);

// let arr = [1,2,3];
// let arr2 = [4,5,6];
// let arr3 = arr.concat(arr2);
// console.log(arr3);
// arr3 = arr.concat([arr2]);
// console.log(arr3);

// arr3 = [arr, arr2];
// console.log(arr3);

// let num = [1,2,3];
// let num2 = num.concat(4,5,6);
// console.log(num2);

// let arr4 = [1,2,3,4,5];
// console.log(arr4);

// console.log(arr4.pop());
// console.log(arr4);

// console.log(arr4.shift());
// console.log(arr4);

// console.log(arr4.splice(0,1,'car'));
// console.log(arr4);

// console.log(delete arr4[1]);
// console.log(arr4);

// let nrs = [1,2,3,4,5,6,7,8,9,10];
// console.log(nrs);
// /* to delete the last element */
// nrs.pop();
// console.log(nrs);

// /* to delete the first element shift() */
// nrs.shift();
// console.log(nrs);

// /* to delete what you want in any index using splice() */
// nrs.splice(0,2,'deleted');
// console.log(nrs);

// /* deleting by using the delete key word */
// delete nrs[0];/* if console the value is boolean */
// console.log(nrs);


// let greaterThan3 = nrs.find(function(num){
//   return num > 7;
// } );
// console.log(greaterThan3);

// let names3 = [0,1,2,3,4];
// let bw =names3.find(function(num){
//     return num > 3;
// });

// console.log(names3.find(x => x > 2));
// /* this means give me the first element that matches this condition first only */

// console.log(names3.find(x => x > 1 && x < 5));
// console.log(names3.find((item,index) => index === 3));

// /* indexof() */

// let arr8 = [2,6,7,8];
// let findIndex = arr8.indexOf(2);
// let findIndex2 = arr8.indexOf(6);
// let findIndex3 = arr8.indexOf(0);
// console.log(findIndex,findIndex3);

// let arr9 = [1,2,3,4,5];
// console.log(arr9.indexOf(2));
// console.log(arr9.indexOf(30));

let arr = [1,2,3,4,5];
console.log(arr.lastIndexOf(3));

let arr2 = [1,2,3,4,5,6,4];
console.log(arr2.indexOf(4));
console.log(arr2.indexOf(4,4));

console.log(arr2.lastIndexOf(4));

/* sort() */

let arr3 = ['Bisrat', 'Asres', 'Ermiyas','Bereket', 'Olbana','Fitsum'];
console.log(arr3)
console.log(arr3.sort());

let arr4 = [9,8,7,6,5,4,3,2,1];
console.log(arr4.sort());

/* reverse() */

let arr5 = ['bisrat', 'olbana','bereket','fitsum'];
console.log(arr5.reverse());    

let shoppingList = [];
console.log(shoppingList);

shoppingList.push('Milk', "Bread", 'Apples');
console.log(shoppingList);

shoppingList.splice(1,1,'Bananas', 'Eggs');
console.log(shoppingList);

shoppingList.pop();
console.log(shoppingList);

shoppingList.sort();
console.log(shoppingList);

console.log(shoppingList.indexOf('Milk'));

shoppingList.splice(1,0,'Carrots','Lettuce');
console.log(shoppingList);

let newArray = ['Juice','Pop'];

let arr6 = shoppingList.concat(newArray).concat('Juice','Pop');
console.log(arr6);

console.log(arr6.lastIndexOf('Pop'));









