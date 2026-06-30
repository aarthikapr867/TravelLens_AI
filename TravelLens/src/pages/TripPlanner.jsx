import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { plannerAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, Calendar, Coins, Users, Heart, MapPin, 
  Download, Trash2, ArrowRight, Check, Compass, AlertCircle
} from 'lucide-react';

const TripPlanner = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Extract destination if passed from state
  const targetDestination = location.state?.targetDestination || "";

  // Form states
  const [destination, setDestination] = useState(targetDestination);
  const [budget, setBudget] = useState(10000);
  const [days, setDays] = useState(3);
  const [travellers, setTravellers] = useState(1);
  const [interests, setInterests] = useState([]);
  
  // App states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState(null);

  // Interest options
  const interestOptions = [
    "Ancient Temples", "Chola Architecture", "Pallava Ruins", 
    "History & Museums", "Regional Food Tour", "Landscape Photography", 
    "Local Handicrafts", "Nature & Beaches"
  ];

  const handleInterestToggle = (option) => {
    if (interests.includes(option)) {
      setInterests(prev => prev.filter(i => i !== option));
    } else {
      setInterests(prev => [...prev, option]);
    }
  };

  const handleGenerateSubmit = async (e) => {
    e.preventDefault();
    if (!destination.trim()) {
      setError("Please specify a travel destination.");
      return;
    }
    if (interests.length === 0) {
      setError("Please select at least one interest.");
      return;
    }
    setError("");
    setLoading(true);
    setGeneratedPlan(null);

    const planParams = {
      destination: destination.trim(),
      budget: parseFloat(budget),
      days: parseInt(days),
      travellers: parseInt(travellers),
      interests: interests.join(', ')
    };

    try {
      const response = await plannerAPI.generatePlan(planParams);
      setGeneratedPlan(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "AI Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!generatedPlan) return;
    const pdfUrl = plannerAPI.getPDFUrl(generatedPlan.id);
    window.open(pdfUrl, '_blank');
  };

  return (
    <div className="container py-5 animate-fade-in min-vh-100">
      
      {/* Page Header */}
      <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center gap-1.5 bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-pill mb-2">
          <Sparkles size={14} className="text-info animate-pulse" />
          <span className="small fw-semibold">Gemini AI Trip Engine</span>
        </div>
        <h1 className="fw-bold font-heading text-gradient display-5">AI Trip Planner</h1>
        <p className="text-muted small mx-auto max-w-500" style={{ maxWidth: '550px' }}>
          Craft complete, highly-personalized heritage itineraries, budget breakdowns, and photography guides in seconds.
        </p>
      </div>

      <div className="row g-4">
        {/* Planner Settings Form */}
        <div className="col-lg-5">
          <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
            <h4 className="fw-bold font-heading mb-3 text-gradient d-flex align-items-center gap-2">
              Trip Details
            </h4>
            
            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleGenerateSubmit}>
              {/* Destination */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Destination Location</label>
                <div className="input-group border rounded-3 overflow-hidden">
                  <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                    <MapPin size={16} />
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-transparent shadow-none"
                    placeholder="e.g. Thanjavur, Madurai, Mamallapuram"
                    style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Days & Travellers */}
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold text-muted">Trip Days</label>
                  <div className="input-group border rounded-3 overflow-hidden">
                    <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                      <Calendar size={16} />
                    </span>
                    <input
                      type="number"
                      min="1"
                      max="7"
                      className="form-control border-0 bg-transparent shadow-none"
                      style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold text-muted">Travellers</label>
                  <div className="input-group border rounded-3 overflow-hidden">
                    <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                      <Users size={16} />
                    </span>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      className="form-control border-0 bg-transparent shadow-none"
                      style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Total Budget */}
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Total Budget (INR)</label>
                <div className="input-group border rounded-3 overflow-hidden">
                  <span className="input-group-text bg-light border-0 text-muted" style={{ backgroundColor: 'var(--bg-primary)' }}>
                    <Coins size={16} />
                  </span>
                  <input
                    type="number"
                    min="1000"
                    step="500"
                    className="form-control border-0 bg-transparent shadow-none"
                    style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Interests Checklist */}
              <div className="mb-4">
                <label className="form-label small fw-semibold text-muted mb-2">Interests & Focus</label>
                <div className="d-flex flex-wrap gap-1.5">
                  {interestOptions.map((option, idx) => {
                    const isChecked = interests.includes(option);
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`btn btn-sm rounded-pill py-1 px-3 d-flex align-items-center gap-1 transition ${isChecked ? 'btn-primary' : 'btn-outline-secondary'}`}
                        style={{ fontSize: '0.75rem', borderColor: isChecked ? '' : 'var(--border-color)', color: isChecked ? '#fff' : 'var(--text-secondary)' }}
                        onClick={() => handleInterestToggle(option)}
                        disabled={loading}
                      >
                        {isChecked && <Check size={10} />}
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button type="submit" className="btn btn-premium w-100 py-2 d-flex align-items-center justify-content-center gap-2" disabled={loading}>
                <Sparkles size={16} /> {loading ? 'Crafting Plan...' : 'Generate Itinerary'}
              </button>
            </form>

            {!user && (
              <div className="alert alert-warning border mt-3 small py-2 text-center" style={{ borderColor: 'rgba(245,158,11,0.2)', color: '#b45309' }}>
                Note: Logging in will automatically save this generated plan to your profile history.
              </div>
            )}
          </div>
        </div>

        {/* Planner Results Display */}
        <div className="col-lg-7">
          {loading ? (
            /* Loading state loader */
            <div className="card glass-card p-5 border text-center h-100 d-flex flex-column justify-content-center align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', minHeight: '380px' }}>
              <div className="spinner-border text-info mb-4" role="status" style={{ width: '3.5rem', height: '3.5rem' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <h5 className="fw-bold font-heading mb-2" style={{ color: 'var(--text-primary)' }}>AI is Designing Your Trip</h5>
              <p className="small text-muted mb-0 max-w-400" style={{ maxWidth: '350px' }}>
                Gemini AI is parsing coordinates, calculating budget ratios, and plotting heritage timelines. This takes around 5-10 seconds.
              </p>
            </div>
          ) : generatedPlan ? (
            /* Plan Results view */
            <div className="d-flex flex-column gap-4">
              
              {/* Header Action card */}
              <div className="card glass-card p-3 px-4 border d-flex flex-row justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                <div>
                  <h5 className="fw-bold m-0 font-heading" style={{ color: 'var(--text-primary)' }}>Your {generatedPlan.days}-Day Itinerary</h5>
                  <span className="small text-muted">{generatedPlan.destination} • {generatedPlan.travellers} Traveler(s)</span>
                </div>
                
                <button className="btn btn-outline-info rounded-pill px-3 py-1.5 d-flex align-items-center gap-1.5 small" onClick={handleDownloadPDF}>
                  <Download size={14} /> Download PDF
                </button>
              </div>

              {/* Day-by-Day itinerary list */}
              <div className="d-flex flex-column gap-3.5">
                {generatedPlan.itinerary.map((day, idx) => (
                  <div key={idx} className="card glass-card border overflow-hidden p-3.5" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="badge bg-primary rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '28px', height: '28px', backgroundColor: 'var(--color-primary)' }}>
                        {day.day}
                      </span>
                      <h6 className="fw-bold m-0 font-heading fs-5" style={{ color: 'var(--text-primary)' }}>{day.theme}</h6>
                    </div>
                    
                    <ul className="list-unstyled d-flex flex-column gap-2 mt-2.5 mb-0 ps-4 small" style={{ color: 'var(--text-secondary)' }}>
                      {day.activities.map((act, aIdx) => (
                        <li key={aIdx} className="d-flex align-items-start gap-2">
                          <span className="text-info shrink-0 mt-0.5">•</span>
                          <span style={{ lineHeight: '1.4' }}>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Budget allocation chart card */}
              <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                <h5 className="fw-bold font-heading mb-3 text-gradient">Estimated Budget Breakdown</h5>
                
                <div className="row g-3 align-items-center">
                  {/* Left Column: list */}
                  <div className="col-sm-6">
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
                      {Object.entries(generatedPlan.budget_details).map(([cat, cost], index) => {
                        const colors = ['#1e3a8a', '#0ea5e9', '#f59e0b', '#10b981', '#ef4444'];
                        const col = colors[index % colors.length];
                        return (
                          <li key={index} className="d-flex align-items-center justify-content-between py-1 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                            <div className="d-flex align-items-center gap-2">
                              <span className="rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: col }}></span>
                              <span style={{ color: 'var(--text-secondary)' }}>{cat}</span>
                            </div>
                            <span className="fw-bold" style={{ color: 'var(--text-primary)' }}>Rs. {cost}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  
                  {/* Right Column: Dynamic SVG chart */}
                  <div className="col-sm-6 text-center">
                    <svg viewBox="0 0 100 100" style={{ width: '130px', height: '130px', transform: 'rotate(-90deg)' }}>
                      {/* Generates a simple ring segmented chart */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--border-color)" strokeWidth="15" />
                      {/* Segment 1: 40% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1e3a8a" strokeWidth="15" strokeDasharray="100.5 150.7" strokeDashoffset="0" />
                      {/* Segment 2: 25% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#0ea5e9" strokeWidth="15" strokeDasharray="62.8 188.4" strokeDashoffset="-100.5" />
                      {/* Segment 3: 15% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f59e0b" strokeWidth="15" strokeDasharray="37.6 213.6" strokeDashoffset="-163.3" />
                      {/* Segment 4: 10% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="15" strokeDasharray="25.1 226.1" strokeDashoffset="-200.9" />
                      {/* Segment 5: 10% */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#ef4444" strokeWidth="15" strokeDasharray="25.1 226.1" strokeDashoffset="-226.0" />
                    </svg>
                    <span className="d-block small text-muted mt-2">INR {generatedPlan.budget} Total Estimate</span>
                  </div>
                </div>
              </div>

              {/* Tips cards */}
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="card glass-card p-3.5 border h-100" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                    <h6 className="fw-bold font-heading mb-2 text-info">General Travel Advice</h6>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                      {generatedPlan.tips.general_tips?.map((tip, i) => (
                        <li key={i} className="d-flex align-items-start gap-1">
                          <span>•</span> <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="card glass-card p-3.5 border h-100" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                    <h6 className="fw-bold font-heading mb-2 text-info">AI Photography Spots</h6>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                      {generatedPlan.tips.photography_tips?.map((tip, i) => (
                        <li key={i} className="d-flex align-items-start gap-1">
                          <span>•</span> <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* Initial page state: empty dashboard placeholder */
            <div className="card glass-card p-5 border text-center h-100 d-flex flex-column justify-content-center align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', minHeight: '380px' }}>
              <Compass className="text-muted mb-3" size={48} />
              <h5 className="fw-bold font-heading mb-2" style={{ color: 'var(--text-primary)' }}>Ready for Exploration?</h5>
              <p className="small text-muted mb-0 max-w-400" style={{ maxWidth: '350px' }}>
                Fill out the travel specifications details form on the left, click generate, and let the Gemini AI write your day-by-day heritage guide!
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default TripPlanner;
