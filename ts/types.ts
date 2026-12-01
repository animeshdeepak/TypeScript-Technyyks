let num: number = 12_345_67890;
console.log(num); // 1234567890

let num1: bigint = 1234567890123456789012345678901234567890n;
console.log(num1); // 1234567890123456789012345678901234567890n

let name: string = "John Doe";
console.log(name); // John Doe

let isActive: boolean = true;
console.log(isActive); // true

let numbers: number[] = [1, 2, 3, 4, 5];
console.log(numbers); // [1, 2, 3, 4, 5]

let fruits: string[] = ["apple", "banana", "cherry"];
console.log(fruits); // ['apple', 'banana', 'cherry']

let undefinedValue: undefined = undefined;
console.log(undefinedValue); // undefined

let nullValue: null = null;
console.log(nullValue); // null

let person: { name: string; age: number } = { name: "Alice", age: 30 };
console.log(person); // { name: 'Alice', age: 30 }

// can't add phone as object type is already defined
// person = { ...person, phone: "123-456-7890" };

// can modify the existing properties of the object
let copyPerson = { ...person, name: "Bob" };
console.log(copyPerson); // { name: 'Bob', age: 30 }

// tuples
let tuple: [string, number] = ["hello", 42];
console.log(tuple); // ['hello', 42]

// cons of tuples
tuple.push(0); // allowed, but not type-safe

let coordinates3D: [number, number, number] = [10, 20, 30]; // x, y, z axis
console.log(coordinates3D); // [10, 20, 30]

let response: [number, string] = [200, "Success"];
console.log(response); // [200, 'Success']

// union types
let unionType: string | number = "hello";
console.log(unionType); // hello
unionType = 42;
console.log(unionType); // 42

let anyType: any = "hello";
anyType = 42;
console.log(anyType); // 42

// unknown type
let unknownType: unknown = "hello";
console.log(unknownType); // hello
unknownType = 42;
console.log(unknownType); // 42

let notSure: unknown = "a";
if (typeof notSure === "string") {
  console.log(notSure.toUpperCase()); // A
} else {
  console.log("not a string");
}

// void datatype
let voidType: void = undefined;
console.log(voidType); // undefined

function logMessage(message: string): void {
  console.log(message);
  //   return null; // Error: Type 'null' is not assignable to type 'void'
  return undefined; // void function can return undefined
}
logMessage("Hello, World!"); // Hello, World!

let nullType: null = null;
console.log(nullType); // null

let undefinedType: undefined = undefined;
console.log(undefinedType); // undefined

// never type
let neverType: never;
// neverType = "hello"; // Error: Type 'string' is not assignable to type 'never'

function throwError(message: string): never {
  throw new Error(message);
}
// throwError("This is an error message"); // This will throw an error and never return

function infiniteLoop(): never {
  while (true) {
    // do something indefinitely
  }
}
// infiniteLoop(); // This will run indefinitely and never return

// enum are 0 indexed by default, but you can assign string values to them
enum Color {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

// returns the string value of the enum
console.log(Color.Blue); // 'blue'

enum Size {
  Small = 1,
  Medium,
  Large,
}

// optimized .js for this
// const enum Size {
//   Small = 1,
//   Medium,
//   Large,
// }

const size: Size = Size.Medium;
console.log(`size: ${size}`); // 2

// ============================ //

// type inference:
let inferredString = "Hello, TypeScript!";

// type assertion:
let someValue: any = "This is a string";
let _length: number = (someValue as string).length;
console.log(_length); // 16

// type narrow:
function printId(id: number | string) {
  if (typeof id === "string") {
    console.log(`id is a string: ${id.toUpperCase()}`);
  } else {
    console.log(`id is a number: ${id}`);
  }
}
