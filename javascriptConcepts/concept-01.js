const person={
    name:"john",
    age:30,
    greet:()=>{
        console.log("Heelo I am function"+this.name +" "+this.age)
    }
}

person.name
person.greet();



function sayHello(){
    return "Hello I am akshay";
}
const helloMsg=sayHello()
console.log(helloMsg)


const greet=function(name){
        return "Heelo I am function"+this.name;
    }


console.log(greet)