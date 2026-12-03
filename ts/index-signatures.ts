interface StringArray {
  [index: number]: string;
}

let myStringArray: StringArray = ["hello", "world"];
console.log(myStringArray[0]); // Output: hello

interface FruitPrices {
  [fruit: string]: number;
}

let prices: FruitPrices = {
  apple: 1.5,
  banana: 0.75,
  orange: 1.25,
};
console.log(prices["apple"]); // Output: 1.5
