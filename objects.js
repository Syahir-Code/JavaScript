/*
Reference types:
1. Object: Collection of related variables
2. Array
3. Function
*/

// object: person
// keys: properties of an object
let person = {
    //  2 keys
    name: 'Mosh',
    age: 30
};
console.log(person);

// Property access
// 1. Dot Notation
person.name = 'John';

// 2. Bracket Notation
person['age'] = 25;    // OR
let selection = 'age';
person[selection] = 25;

console.log(person.name);
console.log(person['age']); // or person.age