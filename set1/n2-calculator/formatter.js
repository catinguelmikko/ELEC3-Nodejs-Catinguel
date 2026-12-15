// Practice example for Mikko Catinguel | IV-BSIT C (verify section)
// N2 - Formatting module | December 11, 2026
// AI-assisted learning example: ChatGPT. Study, adapt and test independently.

const symbols = { add: '+', subtract: '-', multiply: '*', divide: '/' };
const formatResult = (operation, numbers, result) => {
    const expression = operation === 'average'
        ? `Average(${numbers.join(', ')})`
        : numbers.join(` ${symbols[operation]} `);
    return `${expression} = ${result}`;
};
module.exports = { formatResult };
