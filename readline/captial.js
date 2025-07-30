function capital(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (str.length === 0) {
    return "";
  }
  return str.at(0).toUpperCase() + str.slice(1);
}

console.log(capital("hello"));
console.log(capital(""));

function checkSpam(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (str.length === 0) {
    return false;
  }
  const lowerStr = str.toLowerCase();
  return lowerStr.includes("viagra") || lowerStr.includes("xxx");
}

function truncate(str, maxlength) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (str.length <= maxlength) {
    return str;
  }
  return str.slice(0, maxlength - 1) + "…";
}
console.log(checkSpam("buy ViAgRA now"));
console.log(checkSpam("free xxxxx"));
console.log(checkSpam("innocent rabbit"));

console.log(truncate("What I'd like to tell on this topic is:", 20));
console.log(truncate("Hi everyone!", 20));

function extractCurrencyValue(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (!str.startsWith("$")) {
    throw new Error("String must start with $");
  }
  const numberPart = str.slice(1);
  const value = parseFloat(numberPart);
  if (isNaN(value)) {
    throw new Error("Invalid currency value");
  }
  return value;
}

console.log(extractCurrencyValue("$120"));
console.log(extractCurrencyValue("100.50"));
