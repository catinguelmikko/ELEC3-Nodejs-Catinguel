// Practice example for Mikko Catinguel | IV-BSIT C (verify section)
// N3 - File manager | December 11, 2026
// AI-assisted learning example: ChatGPT. Study, adapt and test independently.

const fs = require('fs');
const path = require('path');
const folder = path.join(__dirname, 'files');
const [action, name, ...words] = process.argv.slice(2);
console.log('Mikko Catinguel | N3 - File Manager');
try {
    fs.mkdirSync(folder, { recursive: true });
    if (action === 'list') {
        for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
            if (!entry.isFile()) continue;
            const fullPath = path.join(folder, entry.name);
            console.log('Path:', fullPath);
            console.log('Name:', path.basename(fullPath));
            console.log('Extension:', path.extname(fullPath));
            console.log('Contents:', fs.readFileSync(fullPath, 'utf8'));
        }
    } else {
        if (!['create', 'read', 'update', 'delete'].includes(action)) throw new Error('Choose create, read, update, delete or list.');
        if (!name || path.basename(name) !== name || name.includes('\\') || path.extname(name).toLowerCase() !== '.txt') throw new Error('Enter a simple .txt filename.');
        const file = path.join(folder, name);
        if (action === 'create') {
            fs.writeFileSync(file, words.join(' ') + '\n', { flag: 'wx' });
            console.log('Created:', name);
        } else if (action === 'read') {
            console.log(fs.readFileSync(file, 'utf8'));
        } else if (action === 'update') {
            if (!fs.existsSync(file)) throw new Error('File not found.');
            fs.appendFileSync(file, words.join(' ') + '\n');
            console.log('Updated:', name);
        } else {
            fs.unlinkSync(file);
            console.log('Deleted:', name);
        }
    }
} catch (error) {
    console.error(error.code === 'ENOENT' ? 'File not found.' : error.message);
    process.exitCode = 1;
}
