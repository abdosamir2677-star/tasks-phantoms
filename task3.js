/*
  Differences between var, let, and const and Best Practices:
  1. var: Function-scoped (or global), allows redeclaration and reassignment. Avoid in modern JS.
  2. let: Block-scoped, allows reassignment, does not allow redeclaration in the same scope.
  3. const: Block-scoped, does not allow reassignment or redeclaration. Must be initialized when declared.
  Best Practice: Use const by default, use let only when the value needs to change.
*/

const fullName = "Abdelrahman samir";
let age = 19;
const city = "Alex";
let isStudent = true;
const major = "Information Technology";
let currentScore = 90;
const birthYear = 2007;
let hasLaptop = true;
const teamName = "Phantoms";
let completedTasks = 2;

age = 20;
completedTasks = 3;
console.log("Updated let variables:", { fullName, age, city, isStudent, major, currentScore, birthYear, hasLaptop, teamName, completedTasks });

try {
  city = "Cairo";
} catch (error) {
  console.error("Expected const error:", error.message);
}