const test = require("node:test");
const assert = require("node:assert/strict");

const {
  calculateProductAmount,
  calculateCartTotal,
  calculateFinalPayable
} = require("../business-logic.js");

test("TC-01: Rs. 120 x quantity 2 returns Rs. 240", () => {
  assert.equal(calculateProductAmount(120, 2), 240);
});

test("TC-02: cart amounts 240, 60 and 120 total Rs. 420", () => {
  assert.equal(calculateCartTotal([240, 60, 120]), 420);
});

test("TC-03: empty cart total is Rs. 0", () => {
  assert.equal(calculateCartTotal([]), 0);
});

test("TC-04: subtotal Rs. 600 after 10% discount is Rs. 540", () => {
  assert.equal(calculateFinalPayable(600), 540);
});