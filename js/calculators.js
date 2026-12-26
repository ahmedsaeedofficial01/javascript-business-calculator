/*
  calculators.js — pure business calculation functions.

  "Pure" means each function only takes numbers and returns a result.
  It does not read the page (DOM), so the same code can be tested in
  Node (see tests/calculators.test.js) and used in the browser.

  Every function validates its inputs and throws an Error with a
  friendly message when the input cannot produce a meaningful result.
  The page (js/app.js) catches those errors and shows them to the user.
*/

// ---------------------------------------------------------------------
// Small validation helpers, shared by all calculators.
// ---------------------------------------------------------------------

// Make sure a value is a real number (not empty, not text, not NaN).
function requireNumber(value, label) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new Error(`Please enter a number for ${label}.`);
  }
  return value;
}

// Make sure a value is zero or positive (prices, costs, quantities...).
function requireNonNegative(value, label) {
  requireNumber(value, label);
  if (value < 0) {
    throw new Error(`${label} cannot be negative.`);
  }
  return value;
}

// Make sure a value is above zero (needed when we divide by it).
function requirePositive(value, label) {
  requireNumber(value, label);
  if (value <= 0) {
    throw new Error(`${label} must be greater than zero.`);
  }
  return value;
}

// ---------------------------------------------------------------------
// 1. Profit & Loss
//    Profit = Revenue - Total Cost
//    A negative result means a loss.
// ---------------------------------------------------------------------
function profitAndLoss(revenue, totalCost) {
  requireNonNegative(revenue, "Revenue");
  requireNonNegative(totalCost, "Total cost");

  const profit = revenue - totalCost;
  return {
    profit,
    isLoss: profit < 0,
    // Margin is only meaningful when there is some revenue.
    marginPercent: revenue > 0 ? (profit / revenue) * 100 : null,
  };
}

// ---------------------------------------------------------------------
// 2. Profit Margin
//    Margin % = (Profit / Revenue) x 100
//    Profit itself is Revenue - Cost, so we accept revenue and cost.
// ---------------------------------------------------------------------
function profitMargin(revenue, totalCost) {
  requirePositive(revenue, "Revenue"); // cannot divide by zero revenue
  requireNonNegative(totalCost, "Total cost");

  const profit = revenue - totalCost;
  return {
    profit,
    marginPercent: (profit / revenue) * 100,
  };
}

// ---------------------------------------------------------------------
// 3. Revenue
//    Revenue = Price per unit x Units sold
// ---------------------------------------------------------------------
function revenue(pricePerUnit, unitsSold) {
  requireNonNegative(pricePerUnit, "Price per unit");
  requireNonNegative(unitsSold, "Units sold");

  return { revenue: pricePerUnit * unitsSold };
}

// ---------------------------------------------------------------------
// 4. Total Cost
//    Total Cost = Fixed Costs + (Variable Cost per unit x Units)
//    Fixed costs stay the same (rent, salaries).
//    Variable costs grow with every unit produced (materials, packaging).
// ---------------------------------------------------------------------
function totalCost(fixedCosts, variableCostPerUnit, units) {
  requireNonNegative(fixedCosts, "Fixed costs");
  requireNonNegative(variableCostPerUnit, "Variable cost per unit");
  requireNonNegative(units, "Units");

  const variableCosts = variableCostPerUnit * units;
  return {
    variableCosts,
    totalCost: fixedCosts + variableCosts,
  };
}

// ---------------------------------------------------------------------
// 5a. Percentage: "What percent is A of B?"
//     Percent = (A / B) x 100
// ---------------------------------------------------------------------
function percentOf(part, whole) {
  requireNumber(part, "First value");
  requirePositive(whole, "Second value"); // cannot divide by zero

  return { percent: (part / whole) * 100 };
}

// ---------------------------------------------------------------------
// 5b. Percentage change: "How much did it grow or shrink?"
//     Change % = ((New - Old) / Old) x 100
// ---------------------------------------------------------------------
function percentChange(oldValue, newValue) {
  requirePositive(oldValue, "Old value"); // cannot divide by zero
  requireNumber(newValue, "New value");

  const change = newValue - oldValue;
  return {
    change,
    percent: (change / oldValue) * 100,
  };
}

// ---------------------------------------------------------------------
// 6. Discount
//    Savings     = Original Price x (Discount % / 100)
//    Final Price = Original Price - Savings
// ---------------------------------------------------------------------
function discount(originalPrice, discountPercent) {
  requireNonNegative(originalPrice, "Original price");
  requireNumber(discountPercent, "Discount percent");
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Discount percent must be between 0 and 100.");
  }

  const savings = originalPrice * (discountPercent / 100);
  return {
    savings,
    finalPrice: originalPrice - savings,
  };
}

// ---------------------------------------------------------------------
// 7. Break-Even Point
//    Break-even units = Fixed Costs / (Price - Variable Cost per unit)
//    "Price - Variable Cost" is called the contribution per unit:
//    how much each sale contributes towards covering fixed costs.
//    If the price is not higher than the variable cost, every sale
//    loses money and break-even is impossible.
// ---------------------------------------------------------------------
function breakEven(fixedCosts, pricePerUnit, variableCostPerUnit) {
  requireNonNegative(fixedCosts, "Fixed costs");
  requirePositive(pricePerUnit, "Price per unit");
  requireNonNegative(variableCostPerUnit, "Variable cost per unit");

  const contributionPerUnit = pricePerUnit - variableCostPerUnit;
  if (contributionPerUnit <= 0) {
    throw new Error(
      "Break-even is impossible: the price must be higher than the variable cost per unit."
    );
  }

  // You cannot sell part of a unit, so round UP to the next whole unit.
  const units = Math.ceil(fixedCosts / contributionPerUnit);
  return {
    contributionPerUnit,
    units,
    revenue: units * pricePerUnit,
  };
}

// ---------------------------------------------------------------------
// Formatting helper: 1234567.5 -> "PKR 1,234,568" (rounded, grouped).
// Kept here so the page and the tests format money the same way.
// ---------------------------------------------------------------------
function formatPKR(amount) {
  requireNumber(amount, "Amount");
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const grouped = Math.abs(rounded).toLocaleString("en-US");
  return `${sign}PKR ${grouped}`;
}

// Export for Node tests, without breaking the browser.
// In the browser there is no "module", so this block is skipped and
// the functions above are simply available as global functions.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    profitAndLoss,
    profitMargin,
    revenue,
    totalCost,
    percentOf,
    percentChange,
    discount,
    breakEven,
    formatPKR,
  };
}
