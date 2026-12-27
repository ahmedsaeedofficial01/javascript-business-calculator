# JavaScript Business Calculator

[![Tests](https://github.com/ahmedsaeedofficial01/javascript-business-calculator/actions/workflows/tests.yml/badge.svg)](https://github.com/ahmedsaeedofficial01/javascript-business-calculator/actions/workflows/tests.yml)

A clean, responsive web app with seven practical business calculators, built with plain HTML, CSS and JavaScript — no frameworks and no external assets. By Ahmed Saeed, a BBA student at Pir Mehr Ali Shah Arid Agriculture University Rawalpindi (PMAS-AAUR) learning JavaScript through real projects.

**Live demo:** https://ahmedsaeedofficial01.github.io/javascript-business-calculator/

## Overview

Business students and small businesses repeat the same calculations again and again: profit, margin, revenue, cost, percentages, discounts and break-even. This app puts them in one page. Every calculator shows its formula, starts with a worked example, validates the inputs with friendly error messages, and formats money results in PKR.

## Problem it solves

Manual business calculations are slow and easy to get wrong, especially break-even and margin. This tool makes each calculation instant, shows the formula being used so the user learns while calculating, and refuses impossible inputs (for example a break-even price that is not higher than the variable cost) instead of showing a misleading number.

## Features

- **Profit & Loss** — profit or loss, plus margin when revenue exists
- **Profit Margin** — margin percentage from revenue and cost
- **Revenue** — price per unit × units sold
- **Total Cost** — fixed costs plus variable cost per unit × units
- **Percentage** — "A is what percent of B?" and percentage change (growth/shrinkage)
- **Discount** — savings and final price
- **Break-Even** — contribution per unit, break-even units (rounded up to a whole unit) and break-even revenue
- Input validation: empty fields, negative values where invalid, division by zero, discount outside 0–100%, and impossible break-even all produce clear error messages
- Accessible labelled inputs, keyboard friendly, mobile responsive
- Calculation logic is separated into pure functions and covered by automated tests

## Business use of each calculator

| Calculator | Typical business use |
| --- | --- |
| Profit & Loss | Checking whether a product line or month actually made money |
| Profit Margin | Comparing profitability between products with different prices |
| Revenue | Estimating sales value from price and expected units |
| Total Cost | Budgeting fixed overheads plus per-unit production cost |
| Percentage | Working out growth, shrinkage or a share of a total |
| Discount | Pricing a promotion and seeing the final selling price |
| Break-Even | Finding how many units must be sold before costs are covered |

## Formulas

| Calculator | Formula |
| --- | --- |
| Profit | Revenue − Total Cost |
| Profit margin % | (Profit ÷ Revenue) × 100 |
| Revenue | Price per unit × Units sold |
| Total cost | Fixed Costs + (Variable Cost per unit × Units) |
| Percent of | (A ÷ B) × 100 |
| Percentage change | ((New − Old) ÷ Old) × 100 |
| Discount savings | Original Price × Discount % ÷ 100 |
| Break-even units | Fixed Costs ÷ (Price − Variable Cost per unit) |

## Examples (real computed results)

These are the prefilled examples in the app, verified by the automated tests:

| Calculator | Inputs | Result |
| --- | --- | --- |
| Profit & Loss | Revenue PKR 500,000, cost PKR 350,000 | Profit PKR 150,000 (margin 30%) |
| Profit Margin | Revenue PKR 200,000, cost PKR 150,000 | Profit PKR 50,000, margin 25% |
| Revenue | PKR 2,500 × 120 units | PKR 300,000 |
| Total Cost | Fixed PKR 80,000 + PKR 400 × 500 units | Variable PKR 200,000, total PKR 280,000 |
| Percent of | 45 of 180 | 25% |
| Percentage change | PKR 80,000 → PKR 100,000 | +PKR 20,000 (+25%) |
| Discount | 20% off PKR 10,000 | Save PKR 2,000, final price PKR 8,000 |
| Break-Even | Fixed PKR 120,000, price PKR 1,000, variable cost PKR 600 | Contribution PKR 400/unit, break-even 300 units, revenue PKR 300,000 |

## Technologies used

- HTML5
- CSS3
- JavaScript (plain, no frameworks)
- Node.js built-in test runner for automated tests (development only)

## Screenshot

![JavaScript Business Calculator interface](assets/calculator.png)

The app can also be previewed locally by opening `index.html` in a browser, or used directly via the [live demo](https://ahmedsaeedofficial01.github.io/javascript-business-calculator/).

## Installation or setup

No installation is required to use the calculators.

1. Download or clone this repository.
2. Open `index.html` in any modern web browser.

Optionally, serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

To run the automated tests (Node.js required, no packages to install):

```bash
node --test
```

## Tests

The calculation logic is covered by 21 automated tests using Node's built-in test runner (no packages to install):

```bash
node --test
```

Actual test output (26 December 2026, Node 24):

```text
ℹ tests 21
ℹ pass 21
ℹ fail 0
```

The same suite runs automatically on every push via GitHub Actions.

## How to use

1. Choose a calculator from the top navigation or scroll to it.
2. Replace the example numbers with your own.
3. Click the calculate button and read the result under the inputs.
4. If an input is empty, negative where it should not be, or would cause division by zero, a friendly error explains what to fix.

## Project structure

```text
javascript-business-calculator/
├── index.html              Page structure and calculator sections
├── css/
│   └── styles.css          Deep-green/neutral theme, responsive layout
├── js/
│   ├── calculators.js      Pure calculation functions with validation
│   └── app.js              Connects the page inputs/buttons to the functions
├── tests/
│   └── calculators.test.js Automated tests (Node built-in test runner)
├── assets/
│   └── calculator.png      Interface screenshot
├── .github/workflows/tests.yml  CI: runs the Node test suite
├── README.md
├── LICENSE
└── .gitignore
```

The calculation functions in `js/calculators.js` do not touch the page, so the exact same code runs in the browser and in the Node tests.

## What I learned

- Writing pure JavaScript functions that take inputs, validate them, and return results
- Handling errors with `throw` and `try/catch` so users see friendly messages
- Connecting HTML inputs and buttons to JavaScript with `addEventListener`
- Formatting money and percentages for display
- Writing automated tests with Node's built-in test runner
- Business formulas: margin, contribution per unit, and why break-even units round up

## Limitations and future improvements

- Money is formatted in PKR only; other currencies could be added
- Results round money to whole rupees; paisa-level precision is not shown
- No tax, interest, loan or currency-conversion calculators yet
- Inputs are not saved between visits
- Future ideas: EMI/loan calculator, markup vs margin comparison, charts, and a dark-mode toggle

## AI assistance disclosure

Developed with AI assistance. Ahmed defined the requirements and the business formulas, and the implementation was reviewed and tested against known example values. The code is commented in plain language so each function can be explained and maintained.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
