import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('<App>', () => {
  it('renders Calculator component', () => {
    render(<App />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});
