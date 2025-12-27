export default class Person {

    age=26;

    getLocation(){
        return 'canada'
    }

    //constructor is a method which executes by default when object is created 
    constructor(firstName,lastName){
        this.firstName=firstName;
        this.lastName=lastName
    }

    fullName() {
    return this.firstName + " " + this.lastName;
    }


}

// let person = new Person("poonam","more")
// let person2= new Person("akshay","more")
// console.log(person.age);           // 26
// console.log(person.getLocation()); // canada
// console.log(person.fullName());    // poonam more
// console.log(person2.fullName());



