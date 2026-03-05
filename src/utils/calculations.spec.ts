import { performCalculation, formatDisplay } from './calculations';

describe('calculations utilities', () => {
  test('performCalculation handles basic operations', () => {
    expect(performCalculation(5, 3, '+')).toBe(8);
    expect(performCalculation(5, 3, '−')).toBe(2);
    expect(performCalculation(5, 3, '×')).toBe(15);
    expect(performCalculation(6, 3, '÷')).toBe(2);
    expect(performCalculation(6, 0, '÷')).toBeNaN();
    expect(performCalculation(7, 4, '%')).toBe(7 % 4);
  });

  test('formatDisplay adds spaces and handles strings', () => {
    expect(formatDisplay(12345)).toBe('12 345');
    expect(formatDisplay(12345.67)).toBe('12 345.67');
    expect(formatDisplay('12345')).toBe('12 345');
    expect(formatDisplay('foo')).toBe('foo');
    expect(formatDisplay(NaN)).toBe('Error');
  });
});
