// 1. Grade conversion using if / else if / else
let score = 84;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else if (score >= 60) {
  grade = "D";
} else {
  grade = "F";
}

console.log(" Your Score is:", score, "-> Your Grade is :", grade);

// 2. Leap year check
let year = 2026;
let isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

if (isLeapYear) {
  console.log(year + " is a leap year");
} else {
  console.log(year + " is not a leap year");
}

// 3. Days of the week using switch statment
let dayNumber = 3;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = "Saturday";
    break;
  case 2:
    dayName = "Sunday";
    break;
  case 3:
    dayName = "Monday";
    break;
  case 4:
    dayName = "Tuesday";
    break;
  case 5:
    dayName = "Wednesday";
    break;
  case 6:
    dayName = "Thursday";
    break;
  case 7:
    dayName = "Friday";
    break;
  default:
    dayName = "Invalid day";
}

console.log(" The Day that you have chosen is :", dayName);