class Parent{
    m(){
        console.log("parent class method");
    }

    constructor(){
        console.log("parent class cons.")
    }
}

class Child extends Parent{
    m(){
        console.log("child class method");
    }

    constructor(){
        console.log("child class cons.");
        super();
        super.m();
    }
}

new Child().m();