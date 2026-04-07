class Person{

    eat(){
        console.log("Eats food.");
    }

    sleep(){
        console.log("Sleeps everyday to restore energy.");
    }

}

class Engineer extends Person{

    work(){
        console.log("Making and dealing with machince");
    }

}

let kaif = new Engineer();
kaif.eat();
kaif.sleep();
kaif.work();