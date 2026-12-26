/*
  Tests for js/calculators.js using Node's built-in test runner.
  Run from the project folder with:  node --test
  No extra packages are needed.
*/

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  profitAndLoss,
  profitMargin,
  revenue,
  totalCost,
  percentOf,
  percentChange,
  discount,
  breakEven,
  formatPKR,
} = require("../js/calculators.js");

// --- Profit & Loss ----------------------------------------------------

test("profitAndLoss: profit when revenue is higher than cost", () => {
  const result = profitAndLoss(500000, 350000);
  assert.equal(result.profit, 150000);
  assert.equal(result.isLoss, false);
  assert.equal(result.marginPercent, 30);
});

test("profitAndLoss: loss when cost is higher than revenue", () => {
  const result = profitAndLoss(200000, 260000);
  assert.equal(result.profit, -60000);
  assert.equal(result.isLoss, true);
});

test("profitAndLoss: rejects negative revenue", () => {
  assert.throws(() => profitAndLoss(-1, 100), /cannot be negative/);
});

// --- Profit Margin ------------------------------------------------------

test("profitMargin: 25% margin example", () => {
  const result = profitMargin(200000, 150000);
  assert.equal(result.profit, 50000);
  assert.equal(result.marginPercent, 25);
});

test("profitMargin: zero revenue is rejected (no division by zero)", () => {
  assert.throws(() => profitMargin(0, 100), /greater than zero/);
});

// --- Revenue ------------------------------------------------------------

test("revenue: price x units", () => {
  assert.equal(revenue(2500, 120).revenue, 300000);
});

test("revenue: rejects negative units", () => {
  assert.throws(() => revenue(100, -5), /cannot be negative/);
});

// --- Total Cost -----------------------------------------------------------

test("totalCost: fixed + variable x units", () => {
  const result = totalCost(80000, 400, 500);
  assert.equal(result.variableCosts, 200000);
  assert.equal(result.totalCost, 280000);
});

// --- Percentage -----------------------------------------------------------

test("percentOf: 45 is 25% of 180", () => {
  assert.equal(percentOf(45, 180).percent, 25);
});

test("percentOf: zero whole is rejected", () => {
  assert.throws(() => percentOf(10, 0), /greater than zero/);
});

test("percentChange: growth from 80,000 to 100,000 is +25%", () => {
  const result = percentChange(80000, 100000);
  assert.equal(result.change, 20000);
  assert.equal(result.percent, 25);
});

test("percentChange: decrease gives a negative percent", () => {
  const result = percentChange(100000, 75000);
  assert.equal(result.change, -25000);
  assert.equal(result.percent, -25);
});

test("percentChange: zero old value is rejected", () => {
  assert.throws(() => percentChange(0, 100), /greater than zero/);
});

// --- Discount -------------------------------------------------------------

test("discount: 20% off PKR 10,000", () => {
  const result = discount(10000, 20);
  assert.equal(result.savings, 2000);
  assert.equal(result.finalPrice, 8000);
});

test("discount: percent above 100 is rejected", () => {
  assert.throws(() => discount(10000, 120), /between 0 and 100/);
});

// --- Break-Even -----------------------------------------------------------

test("breakEven: fixed 120,000, price 1,000, variable cost 600", () => {
  const result = breakEven(120000, 1000, 600);
  assert.equal(result.contributionPerUnit, 400);
  assert.equal(result.units, 300);
  assert.equal(result.revenue, 300000);
});

test("breakEven: units round up to a whole unit", () => {
  // 100,001 / 400 = 250.0025, so 251 units are needed.
  assert.equal(breakEven(100001, 1000, 600).units, 251);
});

test("breakEven: price equal to variable cost is impossible", () => {
  assert.throws(() => breakEven(120000, 600, 600), /impossible/);
});

test("breakEven: price below variable cost is impossible", () => {
  assert.throws(() => breakEven(120000, 500, 600), /impossible/);
});

// --- Formatting and input validation ---------------------------------------

test("formatPKR: groups thousands and rounds", () => {
  assert.equal(formatPKR(1234567.5), "PKR 1,234,568");
  assert.equal(formatPKR(-60000), "-PKR 60,000");
});

test("empty / non-number input is rejected with a friendly message", () => {
  assert.throws(() => revenue(NaN, 10), /Please enter a number/);
  assert.throws(() => discount("10000", 20), /Please enter a number/);
});
