
const test = require("node:test");
const assert = require("node:assert/strict");

const { add, divide } = require("./math");

test("adds two numbers", () => {
    assert.equal(add(10, 20), 30);
});

test("divides two numbers", () => {
    assert.equal(divide(20, 5), 4);
});

test("throws error when dividing by zero", () => {
    assert.throws(
        () => divide(10, 0),
        /Cannot divide by zero/
    );
});

test("handles negative numbers", () => {
    assert.equal(add(-5, 10), 5);
});
