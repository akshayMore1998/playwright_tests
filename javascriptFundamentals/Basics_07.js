
const Person=require('./Person')

let person={
    firstName:"Akshay",
    lastName:'More',
    age:26,
    fullName:function(){
        console.log(this.firstName+" "+this.lastName)
    }
}

console.log(person.lastName);
console.log(person['lastName'])

person.firstName=('Poonam')
console.log(person.firstName)
person.Gender='Female'
console.log(person)
delete person.Gender
console.log(person)

console.log("Gender" in person)


for (let key in person){
   console.log(key)+console.log(person[key])
}

console.log(person.fullName())




