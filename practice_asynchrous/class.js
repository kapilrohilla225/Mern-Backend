//creating classes and how differnce behavior with prototype functionality
//classes are creating template of objects 

//jo bahar prototype keyword se prototype function bana rahe the uski need nhi hai ab


// classes se prototype banane me aasani ho gayi hai class ke ander hi ek function bana do bas
class person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    talk() {
        console.log(`Hi, I am ${this.name}`);
    }
}

let p1 = new person("amma",25); 

//Inheritence Feature Implementation

class Detail {
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi , I am ${this.name}`);
    }
}


class Student extends Detail{
    constructor(name,age,marks){
        super(name,age);
        this.marks = marks;
    }
}

let std1 = new Student("kapil",19,100);

class Teacher extends Detail{
    constructor(name,age,subject){
        super(name,age);
        this.subject = subject;
    }
}

let t1 = new Teacher("Sabina",23,"physics");