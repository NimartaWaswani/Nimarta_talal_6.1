/**
 * @format
 */

import React from 'react';
import { multiply } from '../utils/multiply';
// import ReactTestRenderer from 'react-test-renderer';
// import { sum } from './sum.test.js';
// import App from '../App';

// test('renders correctly', async () => {
//   await ReactTestRenderer.act(() => {
//     ReactTestRenderer.create(<App />);
//   });
// });


it('multiplies two positive numbers', () => {
    expect(multiply(2, 3)).toBe(6);
  });
// test('adds two numbers', () => {
// expect(sum(2, 3)).toBe(5);
// });
