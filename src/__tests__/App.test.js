import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

test('adds an expense', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Title'), {
    target: { value: 'Internet Bill' }
  });
  fireEvent.change(screen.getByLabelText('Amount'), {
    target: { value: '999' }
  });
  fireEvent.change(screen.getByLabelText('Category'), {
    target: { value: 'Utilities' }
  });
  fireEvent.change(screen.getByLabelText('Date'), {
    target: { value: '2026-04-08' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add Expense' }));

  expect(screen.getByText('Internet Bill')).toBeInTheDocument();
  expect(screen.getByText(/Total Expenses: Rs 2799/i)).toBeInTheDocument();
});

test('deletes an expense', () => {
  render(<App />);

  fireEvent.click(screen.getAllByText('Delete')[0]);

  expect(screen.queryByText('Groceries')).not.toBeInTheDocument();
});

test('updates an expense', () => {
  render(<App />);

  fireEvent.click(screen.getAllByText('Edit')[0]);
  fireEvent.change(screen.getByLabelText('Amount'), {
    target: { value: '1500' }
  });
  fireEvent.click(screen.getByText('Update Expense'));

  expect(screen.getByText('Rs 1500')).toBeInTheDocument();
  expect(screen.getByText(/Total Expenses: Rs 2100/i)).toBeInTheDocument();
});