// 10-question self quiz covering variables, types, operators, conditions, and loops. (self quiz with myself)
const quizQuestions = [
  { question: "1. Which keyword prevents reassignment?", answer: "const" },
  { question: "2. What is typeof null?", answer: "object" },
  { question: "3. Strict equality check?", answer: "===" },
  { question: "4. Logical OR operator?", answer: "||" },
  { question: "5. Is empty string falsy or truthy?", answer: "falsy" },
  { question: "6. Remainder after 10 / 4?", answer: "2" },
  { question: "7. Stops fall-through in switch?", answer: "break" },
  { question: "8. Loop checking condition after body?", answer: "do-while" },
  { question: "9. Result of !false?", answer: "true" },
  { question: "10. Result of 3 ** 2?", answer: "9" }
];

for (let i = 0; i < quizQuestions.length; i++) {
  console.log(quizQuestions[i].question + " -> " + quizQuestions[i].answer);
}
