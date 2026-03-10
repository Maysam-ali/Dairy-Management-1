import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/Payments.css';

export const Payments = () => {
  const {
    invoices,
    payments,
    addPayment,
    deletePayment,
    getPaymentsByInvoice,
    getTotalPayments,
    getTodayPayments,
    getPaymentsByMethod,
  } = useDairy();

  const [showForm, setShowForm] = useState(false);
  const [filterMethod, setFilterMethod] = useState('all');
  const [formData, setFormData] = useState({
    invoiceId: '',
    amount: '',
    method: 'cash',
    reference: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.invoiceId && formData.amount) {
      addPayment(formData);
      setFormData({
        invoiceId: '',
        amount: '',
        method: 'cash',
        reference: '',
        notes: '',
      });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      deletePayment(id);
    }
  };

  const paymentMethods = getPaymentsByMethod();
  const filteredPayments = filterMethod === 'all' 
    ? payments 
    : payments.filter(p => p.method === filterMethod);

  const pendingInvoices = invoices.filter(inv => inv.status !== 'paid');

  const getMethodColor = (method) => {
    const colors = {
      'cash': '#4caf50',
      'cheque': '#2196f3',
      'bank-transfer': '#ff9800',
      'credit-card': '#9c27b0',
      'upi': '#e91e63',
    };
    return colors[method] || '#757575';
  };

  const getMethodLabel = (method) => {
    const labels = {
      'cash': '💵 Cash',
      'cheque': '📋 Cheque',
      'bank-transfer': '🏦 Bank Transfer',
      'credit-card': '💳 Credit Card',
      'upi': '📱 UPI',
    };
    return labels[method] || method;
  };

  return (
    <div className="payments-container">
      <div className="payments-header">
        <h2>💰 Payments</h2>
        <div className="payments-stats">
          <div className="stat-card">
            <span className="stat-label">Total Payments</span>
            <span className="stat-value">₹{getTotalPayments().toFixed(2)}</span>
          </div>
          <div className="stat-card today">
            <span className="stat-label">Today's Payments</span>
            <span className="stat-value">₹{getTodayPayments().toFixed(2)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Records</span>
            <span className="stat-value">{payments.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pending Invoices</span>
            <span className="stat-value">{pendingInvoices.length}</span>
          </div>
        </div>
      </div>

      <div className="payments-controls">
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ Record Payment'}
        </button>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filterMethod === 'all' ? 'active' : ''}`}
            onClick={() => setFilterMethod('all')}
          >
            All Methods
          </button>
          <button 
            className={`filter-btn ${filterMethod === 'cash' ? 'active' : ''}`}
            onClick={() => setFilterMethod('cash')}
          >
            Cash
          </button>
          <button 
            className={`filter-btn ${filterMethod === 'cheque' ? 'active' : ''}`}
            onClick={() => setFilterMethod('cheque')}
          >
            Cheque
          </button>
          <button 
            className={`filter-btn ${filterMethod === 'bank-transfer' ? 'active' : ''}`}
            onClick={() => setFilterMethod('bank-transfer')}
          >
            Bank
          </button>
          <button 
            className={`filter-btn ${filterMethod === 'upi' ? 'active' : ''}`}
            onClick={() => setFilterMethod('upi')}
          >
            UPI
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Record Payment</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Invoice *</label>
                <select
                  value={formData.invoiceId}
                  onChange={(e) => setFormData({...formData, invoiceId: e.target.value})}
                  required
                >
                  <option value="">Select Invoice</option>
                  {pendingInvoices.map(inv => (
                    <option key={inv.id} value={inv.id}>
                      {inv.invoiceNumber} - {inv.customerName} (₹{parseFloat(inv.totalAmount).toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Amount *</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  placeholder="Enter amount"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Payment Method *</label>
                <select
                  value={formData.method}
                  onChange={(e) => setFormData({...formData, method: e.target.value})}
                >
                  <option value="cash">Cash</option>
                  <option value="cheque">Cheque</option>
                  <option value="bank-transfer">Bank Transfer</option>
                  <option value="credit-card">Credit Card</option>
                  <option value="upi">UPI</option>
                </select>
              </div>
              <div className="form-group">
                <label>Reference No.</label>
                <input
                  type="text"
                  value={formData.reference}
                  onChange={(e) => setFormData({...formData, reference: e.target.value})}
                  placeholder="Cheque/Transaction No."
                />
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Additional notes"
                rows="2"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-success">
              Record Payment
            </button>
          </form>
        </div>
      )}

      <div className="payment-summary">
        <h3>Payment Methods Summary</h3>
        <div className="method-cards">
          {Object.entries(paymentMethods).map(([method, total]) => (
            <div key={method} className="method-card">
              <span className="method-label">{getMethodLabel(method)}</span>
              <span className="method-amount" style={{color: getMethodColor(method)}}>
                ₹{total.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="payments-list">
        <h3>Payment Records</h3>
        {filteredPayments.length === 0 ? (
          <div className="empty-state">
            <p>📭 No payments recorded</p>
          </div>
        ) : (
          <div className="payments-table">
            <div className="table-header">
              <div className="col col-date">Date</div>
              <div className="col col-invoice">Invoice</div>
              <div className="col col-method">Method</div>
              <div className="col col-amount">Amount</div>
              <div className="col col-reference">Reference</div>
              <div className="col col-action">Action</div>
            </div>
            {filteredPayments.map((payment) => {
              const invoice = invoices.find(inv => inv.id === parseInt(payment.invoiceId));
              return (
                <div key={payment.id} className="table-row">
                  <div className="col col-date">
                    {new Date(payment.date).toLocaleDateString()}
                  </div>
                  <div className="col col-invoice">
                    <div className="invoice-cell">
                      <span className="invoice-no">{invoice?.invoiceNumber}</span>
                      <span className="customer-label">{invoice?.customerName}</span>
                    </div>
                  </div>
                  <div className="col col-method">
                    <span 
                      className="method-badge"
                      style={{color: getMethodColor(payment.method)}}
                    >
                      {getMethodLabel(payment.method)}
                    </span>
                  </div>
                  <div className="col col-amount">
                    <span className="amount-badge">₹{parseFloat(payment.amount).toFixed(2)}</span>
                  </div>
                  <div className="col col-reference">
                    {payment.reference || '-'}
                  </div>
                  <div className="col col-action">
                    <button 
                      className="btn btn-danger btn-small"
                      onClick={() => handleDelete(payment.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {filteredPayments.length > 0 && (
        <div className="payment-total">
          <strong>Total ({filterMethod === 'all' ? 'All Methods' : filterMethod}):</strong>
          <span className="total-amount">
            ₹{filteredPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0).toFixed(2)}
          </span>
        </div>
      )}
    </div>
  );
};
