import Person from "./person.js";



class Student extends Person{

    constructor(name,age,grade){
        super(name,age);
        this.grade=grade;
    }

//method to get STudenet details
    getStudentDetails(){
        const parentDetails=super.getDetails();
        console.log("Printing parent details:- "+parentDetails)
        return `${parentDetails}, Grade:${this.grade}`
    }
}

export default Student;