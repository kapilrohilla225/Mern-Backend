let arr = [1,2,3,4,5];

let std1 = {
    name:"std1",
    age:20,
    talk: () =>{
        return ("std1 Talking");
    }
};

let std2 = {
    name:"std2",
    age:15,
    talk: () =>{
        return ("std2 Talking");
    }
};
//talk function taking memory for different objects


//factory functions

function personMaker(name,age){
    const person = {
        name: name,
        age: age,
        talk: () =>{
            console.log(`Hello ${this.name}`);
        }
    };
    return person;
}

//p1 & p2 and taking different copies
let p1 = personMaker("kapil",15);
let p2 = personMaker("kapil",19);

//After Factory Function Upgrade with new Keyword 
//constructor Method These are not return anything & start with a capital letter 
function person(name,age){
    this.name = name;
    this.age = age;
    // yaha use nhi hota ye as a outer prototype hota hai
    // talk = () => {
    //     console.log(`This Side ${name}`);
    // } 
}

person.prototype.talk = function () {
    console.log(`Hi my name is ${this.name}`);
}

let c1 = new person("adam",21);
let c2 = new person("apple",22);