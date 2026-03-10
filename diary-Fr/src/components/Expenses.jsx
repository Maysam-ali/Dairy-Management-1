import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/Expenses.css';

export const Expenses = () => {
  const { expenses, addExpense, deleteExpense, getTotalExpenses, getExpensesByCategory } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    category: 'Feed',
    amount: '',
    description: '',
  });

  const categories = ['Feed', 'Veterinary', 'Maintenance', 'Labor', 'Utilities', 'Other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount) {
      addExpense(formData);
      setFormData({ category: 'Feed', amount: '', description: '' });
      setShowForm(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const categoryIcons = {
    Feed: '🌾',
    Veterinary: '💊',
    Maintenance: '🔧',
    Labor: '👷',
    Utilities: '💡',
    Other: '📌',
  };

  const expensesByCategory = getExpensesByCategory();

  return (
    <div className="expenses-container">
      <div className="expenses-header">
        <h2>Expense Management</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Expense'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>Add New Expense</h3>
          <form onSubmit={handleSubmit}>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="number"
              name="amount"
              placeholder="Amount (₹)"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Description (optional)"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
            <button type="submit" className="btn-primary">Add Expense</button>
          </form>
        </div>
      )}

      <div className="expenses-summary">
        <div className="summary-card">
          <div className="summary-value">₹ {getTotalExpenses().toFixed(0)}</div>
          <div className="summary-label">Total Expenses</div>
        </div>
      </div>

      {Object.keys(expensesByCategory).length > 0 && (
        <div className="category-breakdown">
          <h3>Breakdown by Category</h3>
          <div className="category-grid">
            {categories.map(cat => (
              expensesByCategory[cat] && (
                <div key={cat} className="category-card">
                  <div className="category-icon">{categoryIcons[cat]}</div>
                  <div className="category-name">{cat}</div>
                  <div className="category-amount">₹ {expensesByCategory[cat].toFixed(0)}</div>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      <div className="expenses-list">
        <h3>Recent Expenses</h3>
        {expenses.length === 0 ? (
          <p className="empty-state">No expenses recorded yet.</p>
        ) : (
          expenses
            .slice()
            .reverse()
            .map(expense => (
              <div key={expense.id} className="expense-card">
                <div className="expense-icon">{categoryIcons[expense.category]}</div>
                <div className="expense-info">
                  <h4>{expense.category}</h4>
                  {expense.description && <p className="description">{expense.description}</p>}
                  <p className="date">{formatDate(expense.date)}</p>
                </div>
                <div className="expense-amount">₹ {parseFloat(expense.amount).toFixed(0)}</div>
                <button className="btn-danger" onClick={() => deleteExpense(expense.id)}>Delete</button>
              </div>
            ))
        )}
      </div>
    </div>
  );
};
