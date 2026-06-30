import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { heritageAPI } from '../services/api';
import { Compass, Sparkles, Map, Camera, Heart, Search, ArrowRight, Star } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredPlaces, setFeaturedPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await heritageAPI.listDestinations();
        // Take the first 3 locations as featured
        setFeaturedPlaces(response.data.slice(0, 3));
      } catch (err) {
        console.error("Failed to load featured places:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/destinations');
    }
  };

  const testimonials = [
    {
      name: "Aravind Swamy",
      role: "Architectural Researcher",
      comment: "TravelLens AI transformed my visit to Thanjavur! The AI photography suggestions saved me from dealing with harsh shadows, and the history details were amazingly accurate.",
      rating: 5
    },
    {
      name: "Meera Krishnan",
      role: "Travel Blogger",
      comment: "The AI Trip Planner created a custom 4-day temple itinerary for my family in minutes, complete with accurate budget estimations. Incredible tool!",
      rating: 5
    },
    {
      name: "David Miller",
      role: "International Tourist",
      comment: "As an expat, navigating Tamil Nadu's heritage could have been confusing, but the detailed timings, entry fees, and integrated maps made it so simple.",
      rating: 5
    }
  ];

  return (
    <div className="animate-fade-in pb-5">
      {/* Hero Section */}
      <section 
        className="position-relative text-white py-5 d-flex align-items-center"
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url("https://images.unsplash.com/photo-1600100397608-f010e4fa0b87?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '80vh'
        }}
      >
        <div className="container py-5 text-center">
          <div className="d-inline-flex align-items-center gap-2 bg-white bg-opacity-10 border border-white border-opacity-25 rounded-pill px-3.5 py-1 mb-4 backdrop-blur">
            <Sparkles size={16} className="text-warning animate-pulse" />
            <span className="small fw-semibold letter-spacing-wide">Powered by Gemini AI Model</span>
          </div>
          
          <h1 className="display-3 fw-extrabold mb-3 font-heading text-white">
            Discover the Soul of <br />
            <span className="text-info">Dravidian Heritage</span>
          </h1>
          
          <p className="lead mx-auto mb-4 max-w-600 text-light opacity-90" style={{ fontSize: '1.2rem', maxWidth: '650px' }}>
            Embark on a personalized journey across Tamil Nadu's ancient temples, majestic forts, and cultural landmarks with smart AI planning and photography guides.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="mx-auto mb-4 shadow-lg p-2 rounded-pill bg-white d-flex align-items-center" style={{ maxWidth: '550px' }}>
            <div className="d-flex align-items-center flex-grow-1 px-3 text-dark">
              <Search size={20} className="text-muted me-2" />
              <input
                type="text"
                className="form-control border-0 p-0 shadow-none bg-transparent"
                placeholder="Search Thanjavur, Madurai, Shore Temple..."
                style={{ fontSize: '1rem', color: '#000' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-premium d-flex align-items-center gap-2 rounded-pill">
              Explore <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* Feature Introductions Section */}
      <section className="container py-5 my-3">
        <div className="text-center mb-5">
          <h2 className="fw-bold font-heading text-gradient">Intelligent Tourism Features</h2>
          <p className="text-muted small">How TravelLens AI upgrades your heritage exploration</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex mx-auto mb-3 text-primary">
                <Map size={32} className="text-info" />
              </div>
              <h5 className="fw-bold mb-2 font-heading" style={{ color: 'var(--text-primary)' }}>AI Trip Planner</h5>
              <p className="small text-muted mb-0">Input your destination, travel period, and budget. Get a custom day-by-day itinerary, exact budget allocation chart, and PDF downloads.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex mx-auto mb-3 text-primary">
                <Camera size={32} className="text-info" />
              </div>
              <h5 className="fw-bold mb-2 font-heading" style={{ color: 'var(--text-primary)' }}>AI Photography Guide</h5>
              <p className="small text-muted mb-0">Discover precise monument photography spots, sunset angles, optimal timings, and architectural viewpoints generated for you.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-flex mx-auto mb-3 text-primary">
                <Heart size={32} className="text-info" />
              </div>
              <h5 className="fw-bold mb-2 font-heading" style={{ color: 'var(--text-primary)' }}>Interactive Scrapbook</h5>
              <p className="small text-muted mb-0">Upload and tag your custom travel photos in our digital scrapbooking wall. Share details, save memories, and review places.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Places Section */}
      <section className="container py-5 border-top" style={{ borderColor: 'var(--border-color)' }}>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold font-heading m-0 text-gradient">Featured Heritage Landmarks</h2>
            <p className="text-muted small mb-0">Most visited historical monuments in Tamil Nadu</p>
          </div>
          <Link to="/destinations" className="btn btn-outline-primary rounded-pill px-4 d-flex align-items-center gap-1.5 self-start">
            View All Places <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-info" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {featuredPlaces.map((place) => (
              <div key={place.id} className="col-md-4">
                <div className="card glass-card h-100 border overflow-hidden" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                  <img
                    src={place.image || place.image_url}
                    alt={place.name}
                    className="w-100 object-fit-cover"
                    style={{ height: '220px' }}
                  />
                  <div className="card-body p-3.5">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="fw-bold m-0 text-truncate font-heading" style={{ maxWidth: '180px', color: 'var(--text-primary)' }}>{place.name}</h5>
                      <span className="badge bg-warning text-dark d-flex align-items-center gap-1 px-2.5 py-1">
                        <Star size={12} className="fill-dark" /> {place.average_rating || 4.5}
                      </span>
                    </div>
                    
                    <p className="card-text small text-muted text-line-clamp-3 mb-3" style={{ lineHeight: '1.4', height: '58px', overflow: 'hidden' }}>
                      {place.description}
                    </p>
                    
                    <div className="d-flex justify-content-between align-items-center small text-muted border-top pt-2.5" style={{ borderColor: 'var(--border-color)' }}>
                      <span>Season: <b>{place.best_season.split(' ')[0]}</b></span>
                      <Link to={`/destinations/${place.id}`} className="btn btn-sm btn-outline-info rounded-pill px-3">
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="py-5 bg-opacity-25 border-top" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold font-heading text-gradient">What Travelers Say</h2>
            <p className="text-muted small">Reviews and testimonials from heritage enthusiasts</p>
          </div>

          <div className="row g-4">
            {testimonials.map((test, index) => (
              <div key={index} className="col-md-4">
                <div className="card glass-card p-4 border h-100 text-start" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                  <div className="d-flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} className="text-warning fill-warning" style={{ fill: 'var(--color-accent)' }} />
                    ))}
                  </div>
                  <p className="small mb-4 text-secondary italic" style={{ color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: '1.4' }}>
                    "{test.comment}"
                  </p>
                  <div>
                    <h6 className="m-0 fw-bold small" style={{ color: 'var(--text-primary)' }}>{test.name}</h6>
                    <span className="small text-muted" style={{ fontSize: '0.75rem' }}>{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
