const person ={
    name : 'Ashik',
    age: 25,
    profession : 'developer',
    salary: 25000 ,
    married: false ,
    'fav places':['bandarban', 'saintmartin' , 'kuakata']
}
//data upgrade
person.salary=3000;
person['age']=30;
person['fav places']=['maldive', 'bali', 'pataya']

const propname='profession';
person[propname]='devops';
console.log(person);