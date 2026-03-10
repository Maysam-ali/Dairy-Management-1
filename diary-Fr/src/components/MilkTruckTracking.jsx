import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/MilkTruckTracking.css';

export const MilkTruckTracking = () => {
  const {
    milkTruckRecords,
    addMilkTruckRecord,
    deleteMilkTruckRecord,
    getTotalMilkCollected,
    getTodayMilkCollection,
    getTodayTruckCount,
    getAverageMilkPerTruck,
    getMilkCollectionByVillage,
    getTrucksByVillage,
  } = useDairy();

  const [showForm, setShowForm] = useState(false);
  const [filterVillage, setFilterVillage] = useState('all');
  const [formData, setFormData] = useState({
    truckNumber: '',
    quantity: '',
    village: '',
    driverName: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.truckNumber && formData.quantity && formData.village) {
      addMilkTruckRecord(formData);
      setFormData({
        truckNumber: '',
        quantity: '',
        village: '',
        driverName: '',
        notes: '',
      });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      deleteMilkTruckRecord(id);
    }
  };

  const villageCollection = getMilkCollectionByVillage();
  const villages = Object.keys(villageCollection);
  
  const filteredRecords = filterVillage === 'all' 
    ? milkTruckRecords 
    : getTrucksByVillage(filterVillage);

  const totalMilk = getTotalMilkCollected();
  const todayMilk = getTodayMilkCollection();
  const todayTruckCount = getTodayTruckCount();
  const avgMilkPerTruck = getAverageMilkPerTruck();

  const sortedRecords = [...filteredRecords].sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  );

  return (
    <div className="truck-tracking-container">
      <div className="truck-tracking-header">
        <h2>🚚 Milk Truck Tracking</h2>
        <p className="subtitle">Real-time milk collection from source villages</p>
      </div>

      <div className="truck-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <span className="stat-label">Total Milk Collected</span>
            <span className="stat-value">{totalMilk.toFixed(2)} L</span>
          </div>
        </div>
        <div className="stat-card highlight">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <span className="stat-label">Today's Collection</span>
            <span className="stat-value">{todayMilk.toFixed(2)} L</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚚</div>
          <div className="stat-content">
            <span className="stat-label">Today's Truck Arrivals</span>
            <span className="stat-value">{todayTruckCount}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <span className="stat-label">Avg per Truck</span>
            <span className="stat-value">{avgMilkPerTruck} L</span>
          </div>
        </div>
      </div>

      <div className="truck-controls">
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '🚚 Record Truck Arrival'}
        </button>
        
        {villages.length > 0 && (
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filterVillage === 'all' ? 'active' : ''}`}
              onClick={() => setFilterVillage('all')}
            >
              All Villages ({milkTruckRecords.length})
            </button>
            {villages.map(village => (
              <button 
                key={village}
                className={`filter-btn ${filterVillage === village ? 'active' : ''}`}
                onClick={() => setFilterVillage(village)}
              >
                {village} ({getTrucksByVillage(village).length})
              </button>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="form-card">
          <h3>Record Truck Arrival</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>🚚 Truck Number *</label>
                <input
                  type="text"
                  value={formData.truckNumber}
                  onChange={(e) => setFormData({...formData, truckNumber: e.target.value})}
                  placeholder="e.g., MH-02-AB-1234"
                  required
                />
              </div>
              <div className="form-group">
                <label>📍 Source Village *</label>
                <input
                  type="text"
                  value={formData.village}
                  onChange={(e) => setFormData({...formData, village: e.target.value})}
                  placeholder="e.g., Pawarwadi"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>📦 Milk Quantity (Litres) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  placeholder="Enter quantity in litres"
                  required
                />
              </div>
              <div className="form-group">
                <label>👤 Driver Name</label>
                <input
                  type="text"
                  value={formData.driverName}
                  onChange={(e) => setFormData({...formData, driverName: e.target.value})}
                  placeholder="Driver's name"
                />
              </div>
            </div>

            <div className="form-group">
              <label>📝 Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Additional notes (condition, issues, etc.)"
                rows="2"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-success">
              Submit Truck Record
            </button>
          </form>
        </div>
      )}

      {villages.length > 0 && filterVillage === 'all' && (
        <div className="village-summary">
          <h3>📍 Collection by Village</h3>
          <div className="village-cards">
            {villages.map(village => (
              <div key={village} className="village-card">
                <div className="village-name">{village}</div>
                <div className="village-quantity">{villageCollection[village].toFixed(2)} L</div>
                <div className="village-truck-count">
                  {getTrucksByVillage(village).length} truck{getTrucksByVillage(village).length !== 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="truck-records">
        <div className="records-header">
          <h3>
            {filterVillage === 'all' 
              ? `All Truck Records (${sortedRecords.length})` 
              : `${filterVillage} Truck Records (${sortedRecords.length})`}
          </h3>
        </div>

        {sortedRecords.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No truck records found</p>
          </div>
        ) : (
          <div className="records-grid">
            {sortedRecords.map((record) => (
              <div key={record.id} className="truck-card">
                <div className="truck-card-header">
                  <div className="truck-info">
                    <div className="truck-number">🚚 {record.truckNumber}</div>
                    <div className="truck-village">📍 {record.village}</div>
                  </div>
                  <div className="truck-quantity">
                    <span className="quantity-value">{parseFloat(record.quantity).toFixed(2)}</span>
                    <span className="quantity-unit">L</span>
                  </div>
                </div>

                <div className="truck-card-body">
                  <div className="info-row">
                    <span className="label">⏱️ Arrival Time:</span>
                    <span className="value">
                      {new Date(record.timestamp).toLocaleString()}
                    </span>
                  </div>

                  {record.driverName && (
                    <div className="info-row">
                      <span className="label">👤 Driver:</span>
                      <span className="value">{record.driverName}</span>
                    </div>
                  )}

                  {record.notes && (
                    <div className="info-row notes">
                      <span className="label">📝 Notes:</span>
                      <span className="value">{record.notes}</span>
                    </div>
                  )}
                </div>

                <div className="truck-card-footer">
                  <button 
                    className="btn btn-danger btn-small"
                    onClick={() => handleDelete(record.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {sortedRecords.length > 0 && (
        <div className="records-summary">
          <div className="summary-item">
            <span className="summary-label">
              Total Milk {filterVillage === 'all' ? '(All Villages)' : `(${filterVillage})`}:
            </span>
            <span className="summary-value">
              {sortedRecords.reduce((sum, r) => sum + parseFloat(r.quantity), 0).toFixed(2)} L
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Average per Truck:</span>
            <span className="summary-value">
              {sortedRecords.length > 0 
                ? (sortedRecords.reduce((sum, r) => sum + parseFloat(r.quantity), 0) / sortedRecords.length).toFixed(2)
                : '0.00'} L
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Number of Trucks:</span>
            <span className="summary-value">{sortedRecords.length}</span>
          </div>
        </div>
      )}
    </div>
  );
};
