abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    public printName(): void {
        console.log(`Animal name: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
        console.log("gâu gâu");
    }
}

const myCat: Animal = new Cat("Mèo méo meo mèo meo");
const myDog: Animal = new Dog("Doggg");

myCat.printName();    
myCat.makeNoise();   

myDog.printName();  
myDog.makeNoise();   