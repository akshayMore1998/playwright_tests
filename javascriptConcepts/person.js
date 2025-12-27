class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }

    getDetails(){
        return `${this.name}`+" "+`${this.age}`
    }
}

export default Person;
