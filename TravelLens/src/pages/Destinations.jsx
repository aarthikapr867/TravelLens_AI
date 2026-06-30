import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { heritageAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Search, Compass, Calendar, Star, Heart, MapPin, SlidersHorizontal } from 'lucide-react';

const Destinations = () => {
  const location = useLocation();
  const { user } = useAuth();
  
  // Extract initial search from URL query parameters
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('search') || "";

  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [season, setSeason] = useState("All");
  const [loading, setLoading] = useState(true);
  const [savedStatus, setSavedStatus] = useState({});

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const response = await heritageAPI.listDestinations(search, season);
      setDestinations(response.data);
      
      // Initialize saved state object mapping destination id to boolean
      const savedMap = {};
      response.data.forEach(dest => {
        savedMap[dest.id] = dest.is_saved;
      });
      setSavedStatus(savedMap);
    } catch (err) {
      console.error("Failed to fetch destinations:", err);
    } finally {
      setLoading(false);
    }
  };

  // Re-run search/filter when parameters change
  useEffect(() => {
    fetchDestinations();
  }, [search, season]);

  const handleSaveToggle = async (id, e) => {
    e.preventDefault(); // Stop click from bubbling to card
    if (!user) {
      alert("Please log in to save heritage places to your wishlist.");
      return;
    }

    try {
      const response = await heritageAPI.toggleSave(id);
      setSavedStatus(prev => ({
        ...prev,
        [id]: response.data.saved
      }));
    } catch (err) {
      console.error("Save toggle request failed", err);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSeasonChange = (e) => {
    setSeason(e.target.value);
  };

  const seasonsList = ["All", "Winter", "Summer", "Monsoon", "October", "November", "November to February", "October to March"];

  return (
    <div className="container py-5 animate-fade-in min-vh-100">
      
      {/* Top Title and intro */}
      <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center gap-1.5 bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-pill mb-2">
          <Compass size={14} className="text-info" />
          <span className="small fw-semibold">Tamil Nadu Heritage Wonders</span>
        </div>
        <h1 className="fw-bold font-heading text-gradient display-5">Explore Monuments</h1>
        <p className="text-muted small mx-auto max-w-500" style={{ maxWidth: '550px' }}>
          Discover the historical epics, structural brilliance, and photogenic details of 15 iconic heritage sites across Tamil Nadu.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="card glass-card p-3 border mb-5 shadow-sm" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
        <div className="row g-3 align-items-center">
          
          {/* Search column */}
          <div className="col-md-6 col-lg-7">
            <div className="input-group border rounded-3 overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
              <span className="input-group-text bg-transparent border-0 text-muted">
                <Search size={18} />
              </span>
              <input
                type="text"
                className="form-control border-0 bg-transparent shadow-none"
                placeholder="Search monuments by name, architecture or history..."
                style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}
                value={search}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          {/* Season filter column */}
          <div className="col-md-4 col-lg-3">
            <div className="input-group border rounded-3 overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
              <span className="input-group-text bg-transparent border-0 text-muted">
                <Calendar size={18} />
              </span>
              <select
                className="form-select border-0 bg-transparent shadow-none text-muted"
                style={{ fontSize: '0.9rem', color: 'var(--text-primary)', cursor: 'pointer' }}
                value={season}
                onChange={handleSeasonChange}
              >
                <option value="All">All Seasons</option>
                <option value="October">October to March</option>
                <option value="November">November to February</option>
                <option value="Summer">Summer Months</option>
                <option value="Monsoon">Monsoon Months</option>
              </select>
            </div>
          </div>

          {/* Reset Filters / Info Column */}
          <div className="col-md-2 col-lg-2 text-center text-md-end">
            <button
              className="btn btn-outline-secondary w-100 rounded-pill py-1.5 d-flex align-items-center justify-content-center gap-1.5 small"
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
              onClick={() => {
                setSearch("");
                setSeason("All");
              }}
            >
              <SlidersHorizontal size={14} /> Clear
            </button>
          </div>

        </div>
      </div>

      {/* Grid listing */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-info" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : destinations.length > 0 ? (
        <div className="row g-4">
          {destinations.map((dest) => (
            <div key={dest.id} className="col-md-6 col-lg-4">
              <div className="card glass-card h-100 border overflow-hidden position-relative group" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                
                {/* Wishlist Toggle Button (Absolute top-right) */}
                <button
                  className="btn p-2 rounded-circle shadow-sm position-absolute top-0 end-0 m-3 z-3"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    border: '1px solid var(--border-color)',
                  }}
                  onClick={(e) => handleSaveToggle(dest.id, e)}
                  title={savedStatus[dest.id] ? "Remove from Saved" : "Save Place"}
                >
                  <Heart
                    size={16}
                    className={savedStatus[dest.id] ? "text-danger fill-danger" : "text-muted"}
                    style={{ fill: savedStatus[dest.id] ? '#ef4444' : 'none' }}
                  />
                </button>

                {/* Monument Image */}
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img
                    src={dest.image || dest.image_url}
                    alt={dest.name}
                    className="w-100 h-100 object-fit-cover transition"
                    style={{ transition: 'transform 0.4s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>

                {/* Monument Details */}
                <div className="card-body p-3.5 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold m-0 font-heading text-truncate" style={{ maxWidth: '180px', color: 'var(--text-primary)' }}>
                      {dest.name}
                    </h5>
                    <span className="badge bg-warning text-dark d-flex align-items-center gap-1 px-2 py-0.5" style={{ fontSize: '0.75rem' }}>
                      <Star size={10} className="fill-dark" /> {dest.average_rating || 4.5}
                    </span>
                  </div>

                  <p className="card-text small text-muted text-line-clamp-3 mb-3 flex-grow-1" style={{ lineHeight: '1.4', height: '58px', overflow: 'hidden' }}>
                    {dest.description}
                  </p>

                  <div className="border-top pt-2.5 mt-auto" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="d-flex justify-content-between align-items-center small text-muted mb-2">
                      <span className="d-flex align-items-center gap-1">
                        <MapPin size={12} className="text-info" /> {dest.name.includes("Vivekananda") || dest.name.includes("Palace") ? "Kanyakumari" : (dest.name.includes("Meenakshi") || dest.name.includes("Mahal") ? "Madurai" : (dest.name.includes("Shore") ? "Mamallapuram" : "Tamil Nadu"))}
                      </span>
                      <span>Season: <b>{dest.best_season.split(' ')[0]}</b></span>
                    </div>

                    <Link to={`/destinations/${dest.id}`} className="btn btn-premium w-100 py-1.5 text-center d-block rounded-pill">
                      View Details
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 border rounded-3 bg-light bg-opacity-25" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <p className="text-muted mb-0 small">No heritage monuments found matching the selected search criteria.</p>
        </div>
      )}

    </div>
  );
};

export default Destinations;
