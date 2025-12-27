import Person from './Person.js';



let day="abcdefg "
console.log(day.length)


console.log(day.slice(1,3))

console.log(day[4])

//abc defg

let splitDay=day.split("d")
console.log(splitDay[1])

let date="23";
let nextDate="27";

let diff=parseInt(date)-parseInt(nextDate)
console.log(diff)
console.log(diff.toString())


let word=day+"is Funday"
console.log(word)

let val=word.indexOf("is")
console.log(val)

let pp= new Person("Tim","Joe")
console.log(pp.fullName())