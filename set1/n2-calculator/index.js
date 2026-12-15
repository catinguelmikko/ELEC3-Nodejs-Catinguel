// Practice example for Mikko Catinguel | IV-BSIT C (verify section)
// N2 - Modular calculator | December 11, 2026
// AI-assisted learning example: ChatGPT. Study, adapt and test independently.

const path = require('path');
const operations = require('./operations');
const { formatResult } = require('./formatter');
const [operation, ...args] = process.argv.slice(2);
console.log('Mikko Catinguel | N2 - Modular Calculator');
try {
    if (!Object.hasOwn(operations, operation)) {
        throw new Error(`Unknown operation. Usage: node ${path.basename(__filename)} add 12 8`);
    }
    const numbers = args.map(Number);
    if (args.some(a => !a.trim()) || numbers.some(n => !Number.isFinite(n))) {
        throw new Error('Enter valid numbers.');
    }
    if (operation === 'average' ? numbers.length < 2 : numbers.length !== 2) {
        throw new Error('Enter two numbers, or two or more for average.');
    }
    console.log(formatResult(operation, numbers, operations[operation](...numbers)));
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
