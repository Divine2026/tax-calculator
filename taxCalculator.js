/**
 * taxCalculator.js
 * Core tax math for the Paradise Tax Calculator (C9 - Cloud Native, DevOps,
 * Agile, NoSQL final project). Pure functions so Jasmine can unit-test them.
 */

function calculateTax(income, taxRate) {
  if (income < 0) income = 0;
  return income * taxRate;
}

function calculateTotal(income, taxRate) {
  return income + calculateTax(income, taxRate);
}

function takeHome(income, taxRate) {
  return income - calculateTax(income, taxRate);
}

function roundToTwoDecimals(value) {
  return Math.round(value * 100) / 100;
}

// brackets: [{upper: 10000, rate: 0.10}, {upper: 50000, rate: 0.20}, ...]
function calculateBracketTax(income, brackets) {
  if (income < 0) income = 0;
  var tax = 0;
  var prev = 0;
  for (var i = 0; i < brackets.length; i++) {
    var b = brackets[i];
    if (income > b.upper) {
      tax += (b.upper - prev) * b.rate;
    } else {
      tax += (income - prev) * b.rate;
      break;
    }
    prev = b.upper;
  }
  return tax;
}

function isValidIncome(income) {
  return typeof income === 'number' && !isNaN(income) && income >= 0;
}

// Node / Jasmine (CommonJS) export; in the browser this script attaches to window.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calculateTax: calculateTax,
    calculateTotal: calculateTotal,
    takeHome: takeHome,
    roundToTwoDecimals: roundToTwoDecimals,
    calculateBracketTax: calculateBracketTax,
    isValidIncome: isValidIncome,
  };
}
