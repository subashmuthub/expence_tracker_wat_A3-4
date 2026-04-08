function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return <p>No expenses found.</p>;
  }

  return (
    <div>
      <h2>Expense List</h2>
      {expenses.map((expense) => (
        <div key={expense.id}>
          <p>{expense.title}</p>
          <p>Rs {expense.amount}</p>
          <p>{expense.category}</p>
          <p>{expense.date}</p>
          <button onClick={() => onEdit(expense)}>Edit</button>
          <button onClick={() => onDelete(expense.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
