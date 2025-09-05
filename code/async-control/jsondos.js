let obj = { a: 1 };
for (let i = 0; i < 10; i++) {
  obj = { obj1: obj, [i]: i };
}

let start = process.hrtime();
const jsonString = JSON.stringify(obj);
let duration = process.hrtime(start);
console.log(`JSON.stringify took ${duration}`);

start = process.hrtime();
const index = jsonString.indexOf("nomatch");
duration = process.hrtime(start);
console.log(`String.indexOf took ${duration}`);

start = process.hrtime();
const jsonParsed = JSON.parse(jsonString);
duration = process.hrtime(start);
console.log(`JSON.parse took ${duration}`);
