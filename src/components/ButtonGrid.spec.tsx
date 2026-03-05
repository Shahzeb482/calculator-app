import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ButtonGrid } from './ButtonGrid';
import { BUTTON_GRID } from '../utils/constants';

describe('<ButtonGrid>', () => {
  it('renders all buttons from grid and forwards clicks', async () => {
    const user = userEvent.setup();
    const handle = vi.fn();
    render(<ButtonGrid onButtonClick={handle} />);
    // count total buttons
    const btns = screen.getAllByRole('button');
    expect(btns.length).toBe(BUTTON_GRID.flat().length);
    // click one
    await user.click(screen.getByRole('button', { name: '7' }));
    expect(handle).toHaveBeenCalledWith('7');
  });
});
