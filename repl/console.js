const x = 10;
const y = 20;
let z = x + y;

console.count(`label1`);
z = x * y;
console.count(`label1`);
console.countReset(`label1`);
console.count(`label1`);
console.log(`z = ${z}`);
