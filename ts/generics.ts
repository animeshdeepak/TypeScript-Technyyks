// function
function identity<T>(arg: T): T {
  return arg;
}

// generic type
console.log(identity<string>("myString"));
console.log(identity<number>(100));

// interface
interface KeyPair<K, V> {
  key: K;
  value: V;
}

let pair: KeyPair<number, string> = {
  key: 1,
  value: "One",
};

// constraints

/*
this generic means:
that the type parameter T must have a length property of type number.
*/
function loggingIdentity<T extends { length: number }>(arg: T): number {
  return arg.length;
}

console.log(loggingIdentity("Hello")); // 5
console.log(loggingIdentity([1, 2, 3])); // 3
console.log(loggingIdentity({ length: 10, value: "Test" })); // 10
console.log(loggingIdentity({ length: 5 })); // 5
// Error: Argument of type 'boolean' is not assignable to parameter of type '{ length: number; }'.
// console.log(loggingIdentity(false));

// generic class
class Box<T> {
  constructor(public _value: T) {}

  getContent(): T {
    return this._value;
  }
}

const box1 = new Box<string>("Hello");
console.log(box1.getContent()); // Hello

const box2 = new Box<number>(42);
console.log(box2.getContent()); // 42
