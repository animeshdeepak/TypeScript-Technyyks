class Person {
  public name: string;
  age: number; // by default, this is public

  constructor(name: string, age?: number) {
    this.name = name;
    this.age = age || 0; // Default age to 0 if not provided
  }

  greet(): string {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

const person1 = new Person("Alice", 30);
console.log(person1.greet()); // Hello, my name is Alice and I am 30 years old.
console.log(person1.name); // Alice

/*
access modifiers:
- public: The member is accessible from anywhere. This is the default if no access modifier is specified.
- private: The member is only accessible within the class it is defined in.
- protected: The member is accessible within the class it is defined in and in subclasses (derived classes).
*/

// inheritance
class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    // if no implementation is provided in the subclass, this method will be called
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name); // Call the parent class constructor
  }

  makeSound(): void {
    console.log(`${this.name} barks.`);
  }
}

const dog = new Dog("Puppy");
dog.makeSound(); // Puppy barks.

// Abstract classes
abstract class Shape {
  // contains default constructor if not added
  // constructor() {}

  abstract area(): number; // Abstract method, must be implemented in derived classes
}

class Circle extends Shape {
  constructor(public radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

const circle = new Circle(5);
console.log(`Area of the circle: ${circle.area()}`); // Area of the circle: 78.53981633974483

// setters and getters
class Circle1 {
  private _radius: number;

  constructor(value: number) {
    this._radius = value;
  }

  get radius(): number {
    return this._radius;
  }

  set radius(value: number) {
    if (value < 0) {
      throw new Error("Radius cannot be negative.");
    }
    this._radius = value;
  }

  area(): number {
    return Math.PI * this._radius * this._radius;
  }
}

const circle1 = new Circle1(5);
console.log(circle1.radius); // 5
circle1.radius = 10; // Set new radius
console.log(circle1.radius); // 10
console.log(`Area of the circle: ${circle1.area()}`); // Area of the circle: 314.1592653589793
