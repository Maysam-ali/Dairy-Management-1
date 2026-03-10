import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/CattleList.css';

export const CattleList = () => {
  const { cattle, addCattle, updateCattle, deleteCattle } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    health: 'healthy',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCattle(editingId, formData);
      setEditingId(null);
    } else {
      addCattle(formData);
    }
    setFormData({ name: '', breed: '', age: '', weight: '', health: 'healthy' });
    setShowForm(false);
  };

  const handleEdit = (animal) => {
    setFormData({
      name: animal.name,
      breed: animal.breed,
      age: animal.age,
      weight: animal.weight,
      health: animal.health,
    });
    setEditingId(animal.id);
    setShowForm(true);
  };

  return (
    <div className="cattle-container">
      <div className="cattle-header">
        <h2>Cattle Management</h2>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ name: '', breed: '', age: '', weight: '', health: 'healthy' }); }}>
          {showForm ? 'Cancel' : '+ Add Cattle'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Cattle' : 'Add New Cattle'}</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Animal Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="breed"
              placeholder="Breed"
              value={formData.breed}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age (years)"
              value={formData.age}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
              required
            />
            <select name="health" value={formData.health} onChange={handleChange}>
              <option value="healthy">Healthy</option>
              <option value="sick">Sick</option>
              <option value="recovering">Recovering</option>
            </select>
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Add'} Cattle</button>
          </form>
        </div>
      )}

      <div className="cattle-list">
        {cattle.length === 0 ? (
          <p className="empty-state">No cattle added yet. Click "Add Cattle" to get started.</p>
        ) : (
          cattle.map(animal => (
            <div key={animal.id} className="cattle-card">
              <div className="cattle-info">
                <h3>{animal.name}</h3>
                <p><strong>Breed:</strong> {animal.breed}</p>
                <p><strong>Age:</strong> {animal.age} years</p>
                <p><strong>Weight:</strong> {animal.weight} kg</p>
                <p><strong>Health:</strong> <span className={`health-badge ${animal.health}`}>{animal.health}</span></p>
              </div>
              <div className="cattle-actions">
                <button className="btn-secondary" onClick={() => handleEdit(animal)}>Edit</button>
                <button className="btn-danger" onClick={() => deleteCattle(animal.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
