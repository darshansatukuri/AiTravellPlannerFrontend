import { useState } from 'react';
import { post } from '../utils/api';

const CreateTripForm = ({ onTripCreated }) => {
  const [destination, setDestination] = useState('');
  const [durationDays, setDurationDays] = useState(3);
  const [budgetTier, setBudgetTier] = useState('Medium');
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const interestOptions = ['Food', 'Culture', 'Adventure', 'Shopping', 'Nature', 'History'];

  const toggleInterest = (interest) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destination.trim()) return;
    if (interests.length === 0) {
      setError('Select at least one interest.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await post('/trips', { destination, durationDays, budgetTier, interests });
      onTripCreated(data);
    } catch (err) {
      setError(err.message || 'Failed to generate trip.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Plan a New Trip</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Destination</label>
          <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g., Paris" required />
        </div>
        <div className="form-group">
          <label>Number of Days</label>
          <input type="number" min="1" max="30" value={durationDays} onChange={(e) => setDurationDays(Number(e.target.value))} required />
        </div>
        <div className="form-group">
          <label>Budget Tier</label>
          <select value={budgetTier} onChange={(e) => setBudgetTier(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div className="form-group">
          <label>Interests</label>
          <div className="interest-buttons">
            {interestOptions.map((interest) => (
              <button
                key={interest}
                type="button"
                className={`interest-btn ${interests.includes(interest) ? 'active' : ''}`}
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>
        {error && <div className="error" style={{ color: '#f87171', marginBottom: '1rem' }}>{error}</div>}
        <button type="submit" className="btn-purple" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Generating...' : 'Generate Itinerary'}
        </button>
      </form>
    </div>
  );
};

export default CreateTripForm