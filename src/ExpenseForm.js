import React, { useEffect, useState } from 'react';

const defaultForm = {
  title: '',
  amount: '',
  category: '',
  date: ''
};

function ExpenseForm({ onSubmit, editingExpense }) {
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date
      });
    } else {
      setFormData(defaultForm);
    }
  }, [editingExpense]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title || !formData.amount || !formData.category || !formData.date) {
      return;
    }

    onSubmit({
      ...formData,
      amount: Number(formData.amount)
    });

    if (!editingExpense) {
      setFormData(defaultForm);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>

      <input
        aria-label="Title"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
      />
      <input
        aria-label="Amount"
        name="amount"
        type="number"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
      />
      <input
        aria-label="Category"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />
      <input
        aria-label="Date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
      />

      <button type="submit">{editingExpense ? 'Update Expense' : 'Add Expense'}</button>
    </form>
  );
}

export default ExpenseForm;
