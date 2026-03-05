import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';
import { EQUALS, CLEAR, BACKSPACE, OPERATIONS, TOGGLE_SIGN } from '../utils/constants';

describe('<Button>', () => {
  it('renders label and calls onClick', async () => {
    const user = userEvent.setup();
    const handle = vi.fn();
    render(<Button label="7" onClick={handle} />);
    const btn = screen.getByRole('button', { name: '7' });
    await user.click(btn);
    expect(handle).toHaveBeenCalled();
  });

  it('applies correct variant classes', () => {
    render(<Button label={EQUALS} onClick={() => {}} />);
    expect(screen.getByRole('button')).toHaveClass('calc-button--equals');

    render(<Button label={CLEAR} onClick={() => {}} />);
    expect(screen.getByRole('button', { name: CLEAR })).toHaveClass('calc-button--clear');

    render(<Button label={BACKSPACE} onClick={() => {}} />);
    expect(screen.getByRole('button', { name: BACKSPACE })).toHaveClass('calc-button--clear');

    render(<Button label={TOGGLE_SIGN} onClick={() => {}} />);
    expect(screen.getByRole('button', { name: TOGGLE_SIGN })).toHaveClass('calc-button--operation');

    const op = Array.from(OPERATIONS)[0];
    render(<Button label={op} onClick={() => {}} />);
    expect(screen.getByRole('button', { name: op })).toHaveClass('calc-button--operation');
  });
});
