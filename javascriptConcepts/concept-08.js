const student=[
    {name:"akshay",score:89},
    {name:"poonam",score:81},
    {name:"rucha",score:82},
    {name:"tanvi",score:78},
     {name:"shivani",score:28},
]

const passStudents=student.filter(student=>student.score>=35)
console.log(passStudents)

const upperCaseName=passStudents.map(student=>student.name.toUpperCase())
console.log(upperCaseName)

const totalScore=passStudents.reduce(function(acc,student){
        acc=acc+student.score;
        return acc;

},0)

console.log(totalScore)