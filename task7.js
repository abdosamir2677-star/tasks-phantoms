// multiplication table using for
let num = 5;
for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}

// sum from 1 to 100 using while
let sum = 0;
let current = 1;
while (current <= 100) {
  sum += current;
  current++;
}
console.log("Sum 1 to 100:", sum);

// fizzbuzz from 1 to 100
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// do-while example (runs at least once)
let count = 1;
do {
  console.log("do-while count:", count);
  count++;
} while (count <= 3);