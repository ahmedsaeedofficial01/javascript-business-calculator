/*
  app.js — connects the page (index.html) to the calculation
  functions in calculators.js.

  Pattern for every calculator:
  1. Read the input boxes and convert their text to numbers.
  2. Call the matching pure function from calculators.js.
  3. Show the result, or show the friendly error message if the
     function rejected the input (empty, negative, divide by zero...).
*/

// Read one input box by its id and return it as a number.
// An empty box becomes NaN, which calculators.js rejects with
// the message "Please enter a number for ...".
function readNumber(id) {
  const text = document.getElementById(id).value.trim();
  return text === "" ? NaN : Number(text);
}

// Show a successful result in the result paragraph.
function showResult(id, message) {
  const element = document.getElementById(id);
  element.textContent = message;
  element.classList.remove("error");
}

// Show an error message in the same paragraph, styled as an error.
function showError(id, error) {
  const element = document.getElementById(id);
  element.textContent = error.message;
  element.classList.add("error");
}

// Percent values are shown with up to 2 decimal places, e.g. 25% or 12.5%.
function formatPercent(value) {
  return `${Number(value.toFixed(2))}%`;
}

// Run one calculator safely: try the calculation, show result or error.
// "calculate" is a function that returns the message to display.
function run(resultId, calculate) {
  try {
    showResult(resultId, calculate());
  } catch (error) {
    showError(resultId, error);
  }
}

// --- 1. Profit & Loss ---------------------------------------------------
document.getElementById("btn-profit-loss").addEventListener("click", () => {
  run("pl-result", () => {
    const result = profitAndLoss(readNumber("pl-revenue"), readNumber("pl-cost"));
    const label = result.isLoss ? "Loss" : "Profit";
    const margin =
      result.marginPercent === null
        ? ""
        : ` (margin ${formatPercent(result.marginPercent)})`;
    return `${label}: ${formatPKR(Math.abs(result.profit))}${margin}`;
  });
});

// --- 2. Profit Margin -----------------------------------------------------
document.getElementById("btn-margin").addEventListener("click", () => {
  run("pm-result", () => {
    const result = profitMargin(readNumber("pm-revenue"), readNumber("pm-cost"));
    return `Profit: ${formatPKR(result.profit)} · Margin: ${formatPercent(result.marginPercent)}`;
  });
});

// --- 3. Revenue -------------------------------------------------------------
document.getElementById("btn-revenue").addEventListener("click", () => {
  run("rv-result", () => {
    const result = revenue(readNumber("rv-price"), readNumber("rv-units"));
    return `Revenue: ${formatPKR(result.revenue)}`;
  });
});

// --- 4. Total Cost ------------------------------------------------------------
document.getElementById("btn-cost").addEventListener("click", () => {
  run("tc-result", () => {
    const result = totalCost(
      readNumber("tc-fixed"),
      readNumber("tc-variable"),
      readNumber("tc-units")
    );
    return `Variable costs: ${formatPKR(result.variableCosts)} · Total cost: ${formatPKR(result.totalCost)}`;
  });
});

// --- 5a. Percentage: A is what percent of B? ----------------------------------
document.getElementById("btn-percent-of").addEventListener("click", () => {
  run("pc-result", () => {
    const result = percentOf(readNumber("pc-part"), readNumber("pc-whole"));
    return `Result: ${formatPercent(result.percent)}`;
  });
});

// --- 5b. Percentage change -------------------------------------------------------
document.getElementById("btn-percent-change").addEventListener("click", () => {
  run("ch-result", () => {
    const result = percentChange(readNumber("ch-old"), readNumber("ch-new"));
    const sign = result.percent > 0 ? "+" : "";
    return `Change: ${formatPKR(result.change)} (${sign}${formatPercent(result.percent)})`;
  });
});

// --- 6. Discount -------------------------------------------------------------------
document.getElementById("btn-discount").addEventListener("click", () => {
  run("dc-result", () => {
    const result = discount(readNumber("dc-price"), readNumber("dc-percent"));
    return `You save: ${formatPKR(result.savings)} · Final price: ${formatPKR(result.finalPrice)}`;
  });
});

// --- 7. Break-Even -------------------------------------------------------------------
document.getElementById("btn-break-even").addEventListener("click", () => {
  run("be-result", () => {
    const result = breakEven(
      readNumber("be-fixed"),
      readNumber("be-price"),
      readNumber("be-variable")
    );
    return (
      `Contribution per unit: ${formatPKR(result.contributionPerUnit)} · ` +
      `Break-even: ${result.units.toLocaleString("en-US")} units ` +
      `(revenue ${formatPKR(result.revenue)})`
    );
  });
});
