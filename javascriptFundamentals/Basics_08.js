import Person from "./Person.js";


class Pet extends Person{

    get Location(){
        return "BlueCross"
    }
    constructor(firstName,lastName){
       //call parent class constructor is mandotory thing 
       super(firstName,lastName);

    }
}
let pet= new Pet("joe","kale");
console.log(pet.fullName())
console.log(pet.getLocation())