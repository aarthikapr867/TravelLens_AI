import React, { useState } from 'react';
import { Download, Trash2, Share2, Calendar, User, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PhotoCard = ({ photo, onDelete }) => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    // Generate actual URL
    const shareUrl = photo.image.startsWith('http') ? photo.image : `${window.location.origin}${photo.image}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    // Open image in a new tab or trigger actual browser download
    const link = document.createElement('a');
    link.href = photo.image;
    link.target = '_blank';
    link.download = photo.caption || `TravelLens_Photo_${photo.id}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isOwner = user && photo.user === user.id;

  return (
    <div className="card glass-card h-100 border overflow-hidden position-relative group animate-fade-in" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
      {/* Image container with hover overlay effect */}
      <div className="position-relative overflow-hidden" style={{ minHeight: '220px', maxHeight: '300px' }}>
        <img
          src={photo.image}
          alt={photo.caption || "Travel photo"}
          className="w-100 h-100 object-fit-cover transition"
          style={{ transition: 'transform 0.5s ease', minHeight: '220px' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        
        {/* Overlay hover controls */}
        <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient d-flex justify-content-between align-items-end" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.85))' }}>
          <div className="text-white">
            <h6 className="m-0 fw-bold small text-truncate" style={{ maxWidth: '180px' }}>
              {photo.caption || "Memorable Heritage Sight"}
            </h6>
            <div className="d-flex align-items-center gap-1.5 mt-1" style={{ fontSize: '0.75rem', opacity: '0.8' }}>
              <User size={10} /> <span className="text-truncate" style={{ maxWidth: '80px' }}>{photo.username}</span>
              <span className="mx-1">•</span>
              <Calendar size={10} /> <span>{new Date(photo.uploaded_at).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="d-flex gap-1">
            <button className="btn btn-sm btn-light p-1.5 rounded-circle shadow" onClick={handleDownload} title="Download Photo">
              <Download size={14} className="text-dark" />
            </button>
            <button className="btn btn-sm btn-light p-1.5 rounded-circle shadow" onClick={handleShare} title="Copy Share Link">
              {copied ? <Check size={14} className="text-success" /> : <Share2 size={14} className="text-dark" />}
            </button>
            {isOwner && (
              <button className="btn btn-sm btn-danger p-1.5 rounded-circle shadow" onClick={() => onDelete(photo.id)} title="Delete Photo">
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
