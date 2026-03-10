import { useState } from 'react';
import { useDairy } from '../hooks/useDairy';
import '../styles/MilkQualityTesting.css';

export const MilkQualityTesting = () => {
  const { cattle, qualityTests, addQualityTest, deleteQualityTest } = useDairy();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cattleId: '',
    fatPercentage: '',
    proteinPercentage: '',
    snf: '',
    lactose: '',
    scc: '',
    testResult: 'pass',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.cattleId && formData.fatPercentage) {
      addQualityTest(formData);
      setFormData({
        cattleId: '',
        fatPercentage: '',
        proteinPercentage: '',
        snf: '',
        lactose: '',
        scc: '',
        testResult: 'pass',
        notes: '',
      });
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

  const getAverageQuality = () => {
    if (qualityTests.length === 0) return null;
    const avgFat = (qualityTests.reduce((sum, t) => sum + parseFloat(t.fatPercentage || 0), 0) / qualityTests.length).toFixed(2);
    const avgProtein = (qualityTests.reduce((sum, t) => sum + parseFloat(t.proteinPercentage || 0), 0) / qualityTests.length).toFixed(2);
    return { avgFat, avgProtein };
  };

  const getPassFailCount = () => {
    const pass = qualityTests.filter(t => t.testResult === 'pass').length;
    const fail = qualityTests.filter(t => t.testResult === 'fail').length;
    return { pass, fail };
  };

  const averages = getAverageQuality();
  const { pass, fail } = getPassFailCount();

  return (
    <div className="quality-container">
      <div className="quality-header">
        <h2>🧪 Milk Quality Testing</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Record Test'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>Record Milk Quality Test</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cattle *</label>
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
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Fat Percentage (%) *</label>
                <input
                  type="number"
                  name="fatPercentage"
                  placeholder="3.5"
                  step="0.1"
                  min="0"
                  max="10"
                  value={formData.fatPercentage}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Protein Percentage (%)</label>
                <input
                  type="number"
                  name="proteinPercentage"
                  placeholder="3.2"
                  step="0.1"
                  min="0"
                  max="10"
                  value={formData.proteinPercentage}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>SNF - Solids Not Fat (%)</label>
                <input
                  type="number"
                  name="snf"
                  placeholder="8.5"
                  step="0.1"
                  min="0"
                  max="15"
                  value={formData.snf}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Lactose (%)</label>
                <input
                  type="number"
                  name="lactose"
                  placeholder="4.8"
                  step="0.1"
                  min="0"
                  max="10"
                  value={formData.lactose}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>SCC - Somatic Cell Count (x1000)</label>
                <input
                  type="number"
                  name="scc"
                  placeholder="100"
                  step="1"
                  min="0"
                  value={formData.scc}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Test Result *</label>
              <select
                name="testResult"
                value={formData.testResult}
                onChange={handleChange}
              >
                <option value="pass">Pass ✓</option>
                <option value="fail">Fail ✗</option>
              </select>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                placeholder="Additional notes (optional)"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button type="submit" className="btn-primary">Record Test</button>
          </form>
        </div>
      )}

      {averages && (
        <div className="quality-stats">
          <div className="stat-card">
            <h4>Average Fat %</h4>
            <p className="stat-value">{averages.avgFat}%</p>
          </div>
          <div className="stat-card">
            <h4>Average Protein %</h4>
            <p className="stat-value">{averages.avgProtein}%</p>
          </div>
          <div className="stat-card">
            <h4>Tests Passed</h4>
            <p className="stat-value pass">{pass}</p>
          </div>
          <div className="stat-card">
            <h4>Tests Failed</h4>
            <p className="stat-value fail">{fail}</p>
          </div>
        </div>
      )}

      <div className="records-list">
        {qualityTests.length === 0 ? (
          <p className="empty-state">No quality tests recorded yet. Click "Record Test" to add one.</p>
        ) : (
          qualityTests.slice().reverse().map(test => (
            <div key={test.id} className={`quality-card ${test.testResult}`}>
              <div className="quality-header-card">
                <h3>{getCattleName(test.cattleId)}</h3>
                <span className={`badge ${test.testResult}`}>
                  {test.testResult === 'pass' ? '✓ Pass' : '✗ Fail'}
                </span>
              </div>
              <div className="quality-details">
                <div className="detail-row">
                  <span className="detail-label">Fat:</span>
                  <span className="detail-value">{test.fatPercentage}%</span>
                </div>
                {test.proteinPercentage && (
                  <div className="detail-row">
                    <span className="detail-label">Protein:</span>
                    <span className="detail-value">{test.proteinPercentage}%</span>
                  </div>
                )}
                {test.snf && (
                  <div className="detail-row">
                    <span className="detail-label">SNF:</span>
                    <span className="detail-value">{test.snf}%</span>
                  </div>
                )}
                {test.lactose && (
                  <div className="detail-row">
                    <span className="detail-label">Lactose:</span>
                    <span className="detail-value">{test.lactose}%</span>
                  </div>
                )}
                {test.scc && (
                  <div className="detail-row">
                    <span className="detail-label">SCC:</span>
                    <span className="detail-value">{test.scc}K</span>
                  </div>
                )}
                <div className="detail-row date">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">{formatDate(test.date)}</span>
                </div>
                {test.notes && (
                  <div className="detail-row">
                    <span className="detail-label">Notes:</span>
                    <span className="detail-value">{test.notes}</span>
                  </div>
                )}
              </div>
              <button
                className="btn-delete"
                onClick={() => deleteQualityTest(test.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
