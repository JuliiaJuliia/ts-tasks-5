// Абстрактный класс Animal
abstract class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeSound(): string;
}

// Класс Dog
class Dog extends Animal {
    makeSound(): string {
        return "Bark";
    }
}

// Класс Cat
class Cat extends Animal {
    makeSound(): string {
        return "Meow";
    }
}

// Массив животных
const animals: Animal[] = [new Dog("Buddy"), new Cat("Whiskers")];

animals.forEach(animal => {
    console.log(`${animal.name}: ${animal.makeSound()}`);
});

