let someValue1 = [1,2,3];
let someValue2 = [4,5,6];
let someValue3 = [7,8,9];

let arrayOfArrays = [someValue1, someValue2, someValue3];
/* arrayOfArrays = [ [1,2,3] , [4,5,6] , [7,8,9] ]; */
console.log(arrayOfArrays);

let value1 = arrayOfArrays[0][1];
let value2 = arrayOfArrays[1][0];
let value3 = arrayOfArrays[2][2];
console.log(value1);
console.log(value2);
console.log(value3);

let arraysOfArrays2 = [arrayOfArrays, arrayOfArrays, arrayOfArrays];
/* arraysOfArrays2 = [
            [[1,2,3],[4,5,6],[7,8,9]],
            [[1,2,3],[4,5,6],[7,8,9]],
            [[1,2,3],[4,5,6],[7,8,9]]
        ] */

/* to access it */

let value4 = arraysOfArrays2[0][0][1];
console.log(value4);

let value5 = arraysOfArrays2[1][1][1];
console.log(value5);

let array = [1,2,3];
let secondArray = [array, array, array];
let valueOf2 = secondArray[1][1];
console.log('The value of ',valueOf2)