import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ToggleButton from '../ToggleButton';

describe('ToggleButton', () => {
  it('changes text when button is pressed', () => {
    const { getByText, getByTestId } = render(<ToggleButton />);

    // Initial state
    expect(getByText('Press the Button')).toBeTruthy();

    // Press the button
    fireEvent.press(getByTestId('toggle-button'));

    // New state
    expect(getByText('Button Pressed')).toBeTruthy();
  });

  it('toggles back when pressed again', () => {
    const { getByText, getByTestId } = render(<ToggleButton />);

    fireEvent.press(getByTestId('toggle-button')); // First press
    expect(getByText('Button Pressed')).toBeTruthy();

    fireEvent.press(getByTestId('toggle-button')); // Second press
    expect(getByText('Press the Button')).toBeTruthy();
  });
});
