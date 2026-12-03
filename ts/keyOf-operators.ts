interface ObjectWithKeys {
  firstKey: string;
  secondKey: number;
  thirdKey: boolean;
}

type KeyOfObject = keyof ObjectWithKeys; // "firstKey" | "secondKey" | "thirdKey"

let key: KeyOfObject = "firstKey"; // valid
console.log(key); // Output: firstKey
