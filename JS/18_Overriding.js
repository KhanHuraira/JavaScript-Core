class Human{
    eat(){
        console.log("Eats foods.");
    }
}

class Vegetarian extends Human{
    eat(){
        console.log("Eats veg foods.");
    }
}

class NonVegetarian extends Human{
    eat(){
        console.log("Eats non-veg foods.");
    }
}

new Human().eat();
new Vegetarian().eat();
new NonVegetarian().eat();