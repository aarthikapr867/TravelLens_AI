import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Shield, HelpCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-5 mt-auto border-top" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Compass className="text-info" size={24} />
              <span className="font-heading fw-bold fs-5 text-gradient">TravelLens AI</span>
            </div>
            <p className="small mb-4" style={{ color: 'var(--text-secondary)' }}>
              Intelligent heritage tourism web application powered by artificial intelligence. Experience Tamil Nadu's architectural and cultural wonders with customized travel plans, photography guides, and a digital memories scrapbook.
            </p>
            <div className="d-flex gap-2">
              <span className="badge bg-light text-dark border p-2">v1.0.0</span>
              <span className="badge bg-light text-dark border p-2">Gemini AI</span>
              <span className="badge bg-light text-dark border p-2">React & Django</span>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="fw-bold mb-3 font-heading" style={{ color: 'var(--text-primary)' }}>App Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Home</Link></li>
              <li><Link to="/destinations" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Destinations</Link></li>
              <li><Link to="/planner" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>AI Trip Planner</Link></li>
              <li><Link to="/gallery" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Memory Lane</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="fw-bold mb-3 font-heading" style={{ color: 'var(--text-primary)' }}>Legal & Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}><Shield size={12} className="me-1" /> Privacy Policy</a></li>
              <li><a href="#" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}>Terms of Service</a></li>
              <li><a href="#" className="text-decoration-none" style={{ color: 'var(--text-secondary)' }}><HelpCircle size={12} className="me-1" /> Help Desk</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3 font-heading" style={{ color: 'var(--text-primary)' }}>Contact Desk</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small" style={{ color: 'var(--text-secondary)' }}>
              <li className="d-flex align-items-center gap-2">
                <MapPin size={16} className="text-info shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Mail size={16} className="text-info shrink-0" />
                <span>support@travellens.ai</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Phone size={16} className="text-info shrink-0" />
                <span>+91 44 2468 9012</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />
        
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small" style={{ color: 'var(--text-muted)' }}>
          <span>© {new Date().getFullYear()} TravelLens AI. All rights reserved.</span>
          <span>Crafted for premium heritage tourism experiences.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
