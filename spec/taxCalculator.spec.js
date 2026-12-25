const {
  calculateTax,
  calculateTotal,
  takeHome,
  roundToTwoDecimals,
  calculateBracketTax,
} = require('../taxCalculator.js');

describe('taxCalculator', function () {
  it('calculates the correct tax for a given income and rate', function () {
    expect(calculateTax(50000, 0.2)).toBe(10000);
  });

  it('returns 0 tax when income is 0', function () {
    expect(calculateTax(0, 0.25)).toBe(0);
  });

  it('calculates the total income including tax', function () {
    expect(calculateTotal(10000, 0.15)).toBe(11500);
  });

  it('rounds monetary values to two decimal places', function () {
    expect(roundToTwoDecimals(12.345)).toBe(12.35);
  });

  it('calculates bracketed tax across multiple tax brackets', function () {
    const brackets = [
      { upper: 10000, rate: 0.1 },
      { upper: 50000, rate: 0.2 },
    ];
    // 10000*0.1 + 10000*0.2 = 1000 + 2000 = 3000
    expect(calculateBracketTax(20000, brackets)).toBe(3000);
  });

  it('returns the correct take-home amount after tax', function () {
    expect(takeHome(40000, 0.2)).toBe(32000);
  });

  it('handles negative income by returning 0 tax', function () {
    expect(calculateTax(-5000, 0.2)).toBe(0);
  });
});
