
const fs = require("node:fs");
const { pipeline } = require("node:stream");
const { Transform } = require("node:stream");

const readable = fs.createReadStream("input.txt");

const uppercaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        callback(
            null,
            chunk.toString().toUpperCase()
        );
    }
});

const writable = fs.createWriteStream("output.txt");

pipeline(
    readable,
    uppercaseTransform,
    writable,
    error => {
        if (error) {
            console.error("Pipeline failed:", error);
        } else {
            console.log("File processed successfully");
        }
    }
);

// Buffer example
const buffer = Buffer.from("Hello JavaScript");

console.log(buffer);
console.log(buffer.toString());
console.log("Bytes:", buffer.length);
