import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Calculator } from './Calculator';

describe('<Calculator>', () => {
  it('performs a simple addition sequence', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    const getDisplay = () => screen.getByText(/\d+/);
    await user.click(screen.getByRole('button', { name: '1' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    await user.click(screen.getByRole('button', { name: '=' }));

    expect(getDisplay()).toHaveTextContent('3');
  });

  it('clears and backspaces correctly', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: '⌫' }));
    expect(screen.getByText('0')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'AC' }));
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});
