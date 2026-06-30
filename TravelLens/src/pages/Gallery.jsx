import React, { useState, useEffect } from 'react';
import { galleryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PhotoCard from '../components/PhotoCard';
import { 
  Camera, Upload, Eye, EyeOff, Plus, Check, 
  Trash2, Share2, Download, Image as ImageIcon, AlertCircle
} from 'lucide-react';

const Gallery = () => {
  const { user } = useAuth();
  
  const [photos, setPhotos] = useState([]);
  const [filterMyPhotos, setFilterMyPhotos] = useState(false);
  const [loading, setLoading] = useState(true);

  // Upload Form states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [caption, setCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      const response = await galleryAPI.listPhotos(filterMyPhotos);
      setPhotos(response.data);
    } catch (err) {
      console.error("Failed to load photo scrapbook:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [filterMyPhotos]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setUploadError("Image size exceeds 5MB.");
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
      setUploadError("");
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadError("Please choose a photo file to upload.");
      return;
    }
    setUploadError("");
    setUploading(true);

    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('caption', caption);

    try {
      await galleryAPI.uploadPhoto(formData);
      // Reset form
      setCaption("");
      setSelectedFile(null);
      setShowUploadModal(false);
      // Re-fetch listing
      fetchPhotos();
    } catch (err) {
      setUploadError(err.response?.data?.error || "Failed to upload photo. Make sure it is a valid image.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (id) => {
    if (!window.confirm("Are you sure you want to delete this memory photo?")) return;
    try {
      await galleryAPI.deletePhoto(id);
      setPhotos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Failed to delete image", err);
    }
  };

  return (
    <div className="container py-5 animate-fade-in min-vh-100">
      
      {/* Page Header bar */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-5">
        <div>
          <div className="d-inline-flex align-items-center gap-1.5 bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-pill mb-2">
            <Camera size={14} className="text-info" />
            <span className="small fw-semibold">Interactive Memory scrapbook</span>
          </div>
          <h1 className="fw-bold font-heading text-gradient m-0 display-5">Memory Lane</h1>
          <p className="text-muted small mb-0 mt-1">Browse and preserve travel snaps from ancient heritage monuments.</p>
        </div>

        <div className="d-flex gap-2 align-self-start">
          {user && (
            <button 
              className="btn btn-outline-primary rounded-pill px-4 d-flex align-items-center gap-1.5"
              onClick={() => setFilterMyPhotos(!filterMyPhotos)}
            >
              {filterMyPhotos ? <EyeOff size={16} /> : <Eye size={16} />}
              {filterMyPhotos ? 'Show All Photos' : 'Show My Photos'}
            </button>
          )}

          {user ? (
            <button 
              className="btn btn-premium d-flex align-items-center gap-1.5"
              onClick={() => setShowUploadModal(true)}
            >
              <Plus size={18} /> Upload Photo
            </button>
          ) : (
            <a 
              href="/login" 
              className="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center gap-1.5"
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
            >
              <Upload size={16} /> Login to Upload
            </a>
          )}
        </div>
      </div>

      {/* Inline Upload Form dialog / block */}
      {showUploadModal && (
        <div className="card glass-card p-4 border mb-5 shadow-md animate-fade-in" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold font-heading m-0 text-gradient">Upload Travel Memory</h5>
            <button className="btn btn-sm btn-link text-muted text-decoration-none" onClick={() => {
              setShowUploadModal(false);
              setUploadError("");
            }}>Cancel</button>
          </div>

          {uploadError && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
              <AlertCircle size={14} />
              <span>{uploadError}</span>
            </div>
          )}

          <form onSubmit={handleUploadSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-semibold text-muted">Select Image File</label>
              <input
                type="file"
                className="form-control border shadow-none"
                accept="image/*"
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                onChange={handleFileChange}
                required
                disabled={uploading}
              />
              <span className="small text-muted mt-1 d-block" style={{ fontSize: '0.75rem' }}>Limit: 5MB (JPG, PNG, WEBP)</span>
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-semibold text-muted">Image Caption</label>
              <input
                type="text"
                className="form-control border shadow-none"
                placeholder="e.g. Magnificent Gopuram at Meenakshi Amman Temple"
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                disabled={uploading}
              />
            </div>

            <div className="col-12 text-end">
              <button type="submit" className="btn btn-premium" disabled={uploading}>
                {uploading ? 'Uploading...' : 'Publish Photo'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid Scrapbook list */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-info" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : photos.length > 0 ? (
        <div className="row g-4">
          {photos.map((photo) => (
            <div key={photo.id} className="col-md-6 col-lg-4">
              <PhotoCard photo={photo} onDelete={handleDeletePhoto} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 border rounded-3 bg-light bg-opacity-25" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <ImageIcon className="text-muted mb-3" size={40} />
          <p className="text-muted mb-0 small">No scrapbook memories uploaded yet. Be the first to share your travels!</p>
        </div>
      )}

    </div>
  );
};

export default Gallery;
