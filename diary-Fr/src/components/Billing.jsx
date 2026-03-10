import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/Billing.css';

export const Billing = () => {
  const {
    invoices,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    getInvoicesByStatus,
    getTotalPendingAmount,
  } = useDairy();

  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    customerName: '',
    description: '',
    totalAmount: '',
    dueDate: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.customerName && formData.totalAmount && formData.dueDate) {
      createInvoice(formData);
      setFormData({
        customerName: '',
        description: '',
        totalAmount: '',
        dueDate: '',
        notes: '',
      });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      deleteInvoice(id);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    updateInvoice(id, { status: newStatus });
  };

  const filteredInvoices = filterStatus === 'all' 
    ? invoices 
    : getInvoicesByStatus(filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ff9800';
      case 'partial':
        return '#2196f3';
      case 'paid':
        return '#4caf50';
      default:
        return '#757575';
    }
  };

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="billing-container">
      <div className="billing-header">
        <h2>💳 Billing & Invoices</h2>
        <div className="billing-stats">
          <div className="stat-card">
            <span className="stat-label">Total Invoices</span>
            <span className="stat-value">{invoices.length}</span>
          </div>
          <div className="stat-card pending">
            <span className="stat-label">Pending Amount</span>
            <span className="stat-value">₹{getTotalPendingAmount().toFixed(2)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pending Invoices</span>
            <span className="stat-value">{getInvoicesByStatus('pending').length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Paid Invoices</span>
            <span className="stat-value">{getInvoicesByStatus('paid').length}</span>
          </div>
        </div>
      </div>

      <div className="billing-controls">
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ New Invoice'}
        </button>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'partial' ? 'active' : ''}`}
            onClick={() => setFilterStatus('partial')}
          >
            Partial
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'paid' ? 'active' : ''}`}
            onClick={() => setFilterStatus('paid')}
          >
            Paid
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Create New Invoice</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Customer Name *</label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                  placeholder="Enter customer name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Total Amount *</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.totalAmount}
                  onChange={(e) => setFormData({...formData, totalAmount: e.target.value})}
                  placeholder="Enter total amount"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Invoice description"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Additional notes"
                rows="3"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-success">
              Create Invoice
            </button>
          </form>
        </div>
      )}

      <div className="invoices-list">
        {filteredInvoices.length === 0 ? (
          <div className="empty-state">
            <p>📭 No invoices found</p>
          </div>
        ) : (
          filteredInvoices.map((invoice) => (
            <div key={invoice.id} className="invoice-card">
              <div className="invoice-header">
                <div className="invoice-info">
                  <h4>{invoice.invoiceNumber}</h4>
                  <p className="customer-name">{invoice.customerName}</p>
                  <p className="invoice-date">
                    {new Date(invoice.createdDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="invoice-amount">
                  <span className="amount">₹{parseFloat(invoice.totalAmount).toFixed(2)}</span>
                  <select 
                    className="status-select"
                    value={invoice.status}
                    onChange={(e) => handleStatusChange(invoice.id, e.target.value)}
                    style={{color: getStatusColor(invoice.status)}}
                  >
                    <option value="pending">Pending</option>
                    <option value="partial">Partial</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>
              </div>

              {invoice.description && (
                <p className="invoice-description">{invoice.description}</p>
              )}

              <div className="invoice-footer">
                <div className="invoice-dates">
                  <span>Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                </div>
                <button 
                  className="btn btn-danger btn-small"
                  onClick={() => handleDelete(invoice.id)}
                >
                  Delete
                </button>
              </div>

              {invoice.notes && (
                <div className="invoice-notes">
                  <strong>Notes:</strong> {invoice.notes}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
