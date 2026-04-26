/* Objects in Objects */

 let company = {
     companyName: "Healthy Candy",
     activity: 'Food manufacturing',
     address: {
         street:'2nd street',
         number:'123',
         zipcode: '33116',
         city: 'Miami',
         state: "Florida"
     },
     yearOfEstablishment: 2021
 };

 /* To access and modify one of the properties of the address here, we can use two methods */

 console.log(company.address.street);
 console.log(company.address.number);
 console.log(company.address.zipcode);
 /* console.log(company.address.city);
 console.log(company.address.state);
  */
 console.log(company['address']['city']);
 console.log(company['address']['state']);

 company.address.street = '3rd street';
 company.address.number = 1233;
 company['address']['zipcode'] = '13453';

let company = {
  companyName: "Healthy Candy",
  activities: [
    "food manufacturing",
    "improving kids' health",
    "manufacturing toys",
  ],
  address: {
    street: "2nd street",
    number: "123",
    zipcode: "33116",
    city: "Miami",
    state: "Florida",
  },
  yearOfEstablishment: 2021,
};

let answer = company.companyName;
console.log(answer);
let answer2 = company.activities;
console.log(answer2);
let answer3 = company.address.street;
console.log(answer3);
let answer6 = company["address"]["city"];
console.log(answer6);
let answer7 = company["address"]["state"];
console.log(answer7);
let answer8 = company["address"]["state"];
console.log(answer8);

company.companyName = "Neonix";
 company.activities = ['exercise'];
company["address"]["state"] = "Ethiopia";

console.log(company);

let answer9 = company.activities[0];
console.log(answer9);
