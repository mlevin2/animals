const fs = require('fs');

const animals = fs.readFileSync('animals.txt').toString().trimEnd().split("\n");

// Parse command-line arguments
const args = process.argv.slice(2);
let limit = Infinity;
let randomize = false;

args.forEach(arg => {
    if (arg === '--random' || arg === '-r') {
        randomize = true;
    } else if (!isNaN(arg)) {
        limit = parseInt(arg);
    }
});

// Generate all pairs
const pairs = [];
for (let i = 0; i < animals.length; i++) {
    for (let j = (i + 1) % animals.length, count = 0; count < animals.length - 1; j = (j + 1) % animals.length, count++) {
        pairs.push([animals[i], animals[j]]);
    }
}

// Randomize if requested
if (randomize) {
    for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
}

// Output pairs up to the limit
const outputCount = Math.min(limit, pairs.length);
for (let i = 0; i < outputCount; i++) {
    console.log(`You're the ${pairs[i][0]} now, ${pairs[i][1]}!`);
}
