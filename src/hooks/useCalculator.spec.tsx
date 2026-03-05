import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';
import { useCalculator } from './useCalculator';
import React from 'react';

// helper component to expose hook state for testing
const HookTester: React.FC<{ onChange: (state: any) => void }> = ({ onChange }) => {
  const calc = useCalculator();
  React.useEffect(() => {
    onChange(calc);
  }, [calc, onChange]);
  return null;
};

describe('useCalculator hook via HookTester', () => {
  it('updates state as buttons are clicked', async () => {
    const user = userEvent.setup();
    let currentState: any;
    const handleChange = (state: any) => {
      currentState = state;
    };
    render(<HookTester onChange={handleChange} />);

    // simulate actions via state methods
    act(() => {
      currentState.handleButtonClick('1');
    });
    expect(currentState.display).toBe('1');

    act(() => {
      currentState.handleButtonClick('2');
      currentState.handleButtonClick('.');
      currentState.handleButtonClick('3');
    });
    expect(currentState.display).toBe('12.3');

    act(() => {
      currentState.handleButtonClick('+');
      currentState.handleButtonClick('4');
      currentState.handleButtonClick('=');
    });
    expect(currentState.display).toBe('16.3');

    act(() => {
      currentState.handleButtonClick('±');
    });
    expect(currentState.display).toBe('-16.3');

    act(() => {
      currentState.handleButtonClick('%');
    });
    expect(currentState.display).toBe('-0.163');
  });
});
