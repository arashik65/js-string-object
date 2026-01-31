const school='RAj uk Uttara Model School';
console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());

//upper case--->ABCD-Z
//lower case---->abcd-z

const subject='Chemistry';
const book ='chemistry';

if(subject.toLowerCase() === book.toLowerCase()){
    console.log('I am reading book');
}
else{
    console.log('i am reading not a book');
}

const drink=' water ';
const liquid= 'water';
//ekhane 'wa   ter e middle white space e trim() kaj korbe nah just string er start and end theke space bad dey '
if(drink.trim() === liquid.trim()){
    console.log('pani er upor name Life');
}
else{
    console.log('somudre pani ase khayte pari nah');
}