import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/MilkProduction.css';

export const MilkProduction = () => {
  const { cattle, milkRecords, addMilkRecord, deleteMilkRecord } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cattleId: '',
    amount: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.cattleId && formData.amount) {
      addMilkRecord(formData);
      setFormData({ cattleId: '', amount: '', notes: '' });
      setShowForm(false);
    }
  };

  const getCattleName = (cattleId) => {
    const animal = cattle.find(c => c.id === parseInt(cattleId));
    return animal ? animal.name : 'Unknown';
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
    <div className="milk-container">
      <div className="milk-header">
        <h2>Milk Production</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Record Milk'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>Record Milk Production</h3>
          <form onSubmit={handleSubmit}>
            <select
              name="cattleId"
              value={formData.cattleId}
              onChange={handleChange}
              required
            >
              <option value="">Select Cattle</option>
              {cattle.map(animal => (
                <option key={animal.id} value={animal.id}>
                  {animal.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              name="amount"
              placeholder="Amount (Liters)"
              step="0.1"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            <textarea
              name="notes"
              placeholder="Notes (optional)"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />
            <button type="submit" className="btn-primary">Record</button>
          </form>
        </div>
      )}

      <div className="records-list">
        {milkRecords.length === 0 ? (
          <p className="empty-state">No milk records yet. Click "Record Milk" to add one.</p>
        ) : (
          milkRecords.slice().reverse().map(record => (
            <div key={record.id} className="record-card">
              <div className="record-info">
                <h3>{getCattleName(record.cattleId)}</h3>
                <p><strong>Amount:</strong> {record.amount} L</p>
                <p><strong>Date:</strong> {formatDate(record.date)}</p>
                {record.notes && <p><strong>Notes:</strong> {record.notes}</p>}
              </div>
              <button className="btn-danger" onClick={() => deleteMilkRecord(record.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
