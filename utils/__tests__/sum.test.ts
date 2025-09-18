import { sum } from '../sum';

describe('sum', () => {
//   it('multiplies two positive numbers', () => {
//     expect(sum(2, 3)).toBe(6);
//   });

  it('sum by zero', () => {
    expect(sum(0, 100)).toBe(100);
  });

  it('sum negative numbers', () => {
    expect(sum(-2, -5)).toBe(-7);
  });

  it('sum a positive and a negative number', () => {
    expect(sum(-4, 3)).toBe(-1);
  });
});
