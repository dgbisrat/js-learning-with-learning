let addresses = [
  {
    street: "2nd street",
    number: "123",
    zipcode: "33116",
    city: "Miami",
    state: "Florida",
  },
  {
    street: "1st West avenue",
    number: "5",
    zipcode: "75001",
    city: "Addison",
    state: "Texas",
  },
];

let value1 = addresses[0].street;
console.log(value1);

let value2 = addresses[1].street;
console.log(value2);

let names = [
    {
        name: 'Bisrat',
        age: 16
    }, {
        name: 'Asres',
        age: 18 ,
        school: {
            name: 'Secondary School',
            age : 100
        }
    }
]

console.log(names[0])
console.log(names[0].name);
console.log(names);

console.log(names[1].school.name);


company = { companyName: "Healthy Candy",
            activities: [ "food manufacturing",
                          "improving kids' health",
                          "manufacturing toys"],
            address: [{
            street: "2nd street",
            number: "123",
            zipcode: "33116",
            city: "Miami",
            state: "Florida"
              },
             {
              street: "1st West avenue",
              number: "5",
              zipcode: "75001",
              city: "Addison",
              state: "Texas"
    }],
 yearOfEstablishment: 2021
 };

let people = {
    friends: []
} 

let freindName = {
     name: 'Asres'
}

let freindFatherName = {
     name: 'Abera'
}

let freindId = {
    id: '3452'
}

people.friends.push(freindName, freindFatherName, freindId);
console.log(people)


/* MANIPULATING AN ARRAY */
const theList = [
  "Laurence",
  "Svekis",
  true,
  35,
  null,
  undefined,
  { test: "one", score: 55 },
  ["one", "two"],
];
console.log(theList);

theList.pop();
console.log(theList)

theList.shift();
console.log(theList);

theList.splice(0,0,'First');
console.log(theList)

theList.splice(3,0,'Hello World!!');
console.log(theList);

theList.splice(2,1,"middle");
console.log(theList);

theList.push('Last');
console.log(theList);

const myArr1 = [1, 3, 5, 6, 8, 9, 15];
console.log(myArr1.indexOf(0));
console.log(myArr1.indexOf(3));

const myArr2 = [];
console.log(myArr2);
myArr2[10] = "test";
console.log(myArr2);
console.log(myArr2);
console.log(myArr2[2]);
console.log('End')

const myArr3 = [3, 6, 8, 9, 3, 55, 553, 434];
console.log(myArr3)
myArr3.sort();
console.log(myArr3)
myArr3.length = 0;
console.log(myArr3)
console.log(myArr3[0]);


