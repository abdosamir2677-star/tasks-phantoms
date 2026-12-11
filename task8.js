// review 1: switch with break and default
let day = 6;
switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log("Weekday");
    break;
  case 6:
  case 7:
    console.log("Weekend");
    break;
  default:
    console.log("Invalid day");
}

// review 2: fizzbuzz practice on numbers 1 to 30
for (let n = 1; n <= 30; n++) {
  if (n % 15 === 0) {
    console.log(n, "FizzBuzz");
  } else if (n % 3 === 0) {
    console.log(n, "Fizz");
  } else if (n % 5 === 0) {
    console.log(n, "Buzz");
  } else {
    console.log(n);
  }
}