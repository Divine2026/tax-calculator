// script.js - UI glue for the Paradise Tax Calculator.
document.addEventListener('DOMContentLoaded', function () {
  var calcBtn = document.getElementById('calcBtn');
  calcBtn.addEventListener('click', calculate);
  document.getElementById('income').addEventListener('input', calculate);
  document.getElementById('taxRate').addEventListener('input', calculate);
  calculate();
});

function calculate() {
  var income = parseFloat(document.getElementById('income').value) || 0;
  var ratePct = parseFloat(document.getElementById('taxRate').value) || 0;
  var taxRate = ratePct / 100;

  var tax = roundToTwoDecimals(calculateTax(income, taxRate));
  var total = roundToTwoDecimals(calculateTotal(income, taxRate));
  var takeHomeAmount = roundToTwoDecimals(takeHome(income, taxRate));

  document.getElementById('taxResult').textContent = formatCurrency(tax);
  document.getElementById('totalResult').textContent = formatCurrency(total);
  document.getElementById('takeHomeResult').textContent = formatCurrency(takeHomeAmount);
}

function formatCurrency(value) {
  return '$' + value.toFixed(2);
}
