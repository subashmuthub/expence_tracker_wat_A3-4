import React, { useState } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';

const initialExpenses = [
  {
    id: 1,
    title: 'Groceries',
    amount: 1200,
    category: 'Food',
    date: '2026-04-01'
  },
  {
    id: 2,
    title: 'Bus Pass',
    amount: 600,
    category: 'Transport',
    date: '2026-04-02'
  }
];

function App() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [editingExpense, setEditingExpense] = useState(null);

  const addOrUpdateExpense = (expenseData) => {
    if (editingExpense) {
      setExpenses(
        expenses.map((expense) =>
          expense.id === editingExpense.id
            ? { ...editingExpense, ...expenseData }
            : expense
        )
      );
      setEditingExpense(null);
    } else {
      setExpenses([
        ...expenses,
        {
          id: Date.now(),
          ...expenseData
        }
      ]);
    }
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
    if (editingExpense && editingExpense.id === id) {
      setEditingExpense(null);
    }
  };

  const totalAmount = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div>
      <h1>Expense Tracker</h1>

      <ExpenseForm
        onSubmit={addOrUpdateExpense}
        editingExpense={editingExpense}
      />

      <h2>Total Expenses: Rs {totalAmount}</h2>

      <ExpenseList
        expenses={expenses}
        onEdit={editExpense}
        onDelete={deleteExpense}
      />
    </div>
  );
}

export default App;
