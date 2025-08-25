// app.js
const math = require('./math-operations');

console.log("=== Kalkulator Modular ===");
console.log("Add (5 + 3):", math.add(5, 3));
console.log("Sub (10 - 4):", math.sub(10, 4));
console.log("Mul (6 * 7):", math.mul(6, 7));
console.log("Div (15 / 3):", math.div(15, 3));

// Test error handling
try {
  console.log("Div (10 / 0):", math.div(10, 0));
} catch (error) {
  console.log("Error:", error.message);
}
