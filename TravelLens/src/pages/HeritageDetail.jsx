import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { heritageAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Compass, History, Building2, CalendarDays, Coins, 
  Camera, MapPin, Heart, ArrowLeft, Star, ExternalLink, Sparkles 
} from 'lucide-react';

// Fix Leaflet marker icon issue in React builds
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const HeritageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("info");

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const response = await heritageAPI.getDestination(id);
        setDestination(response.data);
        setIsSaved(response.data.is_saved);
      } catch (err) {
        setError("Failed to load details. The monument might not exist.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleSaveToggle = async () => {
    if (!user) {
      alert("Please log in to save places.");
      return;
    }
    try {
      const response = await heritageAPI.toggleSave(destination.id);
      setIsSaved(response.data.saved);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger max-w-500 mx-auto" role="alert">
          {error || "Destination not found."}
        </div>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/destinations')}>
          Back to Destinations
        </button>
      </div>
    );
  }

  // Google Maps navigation URL
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${destination.latitude},${destination.longitude}`;

  return (
    <div className="animate-fade-in pb-5">
      
      {/* Banner Hero */}
      <section 
        className="position-relative text-white py-5 d-flex align-items-end"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.85)), url("${destination.image || destination.image_url}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px'
        }}
      >
        <div className="container">
          <button 
            className="btn btn-link text-white p-0 d-flex align-items-center gap-1.5 mb-3 text-decoration-none"
            onClick={() => navigate('/destinations')}
          >
            <ArrowLeft size={16} /> Back to Listings
          </button>
          
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
            <div>
              <span className="badge bg-info px-3 py-1 rounded-pill mb-2">Tamil Nadu Heritage</span>
              <h1 className="display-4 fw-extrabold m-0 font-heading text-white">{destination.name}</h1>
              <div className="d-flex align-items-center gap-3 mt-2 text-light" style={{ fontSize: '0.9rem' }}>
                <span className="d-flex align-items-center gap-1">
                  <MapPin size={14} className="text-info" /> Lat: {destination.latitude.toFixed(4)}, Lng: {destination.longitude.toFixed(4)}
                </span>
                <span>•</span>
                <span className="d-flex align-items-center gap-1">
                  <Star size={14} className="text-warning fill-warning" /> {destination.average_rating || 4.5}
                </span>
              </div>
            </div>
            
            <div className="d-flex gap-2">
              <button 
                className={`btn rounded-pill px-4 py-2 d-flex align-items-center gap-1.5 ${isSaved ? 'btn-danger' : 'btn-outline-light'}`}
                onClick={handleSaveToggle}
              >
                <Heart size={16} className={isSaved ? 'fill-white' : ''} />
                {isSaved ? 'Saved to List' : 'Save Place'}
              </button>
              <button 
                className="btn btn-premium d-flex align-items-center gap-1.5"
                onClick={() => navigate('/planner', { state: { targetDestination: destination.name } })}
              >
                <Sparkles size={16} /> AI Planner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="container mt-5">
        <div className="row g-4">
          
          {/* Left Block - Tabbed contents */}
          <div className="col-lg-8">
            <div className="card glass-card border overflow-hidden" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              
              {/* Tab Header bar */}
              <div className="d-flex border-bottom overflow-x-auto" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                <button 
                  className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeTab === 'info' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                  style={{ borderBottomWidth: '3px !important', color: activeTab === 'info' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                  onClick={() => setActiveTab("info")}
                >
                  <History size={16} className="me-1.5 d-inline" /> History & Architecture
                </button>
                <button 
                  className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeTab === 'specs' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                  style={{ borderBottomWidth: '3px !important', color: activeTab === 'specs' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                  onClick={() => setActiveTab("specs")}
                >
                  <CalendarDays size={16} className="me-1.5 d-inline" /> Entry & Timings
                </button>
                <button 
                  className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeTab === 'photo' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                  style={{ borderBottomWidth: '3px !important', color: activeTab === 'photo' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                  onClick={() => setActiveTab("photo")}
                >
                  <Camera size={16} className="me-1.5 d-inline" /> AI Photography Guide
                </button>
                <button 
                  className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeTab === 'map' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                  style={{ borderBottomWidth: '3px !important', color: activeTab === 'map' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                  onClick={() => setActiveTab("map")}
                >
                  <MapPin size={16} className="me-1.5 d-inline" /> Location Map
                </button>
              </div>

              {/* Tab Body contents */}
              <div className="card-body p-4">
                
                {/* Info Tab */}
                {activeTab === 'info' && (
                  <div className="d-flex flex-column gap-4">
                    <div>
                      <h4 className="fw-bold font-heading mb-2 text-gradient d-flex align-items-center gap-2">
                        <History size={20} className="text-info" /> Historical Context
                      </h4>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        {destination.history}
                      </p>
                    </div>
                    
                    <hr style={{ borderColor: 'var(--border-color)' }} />
                    
                    <div>
                      <h4 className="fw-bold font-heading mb-2 text-gradient d-flex align-items-center gap-2">
                        <Building2 size={20} className="text-info" /> Architectural Highlights
                      </h4>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        {destination.architecture}
                      </p>
                    </div>
                  </div>
                )}

                {/* Specs Tab */}
                {activeTab === 'specs' && (
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="p-3 border rounded-3 h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                        <div className="d-flex align-items-center gap-2 mb-2 text-info">
                          <Coins size={20} />
                          <h6 className="m-0 fw-bold font-heading">Entry Fees</h6>
                        </div>
                        <p className="fw-bold fs-5 mb-1" style={{ color: 'var(--text-primary)' }}>
                          {destination.entry_fee > 0 ? `INR ${destination.entry_fee}` : 'Free Admission'}
                        </p>
                        <span className="small text-muted">Additional camera charges may apply inside.</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="p-3 border rounded-3 h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                        <div className="d-flex align-items-center gap-2 mb-2 text-info">
                          <CalendarDays size={20} />
                          <h6 className="m-0 fw-bold font-heading">Opening Timings</h6>
                        </div>
                        <p className="fw-medium mb-1" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                          {destination.timings}
                        </p>
                        <span className="small text-muted">Open all days of the week.</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="p-3 border rounded-3 h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                        <div className="d-flex align-items-center gap-2 mb-2 text-info">
                          <Compass size={20} />
                          <h6 className="m-0 fw-bold font-heading">Best Visiting Season</h6>
                        </div>
                        <p className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                          {destination.best_season}
                        </p>
                        <span className="small text-muted">Optimal weather for heritage walks.</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="p-3 border rounded-3 h-100" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                        <div className="d-flex align-items-center gap-2 mb-2 text-info">
                          <MapPin size={20} />
                          <h6 className="m-0 fw-bold font-heading">Nearby Attractions</h6>
                        </div>
                        <p className="small mb-0" style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                          {destination.nearby_attractions}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Photography Tab */}
                {activeTab === 'photo' && (
                  <div>
                    <h4 className="fw-bold font-heading mb-3 text-gradient d-flex align-items-center gap-2">
                      <Camera size={20} className="text-info" /> AI Photo Assistance & Tips
                    </h4>
                    
                    <div className="alert alert-info border bg-info bg-opacity-10 d-flex gap-2.5 p-3 mb-4 rounded-3 text-info" style={{ borderColor: 'rgba(var(--color-secondary), 0.2)' }}>
                      <Sparkles size={20} className="shrink-0 animate-pulse" />
                      <p className="small m-0 text-secondary" style={{ color: 'var(--text-secondary)' }}>
                        Our AI recommends these precise visual instructions based on seasonal solar positions, architectural elevations, and tourist crowds.
                      </p>
                    </div>

                    <p className="small" style={{ color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                      {destination.photography_tips}
                    </p>
                  </div>
                )}

                {/* Interactive Map Tab */}
                {activeTab === 'map' && (
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold font-heading m-0" style={{ color: 'var(--text-primary)' }}>Interactive Location Map</h5>
                      <a 
                        href={googleMapsUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-sm btn-outline-info d-inline-flex align-items-center gap-1 rounded-pill px-3"
                      >
                        Navigate on Google Maps <ExternalLink size={12} />
                      </a>
                    </div>
                    
                    <div style={{ height: '350px', position: 'relative' }}>
                      <MapContainer 
                        center={[destination.latitude, destination.longitude]} 
                        zoom={14} 
                        scrollWheelZoom={false}
                        style={{ height: '100%', width: '100%' }}
                      >
                        <TileLayer
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[destination.latitude, destination.longitude]}>
                          <Popup>
                            <span className="fw-bold">{destination.name}</span>
                          </Popup>
                        </Marker>
                      </MapContainer>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Right Block - Action Column */}
          <div className="col-lg-4">
            <div className="card glass-card p-4 border mb-4 text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex mx-auto mb-3 text-primary">
                <Compass size={28} className="text-info" />
              </div>
              <h5 className="fw-bold font-heading mb-2" style={{ color: 'var(--text-primary)' }}>Explore Tamil Nadu</h5>
              <p className="small text-muted mb-4">Planning a trip here? Let our Gemini AI create a fully custom daily travel schedule, budget sheet, and photography list.</p>
              
              <button 
                className="btn btn-premium w-100 d-flex align-items-center justify-content-center gap-2 py-2"
                onClick={() => navigate('/planner', { state: { targetDestination: destination.name } })}
              >
                <Sparkles size={16} /> Generate AI Trip Plan
              </button>
            </div>
            
            <div className="card glass-card p-4 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <h6 className="fw-bold font-heading mb-3" style={{ color: 'var(--text-primary)' }}>Weather Information</h6>
              <div className="d-flex justify-content-center align-items-center gap-2 mb-2 text-info">
                <span className="fs-3 fw-extrabold">30°C</span>
                <span className="small text-muted">| Clear Skies</span>
              </div>
              <p className="small text-muted mb-0">Best visiting hours: <b>Early Morning (6:00 AM)</b> or <b>Late Afternoon (4:00 PM)</b>.</p>
            </div>
          </div>

        </div>

        {/* Reviews Section */}
        <ReviewSection destinationId={destination.id} />
      </section>

    </div>
  );
};

export default HeritageDetail;
