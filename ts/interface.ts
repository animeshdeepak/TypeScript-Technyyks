interface Person {
  name?: string; // optional field
  age: number;
  greet(): void;
  nameste: () => void;
}

function nameste() {
  console.log("Namaste!");
}

let person: Person = {
  // let person: { name: string; age: number; greet(): void } = {
//   name: "Alice",
  age: 30,
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`,
    );
  },
  nameste: nameste,
  // Error: 'phone' does not exist in type 'Person'.
  // phone: "123-456-7890"
};

person.greet(); // Hello, my name is Alice and I am 30 years old.
person.nameste(); // Namaste!

// interface with function types
interface MathOp {
  (a: number, b: number): number;
}

const add: MathOp = (a, b) => a + b;
const subtract: MathOp = (a, b) => a - b;

console.log(`Addition: ${add(5, 3)}`); // 8
console.log(`Subtraction: ${subtract(5, 3)}`); // 2

// type alias
// tyoe AliasName = TypeDefinition // syntax
type userId = string;
let user1: userId = "user123";

type Person1 = {
  name: string;
  age: number;
};

let person1: Person1 = { name: "Bob", age: 25 };
console.log(`Person 1: ${person1.name}, Age: ${person1.age}`);

type ID = string | number;
let userId1: ID = "user456";
let userId2: ID = 789;

// difference between interface and type alias

interface User {
  name: string;
  age: number;
}

// this only works with interface, not type alias
interface User {
  email: string;
}

// extending interface
interface Customer extends User {
  customerId: string;
}

let customer: Customer = {
  name: "Charlie",
  age: 28,
  customerId: "C123",
  email: "charlie@example.com",
};

type Vehicle = {
  make: string;
  model: string;
};

// & -> intersection type
type Car = Vehicle & {
  isElectric?: boolean; // optinal field
};

let myCar: Car = {
  make: "Tesla",
  model: "Model 3",
  isElectric: true,
};

// function type alias
type mathOp = (a: number, b: number) => number;

const multiply: mathOp = (a, b) => a * b;
const divide: mathOp = (a, b) => a / b;

console.log(`Multiplication: ${multiply(6, 3)}`); // 18
console.log(`Division: ${divide(6, 3)}`); // 2

type status = "active" | "inactive" | "pending";
let userStatus: status = "active";

type Tree = {
  value: number;
  children?: Tree[];
};

let tree: Tree = {
  value: 1,
  children: [
    {
      value: 2,
      children: [],
    },
    {
      value: 3,
      children: [
        {
          value: 4,
          children: [],
        },
      ],
    },
  ],
};

// intersection types
let config: { server: string; port: number } & {
  secure: boolean;
  timeout: number;
} = {
  server: "localhost",
  port: 8888,
  secure: true,
  timeout: 5000,
};
