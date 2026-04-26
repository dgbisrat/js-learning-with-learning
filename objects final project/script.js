let school = {
  schoolName: "Bright Student Academy",
  address: {
    street: "Main Road",
    city: "Addis Ababa",
    country: "Ethiopia",
  },

  students: [
    {
      name: "Abel",
      age: 15,
      grade: 85,
      course: ["Math", "English"],
    },
    {
      name: "Hana",
      grade: 92,
      course: ["Math", "English"],
    },
  ],
};
let schoolName = school.schoolName;
console.log(schoolName);

let city = school.address.city;
console.log(city);

let firstStudent = school.students[0].name;
console.log(firstStudent);

let secondStudentGrade = school.students[1].grade;
console.log(secondStudentGrade);


school.schoolName = 'Smart Student'
console.log(schoolName);

school.address.city = 'Adama';
console.log(city);
console.log(school);

school.students[1].grade = 95;
console.log(school.students);

let newStudent = {
    name: 'Kebede',
    age: 14,
    grade: 70
};

school.students.push(newStudent);
console.log(school.students);
console.log(school.students[2].name + " is " + school.students[2].age + ' years old');

school.principal = {
    name: 'Mr. Tesfaye',
    age: 45
};

console.log(school);

let abelDoing = school.students[0].name + ' is studying ' + school.students[0].course[1];
console.log(abelDoing);


/* Company Products */
let array = [];
let objects = { name: bush, model: d4, cost: $103400 }
let objects2 = { name: haha, model: d4, cost: $103400 }
let objects3 = { name: bush, model: d4, cost: $10340 };

array.push(objects, objects2, objects3);
console.log(array.objects3.name);


