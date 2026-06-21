import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { get, put, del } from '../utils/api';
import CreateTripForm from '../components/CreateTripForm';
import ItineraryCard from '../components/ItineraryCard';
import PackingList from '../components/PackingList';
import { FaHotel } from "react-icons/fa";

import { MdOutlineAddCircleOutline } from "react-icons/md";

import { RiDeleteBin5Line } from "react-icons/ri";

import LogoutFunction from '../components/LogoutFunction';

const Dashboard = () => {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  //  Fetch once on mount
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const data = await get('/trips');
        setTrips(data);
        if (data.length > 0) setSelectedTrip(data[0]);
      localStorage.setItem('selectedTripId',data[0]._id || null);
      } catch (err) {
        console.error('Fetch error:', err);
        // If unauthorized, redirect to login
        if (err.message && err.message.includes('401')) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // empty dependency – runs once

  const handleTripCreated = (newTrip) => {
    setTrips(prev => [newTrip, ...prev]);
    setSelectedTrip(newTrip);
  };

  const handleUpdateTrip = async (updatedData) => {
    if (!selectedTrip) return;
    try {
      const data = await put(`/trips/${selectedTrip._id}`, updatedData);
      setSelectedTrip(data);
      setTrips(prev => prev.map(t => t._id === data._id ? data : t));
    } catch (err) {
      console.error('Update failed', err);
    }
  };

  const addActivity = (dayNumber, newActivity) => {
    if (!selectedTrip) return;
    const updatedItinerary = selectedTrip.itinerary.map(day => {
      if (day.dayNumber === dayNumber) {
        return { ...day, activities: [...day.activities, newActivity] };
      }
      return day;
    });
    handleUpdateTrip({ itinerary: updatedItinerary });
  };

  const removeActivity = (dayNumber, activityIndex) => {
    if (!selectedTrip) return;
    const updatedItinerary = selectedTrip.itinerary.map(day => {
      if (day.dayNumber === dayNumber) {
        return { ...day, activities: day.activities.filter((_, idx) => idx !== activityIndex) };
      }
      return day;
    });
    handleUpdateTrip({ itinerary: updatedItinerary });
  };

  const togglePackingItem = (itemIndex) => {
    if (!selectedTrip) return;
    const updatedPacking = selectedTrip.packingList.map((item, idx) =>
      idx === itemIndex ? { ...item, isPacked: !item.isPacked } : item
    );
    handleUpdateTrip({ packingList: updatedPacking });
  };

  const deleteTrip = async (tripId) => {
    if (!window.confirm('Delete this trip?')) return;
    try {
      await del(`/trips/${tripId}`);
      const updatedTrips = trips.filter(t => t._id !== tripId);
      setTrips(updatedTrips);
      if (selectedTrip?._id === tripId) {
        setSelectedTrip(updatedTrips.length > 0 ? updatedTrips[0] : null);
      }
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading your trips...</div>;
  }

  return (
    <div className="container">
      <header className="dashboard-header">
        <h1 className="tracking-in-expand"> AI Travel Planner</h1>
       <LogoutFunction />
      </header>

      <div className="grid-3">
        {/* Left column – trips list + create form */}
        <div>
          <div className="card">
            <h2>Your Trips</h2>
            {trips.length === 0 ? (
              <div className="text-gray">No trips yet. Create one!</div>
            ) : (
              <ul className="trip-list">
                {trips.map(trip => (
                  <li key={trip._id}>
                    <button
                      className={selectedTrip?._id === trip._id ? 'active' : ''}
                      onClick={() => setSelectedTrip(trip)}
                    >
                      <div><strong>{trip.destination}</strong></div>
                      <div className="text-sm text-gray">{trip.durationDays} days • {trip.budgetTier}</div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-2">
              <button className="btn-purple bounce-left" onClick={() => document.getElementById('createForm').scrollIntoView({ behavior: 'smooth' })}>
                <MdOutlineAddCircleOutline />  New Trip
              </button>
            </div>
          </div>

          <div id="createForm">
            <CreateTripForm onTripCreated={handleTripCreated} />
          </div>
        </div>

        {/* Right column – trip details */}
        <div>
          {selectedTrip ? (
            <>
              {/* Summary & Budget */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h2>{selectedTrip.destination}</h2>
                    <div className="text-gray">{selectedTrip.durationDays} days • {selectedTrip.budgetTier}</div>
                  </div>
                  <button className="btn-danger" onClick={() => deleteTrip(selectedTrip._id)}><RiDeleteBin5Line /></button>
                </div>
                <div className="budget-grid">
                  <div className="budget-item">
                    <div className="label">Transport</div>
                    <div className="value">Rs {selectedTrip.estimatedBudget?.transport || 0}</div>
                  </div>
                  <div className="budget-item">
                    <div className="label">Accommodation</div>
                    <div className="value">Rs {selectedTrip.estimatedBudget?.accommodation || 0}</div>
                  </div>
                  <div className="budget-item">
                    <div className="label">Food</div>
                    <div className="value">Rs {selectedTrip.estimatedBudget?.food || 0}</div>
                  </div>
                  <div className="budget-item">
                    <div className="label">Activities</div>
                    <div className="value">Rs {selectedTrip.estimatedBudget?.activities || 0}</div>
                  </div>
                </div>
                <div className="total-budget">
                  Total: Rs {selectedTrip.estimatedBudget?.total || 0}
                </div>
              </div>

              {/* Itinerary */}
              <div className="card">
                <h3>Itinerary</h3>
                {selectedTrip.itinerary && selectedTrip.itinerary.length > 0 ? (
                  selectedTrip.itinerary.map(day => (
                    <ItineraryCard
                      key={day.dayNumber}
                      day={day}
                      onAddActivity={addActivity}
                      onRemoveActivity={removeActivity}
                    />
                  ))
                ) : (
                  <div className="text-gray">No itinerary generated.</div>
                )}
              </div>

              {/* Hotels */}
              {selectedTrip.hotels && selectedTrip.hotels.length > 0 && (
                <div className="card">
                  <h3><FaHotel /> Recommended Hotels</h3>
                  <div className="hotel-grid">
                    {selectedTrip.hotels.map((hotel, idx) => (
                      <div key={idx} className="hotel-item">
                        <div className="text-white"><strong>{hotel.name}</strong></div>
                        <div className="tier">{hotel.tier} • ${hotel.estimatedCostNightUSD}/night</div>
                        <div className="rating">⭐ {hotel.rating}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Packing List */}
              <div className="card">
                <h3>🧳 Packing Assistant</h3>
                <PackingList items={selectedTrip.packingList || []} onToggle={togglePackingItem} />
              </div>
            </>
          ) : (
            <div className="card text-center">
              <div className="text-gray">Select a trip or create a new one to see details.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;





/*    <button className="logout-btn" onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}>
          Logout
        </button>  */