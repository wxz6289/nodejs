import { resolve, join } from "node:path";
console.log(resolve("foo/bar", "../king", "test.txt"));
console.log(join("foo/bar", "../king", "test.txt"));
console.log(resolve("test.txt"));
