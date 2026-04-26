let shoppingCart = [];

shoppingCart.push('Milk','Bread','Eggs','Cheese');
shoppingCart.splice(1,1,'Whole wheat bread');
console.log(shoppingCart);

shoppingCart.splice(2,1);
console.log(shoppingCart);

shoppingCart.splice(1,0,'Butter')
console.log(shoppingCart);

shoppingCart.push('Apples','Yogurt');
console.log(shoppingCart);

shoppingCart.pop();
console.log(shoppingCart);

shoppingCart.sort();
console.log(shoppingCart);

let CheeseIndex = shoppingCart.indexOf('Cheese');
console.log(CheeseIndex);

let specialArrays = ['Coffee', 'Tea'];
let merge = shoppingCart.concat(specialArrays);
console.log(merge);

let milkLastPosition = shoppingCart.lastIndexOf('Milk');
console.log(milkLastPosition);

console.log(merge);
merge.reverse();
console.log(merge);


/* ##########################################                          STUDENT GRADE MANAGEMENT    
##########################################   */

let studentNames = ["Alice", "Bob", "Charlie", "Diana", "Ethan"];
let studentGrades = [85, 92, 78, 95, 88];

studentNames.push('Fiona');
studentGrades.push(90);
console.log(studentNames);
console.log(studentGrades);


studentNames.splice(2,1);
studentGrades.splice(2,1);
console.log(studentNames);
console.log(studentGrades);

studentNames.sort();
studentGrades.sort();
console.log(studentNames);
console.log(studentGrades);

let  above9 = studentGrades.find(function(item){
    return item > 90;
});

console.log(above9);

studentGrades.splice(1,1,94);
console.log(studentGrades);

studentNames.push('George','Hannah');
studentGrades.push(82,96);
console.log(studentNames);
console.log(studentGrades);

studentGrades.sort();
console.log(studentGrades);

studentGrades.shift();
console.log(studentGrades);

studentGrades.sort((a,b) => a[1] - b[1]);
console.log(studentGrades);

studentGrades.reverse();
console.log(studentGrades);

let indexOf95 = studentGrades.indexOf(95);
console.log(indexOf95);

studentGrades.push(100);

let highest = studentGrades.find(function(item) {
    return item === 100;
});

console.log(highest);

console.log('Student Names: ', studentNames);
console.log('Student Grades: ', studentGrades);


let students = [
  ["Sara", 85],
  ["John", 60],
  ["Liya", 40],
  ['Johnatan', 30]
];

let lowStudent = students.find(student => student[1] < 50 );
console.log(lowStudent);

let allLowStudent = students.filter(s  => s[1] < 30);
console.log(allLowStudent);






