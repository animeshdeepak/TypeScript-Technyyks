let a: number = 1;
a = 10;

function add1(a: number, b: number): number {
  return a + b; // type checking
}
const y = add1(1, a);
console.log(y); // 3
