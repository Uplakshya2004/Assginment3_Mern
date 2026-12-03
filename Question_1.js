// Assignment 3, Question 1: array methods. Run with: node Question_1.js

const marks = [78, 45, 32, 90, 65];
const PASS_MARK = 40;

console.log("Original marks:", marks.join(", "));

console.log("\nEach mark (forEach):");
marks.forEach((mark) => console.log(mark));

const passed = marks.filter((mark) => mark >= PASS_MARK);
console.log("\nPassed (>= " + PASS_MARK + "):", passed.join(", "));

const updated = marks.map((mark) => mark + 5);
console.log("Marks + 5:", updated.join(", "));

function calculateAverage() {
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  return total / marks.length;
}

console.log("Average marks:", calculateAverage());
