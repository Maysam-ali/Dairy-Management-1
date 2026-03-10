import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/Products.css';

export const Products = () => {
  const {
    products,
    productInventory,
    addProduct,
    updateProduct,
    deleteProduct,
    addInventoryRecord,
    deleteInventoryRecord,
    getProductQuantity,
  } = useDairy();

  const [showProductForm, setShowProductForm] = useState(false);
  const [showInventoryForm, setShowInventoryForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    unit: 'L',
    pricePerUnit: '',
  });

  const [inventoryForm, setInventoryForm] = useState({
    productId: '',
    quantity: '',
    type: 'produced',
    notes: '',
  });

  const productTypes = [
    { name: 'Milk', unit: ' 500 ML', icon: '🥛', price: 25 },
    { name: 'Buttermilk', unit: ' 350 ML', icon: '🥤', price: 10 },
    { name: 'Curd', unit: ' kg', icon: '🍲', price: 80 },
    { name: 'Paneer', unit: ' kg', icon: '🧀', price: 350 },
    { name: 'Ice Cream', unit: ' 5 kg', icon: '🍦', price: 570 },
    { name: 'Ghee', unit: ' L', icon: '🫒', price: 600 },
  ];

  // Product Form Handlers
  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({ ...prev, [name]: value }));
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, productForm);
      setEditingId(null);
    } else {
      addProduct(productForm);
    }
    setProductForm({ name: '', description: '', unit: 'L', pricePerUnit: '' });
    setShowProductForm(false);
  };

  const handleEditProduct = (product) => {
    setProductForm({
      name: product.name,
      description: product.description,
      unit: product.unit,
      pricePerUnit: product.pricePerUnit,
    });
    setEditingId(product.id);
    setShowProductForm(true);
  };

  const handleQuickAdd = (productType) => {
    const existingProduct = products.find(p => p.name === productType.name);
    if (!existingProduct) {
      addProduct({
        name: productType.name,
        description: '',
        unit: productType.unit,
        pricePerUnit: 0,
      });
    }
  };

  // Inventory Form Handlers
  const handleInventoryChange = (e) => {
    const { name, value } = e.target;
    setInventoryForm(prev => ({ ...prev, [name]: value }));
  };

  const handleInventorySubmit = (e) => {
    e.preventDefault();
    if (inventoryForm.productId && inventoryForm.quantity) {
      addInventoryRecord(inventoryForm);
      setInventoryForm({ productId: '', quantity: '', type: 'produced', notes: '' });
      setShowInventoryForm(false);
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

  return (
    <div className="products-container">
      {/* Quick Add Section */}
      <div className="quick-add-section">
        <h3>Quick Add Products</h3>
        <div className="quick-add-grid">
          {productTypes.map((type, idx) => (
            <button
              key={idx}
              className="quick-add-btn"
              onClick={() => handleQuickAdd(type)}
              title={`Add ${type.name}`}
            >
              <span className="icon">{type.icon}</span>
              <span className="label">{type.name}</span>
              <span className="price">₹{type.price}/{type.unit}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Products and Inventory Section */}
      <div className="products-section">
        {/* Products Management */}
        <div className="section-panel">
          <div className="section-header">
            <h2>Products</h2>
            <button className="btn-primary" onClick={() => setShowProductForm(!showProductForm)}>
              {showProductForm ? 'Cancel' : '+ Add Custom Product'}
            </button>
          </div>

          {showProductForm && (
            <div className="form-container">
              <h3>{editingId ? 'Edit Product' : 'Add Custom Product'}</h3>
              <form onSubmit={handleProductSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={productForm.name}
                  onChange={handleProductChange}
                  required
                />
                <textarea
                  name="description"
                  placeholder="Description"
                  value={productForm.description}
                  onChange={handleProductChange}
                  rows="2"
                />
                <div className="form-row">
                  <input
                    type="text"
                    name="unit"
                    placeholder="Unit (e.g., kg, L, boxes, pieces)"
                    value={productForm.unit}
                    onChange={handleProductChange}
                    list="unitSuggestions"
                  />
                  <datalist id="unitSuggestions">
                    <option value="kg" />
                    <option value="L" />
                    <option value="boxes" />
                    <option value="pieces" />
                    <option value="bottles" />
                    <option value="packets" />
                  </datalist>
                  <input
                    type="number"
                    name="pricePerUnit"
                    placeholder="Price per unit"
                    step="0.01"
                    value={productForm.pricePerUnit}
                    onChange={handleProductChange}
                  />
                </div>
                <button type="submit" className="btn-primary">
                  {editingId ? 'Update' : 'Add'} Product
                </button>
              </form>
            </div>
          )}

          <div className="products-list">
            {products.length === 0 ? (
              <p className="empty-state">No products added. Use Quick Add or Add Custom Product.</p>
            ) : (
              products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    <span className="unit-badge">{product.unit}</span>
                  </div>
                  {product.description && <p className="description">{product.description}</p>}
                  <div className="product-details">
                    <div className="detail">
                      <span className="label">Current Stock:</span>
                      <span className="value">
                        {getProductQuantity(product.id).toFixed(2)} {product.unit}
                      </span>
                    </div>
                    <div className="detail">
                      <span className="label">Price:</span>
                      <span className="value">₹ {product.pricePerUnit}</span>
                    </div>
                  </div>
                  <div className="product-actions">
                    <button className="btn-secondary" onClick={() => handleEditProduct(product)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => deleteProduct(product.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Inventory Management */}
        <div className="section-panel">
          <div className="section-header">
            <h2>Inventory Records</h2>
            {products.length > 0 && (
              <button className="btn-primary" onClick={() => setShowInventoryForm(!showInventoryForm)}>
                {showInventoryForm ? 'Cancel' : '+ Record Inventory'}
              </button>
            )}
          </div>

          {products.length === 0 ? (
            <p className="empty-state">Add products first to record inventory.</p>
          ) : (
            <>
              {showInventoryForm && (
                <div className="form-container">
                  <h3>Record Inventory</h3>
                  <form onSubmit={handleInventorySubmit}>
                    <select
                      name="productId"
                      value={inventoryForm.productId}
                      onChange={handleInventoryChange}
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map(product => (
                        <option key={product.id} value={product.id}>
                          {product.name} ({product.unit})
                        </option>
                      ))}
                    </select>
                    <select name="type" value={inventoryForm.type} onChange={handleInventoryChange}>
                      <option value="produced">Produced</option>
                      <option value="sold">Sold</option>
                    </select>
                    <input
                      type="number"
                      name="quantity"
                      placeholder="Quantity"
                      step="0.1"
                      value={inventoryForm.quantity}
                      onChange={handleInventoryChange}
                      required
                    />
                    <textarea
                      name="notes"
                      placeholder="Notes (optional)"
                      value={inventoryForm.notes}
                      onChange={handleInventoryChange}
                      rows="2"
                    />
                    <button type="submit" className="btn-primary">Record</button>
                  </form>
                </div>
              )}

              <div className="inventory-list">
                {productInventory.length === 0 ? (
                  <p className="empty-state">No inventory records yet.</p>
                ) : (
                  productInventory
                    .slice()
                    .reverse()
                    .map(record => (
                      <div key={record.id} className="inventory-card">
                        <div className="inventory-header">
                          <h3>{getProductName(record.productId)}</h3>
                          <span className={`type-badge ${record.type}`}>
                            {record.type === 'produced' ? '➕ Produced' : '➖ Sold'}
                          </span>
                        </div>
                        <div className="inventory-details">
                          <div className="detail">
                            <span className="label">Quantity:</span>
                            <span className="value">{record.quantity}</span>
                          </div>
                          <div className="detail">
                            <span className="label">Date:</span>
                            <span className="value">{formatDate(record.date)}</span>
                          </div>
                        </div>
                        {record.notes && <p className="notes">{record.notes}</p>}
                        <button
                          className="btn-danger-small"
                          onClick={() => deleteInventoryRecord(record.id)}
                        >
                          Delete
                        </button>
                      </div>
                    ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
