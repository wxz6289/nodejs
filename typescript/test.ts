const user: { name: string; age: number } = {
  name: "Alice",
  age: 30,
};
console.log(user);

enum MyEnum {
  First = "FIRST",
  Second = "SECOND",
}

console.log(MyEnum.First);
export default user;

// node --experimental-transform-types typescript/test.ts
// --experimental-strip-types v23.6 默认情况下启用
// --experimental-transform-types
// node --import=tsx typescript/test.ts
// npx tsx typescript/test.ts
