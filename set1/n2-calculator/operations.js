// Practice example for Mikko Catinguel | IV-BSIT C (verify section)
// N2 - Arithmetic module | December 11, 2026
// AI-assisted learning example: ChatGPT. Study, adapt and test independently.

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) throw new Error('Cannot divide by zero.');
    return a / b;
};
const average = (...numbers) => numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
module.exports = { add, subtract, multiply, divide, average };
