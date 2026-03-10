import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/Sales.css';

export const Sales = () => {
  const { products, sales, addSale, deleteSale, getTotalRevenue } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    quantity: '',
    pricePerUnit: '',
    buyerName: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.productId && formData.quantity && formData.pricePerUnit) {
      const amount = parseFloat(formData.quantity) * parseFloat(formData.pricePerUnit);
      addSale({
        productId: parseInt(formData.productId),
        quantity: formData.quantity,
        pricePerUnit: formData.pricePerUnit,
        amount: amount.toString(),
        buyerName: formData.buyerName,
        notes: formData.notes,
      });
      setFormData({ productId: '', quantity: '', pricePerUnit: '', buyerName: '', notes: '' });
      setShowForm(false);
    }
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.id === parseInt(productId));
    return product ? product.name : 'Unknown';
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

  const salesByProduct = sales.reduce((acc, sale) => {
    const productId = sale.productId;
    acc[productId] = (acc[productId] || 0) + parseFloat(sale.amount);
    return acc;
  }, {});

  return (
    <div className="sales-container">
      <div className="sales-header">
        <h2>Sales Management</h2>
        {products.length > 0 && (
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Record Sale'}
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <p className="empty-state-large">Add products first to record sales.</p>
      ) : (
        <>
          {showForm && (
            <div className="form-container">
              <h3>Record Product Sale</h3>
              <form onSubmit={handleSubmit}>
                <select
                  name="productId"
                  value={formData.productId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
                <div className="form-row">
                  <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    step="0.1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="number"
                    name="pricePerUnit"
                    placeholder="Price per unit (₹)"
                    step="0.01"
                    value={formData.pricePerUnit}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  type="text"
                  name="buyerName"
                  placeholder="Buyer Name"
                  value={formData.buyerName}
                  onChange={handleChange}
                />
                <textarea
                  name="notes"
                  placeholder="Notes (optional)"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="2"
                />
                <button type="submit" className="btn-primary">Record Sale</button>
              </form>
            </div>
          )}

          <div className="sales-summary">
            <div className="summary-card">
              <div className="summary-value">₹ {getTotalRevenue().toFixed(0)}</div>
              <div className="summary-label">Total Revenue</div>
            </div>
            <div className="summary-card">
              <div className="summary-value">{sales.length}</div>
              <div className="summary-label">Total Sales</div>
            </div>
          </div>

          {Object.keys(salesByProduct).length > 0 && (
            <div className="sales-breakdown">
              <h3>Sales by Product</h3>
              <div className="product-sales">
                {Object.keys(salesByProduct).map(productId => (
                  <div key={productId} className="product-sale-card">
                    <div className="product-name">{getProductName(productId)}</div>
                    <div className="product-revenue">₹ {salesByProduct[productId].toFixed(0)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="sales-list">
            <h3>Sales History</h3>
            {sales.length === 0 ? (
              <p className="empty-state">No sales recorded yet.</p>
            ) : (
              sales
                .slice()
                .reverse()
                .map(sale => (
                  <div key={sale.id} className="sale-card">
                    <div className="sale-header">
                      <div className="sale-product">
                        <h4>{getProductName(sale.productId)}</h4>
                        {sale.buyerName && <p className="buyer">Buyer: {sale.buyerName}</p>}
                      </div>
                      <div className="sale-amount">
                        ₹ {parseFloat(sale.amount).toFixed(0)}
                      </div>
                    </div>
                    <div className="sale-details">
                      <span>{sale.quantity} × ₹{sale.pricePerUnit}</span>
                      <span className="date">{formatDate(sale.date)}</span>
                    </div>
                    {sale.notes && <p className="notes">{sale.notes}</p>}
                    <button className="btn-danger" onClick={() => deleteSale(sale.id)}>Delete</button>
                  </div>
                ))
            )}
          </div>
        </>
      )}
    </div>
  );
};
