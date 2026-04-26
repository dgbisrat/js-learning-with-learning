let customer = {
    name: 'Abel',
    age: 20,
    isMember: true,
    balance: 150,
    paymentMethod: 'cash'

}

if(customer.age < 18){
    console.log('You are too young to shop alone');
} else{
    console.log('Welcome to the shop!');
}

let price = 120;

if(price < customer.balance){
    console.log('Purchase successful');
    customer.balance = customer.balance - price;
    console.log('Remaining balance is: ',customer.balance)
} else{
    console.log('Insufficient balance!');
}

let discount;

if(customer.age > 60){
    discount = 0.2;
} else if (customer.isMember) {
  discount = 0.3;
} else {
  discount = 0;
}

console.log('total ', Number((price * (1 - discount)).toFixed(2) ));

let access = customer.isMember ? 'VIP access' : 'Regular customer';
console.log(access);

switch(customer.paymentMethod){
    case 'cash':
        console.log('Pay at the counter');
        break;
    case 'card':
        console.log('Insert your card');
        break;
    case 'mobile':
        console.log('Confirm on your phone');
    default:
        console.log('Unknown payment method');
}

customer.level = 7;
console.log(customer);

if(level > 5){
    console.log('Unlock special weapon');
} else{
    
}