import { useDairy } from '../hooks/useDairy';
import '../styles/FinancialReports.css';

export const FinancialReports = () => {
  const {
    getTotalRevenue,
    getTodayRevenue,
    getTotalExpenses,
    getTodayExpenses,
    getNetProfit,
    getExpensesByCategory,
    sales,
    expenses,
  } = useDairy();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const totalRevenue = getTotalRevenue();
  const totalExpenses = getTotalExpenses();
  const netProfit = getNetProfit();
  const expensesByCategory = getExpensesByCategory();

  const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(2) : 0;

  // Monthly data
  const getMonthData = () => {
    const months = {};
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    [...sales, ...expenses].forEach(record => {
      const date = new Date(record.date);
      const month = date.getMonth();
      const year = date.getFullYear();
      if (year === currentYear && month === currentMonth) {
        const key = `${year}-${month}`;
        if (!months[key]) {
          months[key] = { revenue: 0, expenses: 0 };
        }
        if (record.amount !== undefined && sales.find(s => s.id === record.id)) {
          months[key].revenue += parseFloat(record.amount);
        } else if (record.amount !== undefined && expenses.find(e => e.id === record.id)) {
          months[key].expenses += parseFloat(record.amount);
        }
      }
    });

    return months;
  };

  const monthData = getMonthData();
  const currentMonthKey = Object.keys(monthData)[0];

  return (
    <div className="financial-reports-container">
      <h2>Financial Reports</h2>

      {/* Main KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card revenue">
          <div className="kpi-label">Total Revenue</div>
          <div className="kpi-value">₹ {totalRevenue.toFixed(0)}</div>
          <div className="kpi-detail">from {sales.length} sales</div>
        </div>

        <div className="kpi-card expenses">
          <div className="kpi-label">Total Expenses</div>
          <div className="kpi-value">₹ {totalExpenses.toFixed(0)}</div>
          <div className="kpi-detail">{expenses.length} transactions</div>
        </div>

        <div className={`kpi-card profit ${netProfit >= 0 ? 'positive' : 'negative'}`}>
          <div className="kpi-label">Net Profit</div>
          <div className="kpi-value">₹ {netProfit.toFixed(0)}</div>
          <div className="kpi-detail">{profitMargin}% margin</div>
        </div>

        <div className="kpi-card today">
          <div className="kpi-label">Today</div>
          <div className="kpi-detail-split">
            <div>Revenue: ₹ {getTodayRevenue().toFixed(0)}</div>
            <div>Expenses: ₹ {getTodayExpenses().toFixed(0)}</div>
          </div>
        </div>
      </div>

      {/* Expense Breakdown */}
      <div className="reports-grid">
        <div className="report-section">
          <h3>Expense Breakdown</h3>
          {Object.keys(expensesByCategory).length === 0 ? (
            <p className="empty-state">No expenses recorded.</p>
          ) : (
            <div className="chart-bars">
              {Object.entries(expensesByCategory).map(([category, amount]) => {
                const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
                return (
                  <div key={category} className="bar-item">
                    <div className="bar-label">
                      <span>{category}</span>
                      <span className="amount">₹ {amount.toFixed(0)}</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${percentage}%` }}></div>
                    </div>
                    <div className="percentage">{percentage.toFixed(1)}%</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="report-section">
          <h3>Financial Summary</h3>
          <div className="summary-stats">
            <div className="stat">
              <span className="label">Average Sale Value</span>
              <span className="value">
                ₹ {sales.length > 0 ? (totalRevenue / sales.length).toFixed(0) : 0}
              </span>
            </div>
            <div className="stat">
              <span className="label">Average Expense</span>
              <span className="value">
                ₹ {expenses.length > 0 ? (totalExpenses / expenses.length).toFixed(0) : 0}
              </span>
            </div>
            <div className="stat">
              <span className="label">Profit per Sale</span>
              <span className="value">
                ₹ {sales.length > 0 ? (netProfit / sales.length).toFixed(0) : 0}
              </span>
            </div>
            <div className="stat">
              <span className="label">ROI</span>
              <span className="value">
                {totalExpenses > 0 ? ((netProfit / totalExpenses) * 100).toFixed(1) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="recent-section">
        <h3>Recent Transactions</h3>
        <div className="transactions-table">
          <div className="table-header">
            <div className="col-type">Type</div>
            <div className="col-category">Category</div>
            <div className="col-amount">Amount</div>
            <div className="col-date">Date</div>
          </div>
          {sales.length === 0 && expenses.length === 0 ? (
            <p className="empty-state">No transactions recorded.</p>
          ) : (
            [...sales, ...expenses]
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .slice(0, 15)
              .map(transaction => {
                const isSale = sales.find(s => s.id === transaction.id);
                return (
                  <div key={transaction.id} className="table-row">
                    <div className="col-type">
                      <span className={`badge ${isSale ? 'sale' : 'expense'}`}>
                        {isSale ? '➕ Sale' : '➖ Expense'}
                      </span>
                    </div>
                    <div className="col-category">
                      {isSale ? 'Product Sale' : transaction.category}
                    </div>
                    <div className="col-amount">
                      <span className={isSale ? 'positive' : 'negative'}>
                        {isSale ? '+' : '-'} ₹ {parseFloat(transaction.amount).toFixed(0)}
                      </span>
                    </div>
                    <div className="col-date">{formatDate(transaction.date)}</div>
                  </div>
                );
              })
          )}
        </div>
      </div>
    </div>
  );
};
