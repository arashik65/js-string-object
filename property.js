const person ={
    name : 'Ashik',
    age: 25,
    profession : 'developer',
    salary: 25000 ,
    married: false ,
    'fav places':['bandarban', 'saintmartin' , 'kuakata']
}
//dot notation---->dot symbol diye object er property er value access kora 
// console.log(person)
// console.log(person.salary);
const income= person.salary;
// console.log(income);

//bracket notation
//third bracket diye access kore
console.log (person['age'])
const boyos = person['age']
console.log(boyos)

console.log(person['fav places'])

const keyname='profession';
console.log(person[keyname]);