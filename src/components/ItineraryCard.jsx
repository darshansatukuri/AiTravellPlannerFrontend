import  { useState } from 'react';

import { FaRegCircleXmark } from "react-icons/fa6";

const ItineraryCard = ({ day, onAddActivity, onRemoveActivity }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleAdd = () => {
    if (newTitle.trim()) {
      onAddActivity(day.dayNumber, {
        title: newTitle,
        description: newDesc || 'No description',
        estimatedCostUSD: 0,
        timeOfDay: 'Afternoon',
      });
      setNewTitle('');
      setNewDesc('');
    }
  };

  return (
    <div className="itinerary-day">
      <div className="dot"></div>
      <h4>Day {day.dayNumber}</h4>
      <div>
        {day.activities.map((act, idx) => (
          <div key={idx} className="activity-item">
            <div>
              <div className="text-white">{act.title}</div>
              <div className="text-sm text-gray">{act.description}</div>
              {act.estimatedCostUSD > 0 && <div className="text-xs text-gray">${act.estimatedCostUSD}</div>}
            </div>
            <button className="remove-btn" onClick={() => onRemoveActivity(day.dayNumber, idx)}><FaRegCircleXmark /></button>
          </div>
        ))}
      </div>
      <div className="add-activity">
        <input type="text" placeholder="Activity title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        <input type="text" placeholder="Description (optional)" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  );
};

export default ItineraryCard;