class Car{
    brand_name;
    model_name;
    
    start(){
        console.log(this.model_name, "is ready to go....");
    }

    stop(){
        console.log(this.model_name, "engine turned off.")
    }

    constructor(brand_name, model_name){
        this.brand_name = brand_name;
        this.model_name = model_name;
    }
}

let fortuner = new Car("Toyota", "Fortuner");
fortuner.start();
fortuner.stop();
