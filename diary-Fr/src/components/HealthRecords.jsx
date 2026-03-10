import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/HealthRecords.css';

export const HealthRecords = () => {
  const { cattle, healthRecords, addHealthRecord, deleteHealthRecord, getHealthRecordsByCattle } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [selectedCattle, setSelectedCattle] = useState(null);
  const [formData, setFormData] = useState({
    cattleId: '',
    type: 'vaccination',
    description: '',
    nextDueDate: '',
    notes: '',
  });

  const recordTypes = ['Vaccination', 'Treatment', 'Check-up', 'Medicine'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.cattleId && formData.description) {
      addHealthRecord(formData);
      setFormData({ cattleId: '', type: 'vaccination', description: '', nextDueDate: '', notes: '' });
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
    });
  };

  const recordIcons = {
    vaccination: '💉',
    treatment: '💊',
    'check-up': '👨‍⚕️',
    medicine: '🩺',
  };

  const recordTypeColors = {
    vaccination: '#667eea',
    treatment: '#f093fb',
    'check-up': '#4facfe',
    medicine: '#43e97b',
  };

  return (
    <div className="health-records-container">
      <div className="health-header">
        <h2>Health Records</h2>
        {cattle.length > 0 && (
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Record'}
          </button>
        )}
      </div>

      {cattle.length === 0 ? (
        <p className="empty-state-large">Add cattle first to record health information.</p>
      ) : (
        <>
          {showForm && (
            <div className="form-container">
              <h3>Add Health Record</h3>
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
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  {recordTypes.map(type => (
                    <option key={type} value={type.toLowerCase()}>
                      {type}
                    </option>
                  ))}
                </select>
                <textarea
                  name="description"
                  placeholder="Description/Details"
                  value={formData.description}
                  onChange={handleChange}
                  rows="2"
                  required
                />
                <input
                  type="date"
                  name="nextDueDate"
                  placeholder="Next Due Date"
                  value={formData.nextDueDate}
                  onChange={handleChange}
                />
                <textarea
                  name="notes"
                  placeholder="Additional Notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="2"
                />
                <button type="submit" className="btn-primary">Add Record</button>
              </form>
            </div>
          )}

          <div className="cattle-health-grid">
            {cattle.map(animal => {
              const records = getHealthRecordsByCattle(animal.id);
              const lastRecord = records.length > 0 ? records[records.length - 1] : null;
              
              return (
                <div
                  key={animal.id}
                  className={`cattle-health-card ${selectedCattle === animal.id ? 'active' : ''}`}
                  onClick={() => setSelectedCattle(selectedCattle === animal.id ? null : animal.id)}
                >
                  <div className="card-header">
                    <h3>{animal.name}</h3>
                    <span className="record-count">{records.length} records</span>
                  </div>
                  <div className="card-body">
                    <p><strong>Breed:</strong> {animal.breed}</p>
                    <p><strong>Health Status:</strong> <span className={`status ${animal.health}`}>{animal.health}</span></p>
                    {lastRecord && (
                      <p><strong>Last:</strong> {lastRecord.type} on {formatDate(lastRecord.date)}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {selectedCattle && (
            <div className="selected-cattle-records">
              <h3>Health Records - {getCattleName(selectedCattle)}</h3>
              {getHealthRecordsByCattle(selectedCattle).length === 0 ? (
                <p className="empty-state">No health records for this cattle.</p>
              ) : (
                <div className="records-timeline">
                  {getHealthRecordsByCattle(selectedCattle)
                    .slice()
                    .reverse()
                    .map(record => (
                      <div key={record.id} className="timeline-record">
                        <div className="timeline-marker" style={{ backgroundColor: recordTypeColors[record.type] }}>
                          {recordIcons[record.type] || '📋'}
                        </div>
                        <div className="record-content">
                          <div className="record-header">
                            <h4>{record.type.charAt(0).toUpperCase() + record.type.slice(1)}</h4>
                            <span className="record-date">{formatDate(record.date)}</span>
                          </div>
                          <p className="description">{record.description}</p>
                          {record.nextDueDate && (
                            <p className="due-date">📅 Next Due: {formatDate(record.nextDueDate)}</p>
                          )}
                          {record.notes && (
                            <p className="notes">{record.notes}</p>
                          )}
                          <button className="btn-danger-small" onClick={() => deleteHealthRecord(record.id)}>
                            Delete Record
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
