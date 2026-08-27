
// name is parameter, only accessible within this func
function greet(name, lastName) {
    console.log('Hello ' + name + ' ' + lastName);
}

function square(number) {
    return number * number;
}

// 'John' is argument, actual value
greet('John', 'Smith');

let number = square(2);
console.log(number);
console.log(square(2));

