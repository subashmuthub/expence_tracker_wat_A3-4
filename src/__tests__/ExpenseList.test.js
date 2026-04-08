import { render, screen } from '@testing-library/react';
import ExpenseList from '../ExpenseList';

test('renders expense list correctly', () => {
  const expenses = [
    { id: 1, title: 'Groceries', amount: 1200, category: 'Food', date: '2026-04-01' },
    { id: 2, title: 'Bus Pass', amount: 600, category: 'Transport', date: '2026-04-02' }
  ];

  render(<ExpenseList expenses={expenses} onEdit={() => {}} onDelete={() => {}} />);

  expect(screen.getByText('Groceries')).toBeInTheDocument();
  expect(screen.getByText('Bus Pass')).toBeInTheDocument();
});
