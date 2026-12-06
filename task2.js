let strVal = "2007";
let numVal = 7;
let boolVal = true;
let undefVal;
let nullVal = null;

console.log(" Before Conversion ");
console.log("strVal:", strVal, "| typeof:", typeof strVal);
console.log("numVal:", numVal, "| typeof:", typeof numVal);
console.log("boolVal:", boolVal, "| typeof:", typeof boolVal);
console.log("undefVal:", undefVal, "| typeof:", typeof undefVal);
console.log("nullVal:", nullVal, "| typeof:", typeof nullVal);

let numToStr = String(numVal);
let boolToStr = String(boolVal);
let strToNum = Number(strVal);
let boolToNum = Number(boolVal);
let badNum = Number("abc");

console.log("After Conversion ");
console.log("numToStr:", numToStr, "| typeof:", typeof numToStr);
console.log("boolToStr:", boolToStr, "| typeof:", typeof boolToStr);
console.log("strToNum:", strToNum, "| typeof:", typeof strToNum);
console.log("boolToNum:", boolToNum, "| typeof:", typeof boolToNum);
console.log("badNum:", badNum, "| typeof:", typeof badNum);