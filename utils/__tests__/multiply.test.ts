import { multiply } from '../multiply';

describe('multiply', () => {
//   it('multiplies two positive numbers', () => {
//     expect(multiply(2, 3)).toBe(6);
//   });

  it('multiplies by zero', () => {
    expect(multiply(0, 100)).toBe(0);
  });

  it('multiplies negative numbers', () => {
    expect(multiply(-2, -5)).toBe(10);
  });

  it('multiplies a positive and a negative number', () => {
    expect(multiply(-4, 3)).toBe(-12);
  });
});
