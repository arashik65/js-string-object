const college={
    name:'vnc',
    class:['11','12'],
    events:['science fair','bijoy dibos','21 Feb'],
    unique:{
        color:'blue',
        result:{
            gpa:5,
            merit:'top'
        }
    }
}
//merit property value upgrade
college.unique.result.merit='top top top';
console.log(college.unique.color);
console.log(college['unique'].result.merit);
//events property value upgrade
college.events[1]='16 december';

console.log(college.events[1]);
delete college .class;
console.log(college);