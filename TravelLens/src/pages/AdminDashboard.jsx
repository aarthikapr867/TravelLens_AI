import React, { useState, useEffect } from 'react';
import { adminAPI, heritageAPI, reviewsAPI, galleryAPI } from '../services/api';
import { 
  LayoutDashboard, MapPin, Users, MessageSquare, Camera, Plus, 
  Trash2, Edit, Save, ShieldAlert, AlertCircle, Check
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  // Manage Destinations lists
  const [destinations, setDestinations] = useState([]);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [photos, setPhotos] = useState([]);

  // Add / Edit form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [history, setHistory] = useState("");
  const [architecture, setArchitecture] = useState("");
  const [entryFee, setEntryFee] = useState(0.0);
  const [timings, setTimings] = useState("");
  const [bestSeason, setBestSeason] = useState("");
  const [latitude, setLatitude] = useState(10.0);
  const [longitude, setLongitude] = useState(78.0);
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [nearbyAttractions, setNearbyAttractions] = useState("");
  const [photographyTips, setPhotographyTips] = useState("");
  
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDestinations = async () => {
    try {
      const response = await heritageAPI.listDestinations();
      setDestinations(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.listUsers();
      setUsers(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await adminAPI.listReviews();
      setReviews(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchGallery = async () => {
    try {
      const response = await adminAPI.listGallery();
      setPhotos(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    await fetchStats();
    await fetchDestinations();
    await fetchUsers();
    await fetchReviews();
    await fetchGallery();
    setLoading(false);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setHistory("");
    setArchitecture("");
    setEntryFee(0.0);
    setTimings("");
    setBestSeason("");
    setLatitude(10.0);
    setLongitude(78.0);
    setImageUrl("");
    setImageFile(null);
    setNearbyAttractions("");
    setPhotographyTips("");
    setEditingId(null);
    setShowAddForm(false);
    setFormError("");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setFormError("");
    setFormSuccess("");

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('history', history);
    formData.append('architecture', architecture);
    formData.append('entry_fee', entryFee);
    formData.append('timings', timings);
    formData.append('best_season', bestSeason);
    formData.append('latitude', latitude);
    formData.append('longitude', longitude);
    formData.append('nearby_attractions', nearbyAttractions);
    formData.append('photography_tips', photographyTips);

    if (imageUrl) {
      formData.append('image_url', imageUrl);
    }
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingId) {
        await adminAPI.updateDestination(editingId, formData);
        setFormSuccess("Heritage destination updated successfully.");
      } else {
        await adminAPI.createDestination(formData);
        setFormSuccess("New heritage destination created successfully.");
      }
      resetForm();
      await fetchDestinations();
      await fetchStats();
    } catch (err) {
      setFormError("Failed to save destination. Check fields.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditClick = (dest) => {
    setEditingId(dest.id);
    setName(dest.name);
    setDescription(dest.description);
    setHistory(dest.history);
    setArchitecture(dest.architecture);
    setEntryFee(dest.entry_fee);
    setTimings(dest.timings);
    setBestSeason(dest.best_season);
    setLatitude(dest.latitude);
    setLongitude(dest.longitude);
    setImageUrl(dest.image_url || "");
    setNearbyAttractions(dest.nearby_attractions);
    setPhotographyTips(dest.photography_tips);
    setShowAddForm(true);
  };

  const handleDeleteDestination = async (id) => {
    if (!window.confirm("Are you sure you want to delete this heritage monument?")) return;
    try {
      await adminAPI.deleteDestination(id);
      setDestinations(prev => prev.filter(d => d.id !== id));
      await fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user account?")) return;
    try {
      await adminAPI.deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
      await fetchStats();
    } catch (err) {
      alert("Error: Cannot delete admin accounts.");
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

  return (
    <div className="container py-5 animate-fade-in min-vh-100">
      
      {/* Top Banner */}
      <div className="d-flex align-items-center gap-2 mb-4">
        <ShieldAlert className="text-danger animate-pulse" size={32} />
        <div>
          <h1 className="fw-bold font-heading m-0 text-gradient display-5">Admin Control Panel</h1>
          <p className="text-muted small mb-0">Manager interface for heritage assets, visitors, comments, and uploads.</p>
        </div>
      </div>

      <div className="row g-4">
        {/* Navigation Sidebar */}
        <div className="col-lg-3">
          <div className="card glass-card border overflow-hidden" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
            <div className="list-group list-group-flush">
              <button 
                className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center gap-2.5 fw-semibold ${activeTab === 'overview' ? 'active text-primary' : 'bg-transparent text-muted'}`}
                style={{ color: activeTab === 'overview' ? 'var(--color-primary)' : 'var(--text-secondary)' }}
                onClick={() => setActiveTab("overview")}
              >
                <LayoutDashboard size={18} /> Stats Overview
              </button>
              <button 
                className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center gap-2.5 fw-semibold ${activeTab === 'monuments' ? 'active text-primary' : 'bg-transparent text-muted'}`}
                style={{ color: activeTab === 'monuments' ? 'var(--color-primary)' : 'var(--text-secondary)' }}
                onClick={() => setActiveTab("monuments")}
              >
                <MapPin size={18} /> Manage Monuments
              </button>
              <button 
                className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center gap-2.5 fw-semibold ${activeTab === 'users' ? 'active text-primary' : 'bg-transparent text-muted'}`}
                style={{ color: activeTab === 'users' ? 'var(--color-primary)' : 'var(--text-secondary)' }}
                onClick={() => setActiveTab("users")}
              >
                <Users size={18} /> Manage Users
              </button>
              <button 
                className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center gap-2.5 fw-semibold ${activeTab === 'reviews' ? 'active text-primary' : 'bg-transparent text-muted'}`}
                style={{ color: activeTab === 'reviews' ? 'var(--color-primary)' : 'var(--text-secondary)' }}
                onClick={() => setActiveTab("reviews")}
              >
                <MessageSquare size={18} /> Manage Reviews
              </button>
              <button 
                className={`list-group-item list-group-item-action border-0 py-3 d-flex align-items-center gap-2.5 fw-semibold ${activeTab === 'gallery' ? 'active text-primary' : 'bg-transparent text-muted'}`}
                style={{ color: activeTab === 'gallery' ? 'var(--color-primary)' : 'var(--text-secondary)' }}
                onClick={() => setActiveTab("gallery")}
              >
                <Camera size={18} /> Manage Scrapbook
              </button>
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div className="col-lg-9">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="row g-3">
              <div className="col-md-6 col-lg-3">
                <div className="card glass-card p-4 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                  <Users size={28} className="text-info mx-auto mb-2" />
                  <h6 className="small text-muted mb-1">Total Users</h6>
                  <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{stats?.total_users || 0}</h4>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-3">
                <div className="card glass-card p-4 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                  <MapPin size={28} className="text-info mx-auto mb-2" />
                  <h6 className="small text-muted mb-1">Monuments</h6>
                  <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{stats?.total_destinations || 0}</h4>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card glass-card p-4 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                  <MessageSquare size={28} className="text-info mx-auto mb-2" />
                  <h6 className="small text-muted mb-1">Total Reviews</h6>
                  <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{stats?.total_reviews || 0}</h4>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card glass-card p-4 border text-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
                  <Camera size={28} className="text-info mx-auto mb-2" />
                  <h6 className="small text-muted mb-1">Memories Uploaded</h6>
                  <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{stats?.total_photos || 0}</h4>
                </div>
              </div>
            </div>
          )}

          {/* Monuments Tab */}
          {activeTab === 'monuments' && (
            <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold font-heading m-0 text-gradient">Heritage Locations ({destinations.length})</h5>
                {!showAddForm && (
                  <button className="btn btn-premium btn-sm d-flex align-items-center gap-1" onClick={() => setShowAddForm(true)}>
                    <Plus size={16} /> Add Location
                  </button>
                )}
              </div>

              {/* Form to Add/Edit Destinations */}
              {showAddForm && (
                <div className="p-3 border rounded-3 mb-4 bg-light bg-opacity-25" style={{ borderColor: 'var(--border-color)' }}>
                  <h6 className="fw-bold mb-3">{editingId ? 'Edit Destination' : 'Add New Destination'}</h6>
                  {formError && <div className="alert alert-danger py-2 small">{formError}</div>}
                  
                  <form onSubmit={handleFormSubmit} className="row g-2">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Name</label>
                      <input type="text" className="form-control form-control-sm border shadow-none" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Entry Fee (INR)</label>
                      <input type="number" step="0.5" className="form-control form-control-sm border shadow-none" value={entryFee} onChange={(e) => setEntryFee(e.target.value)} required />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Best Season</label>
                      <input type="text" className="form-control form-control-sm border shadow-none" value={bestSeason} onChange={(e) => setBestSeason(e.target.value)} required />
                    </div>
                    <div className="col-md-12">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Description</label>
                      <textarea className="form-control form-control-sm border shadow-none" rows="2" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">History Context</label>
                      <textarea className="form-control form-control-sm border shadow-none" rows="2" value={history} onChange={(e) => setHistory(e.target.value)} required></textarea>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Architectural Details</label>
                      <textarea className="form-control form-control-sm border shadow-none" rows="2" value={architecture} onChange={(e) => setArchitecture(e.target.value)} required></textarea>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Opening Timings</label>
                      <input type="text" className="form-control form-control-sm border shadow-none" value={timings} onChange={(e) => setTimings(e.target.value)} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Latitude</label>
                      <input type="number" step="any" className="form-control form-control-sm border shadow-none" value={latitude} onChange={(e) => setLatitude(e.target.value)} required />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Longitude</label>
                      <input type="number" step="any" className="form-control form-control-sm border shadow-none" value={longitude} onChange={(e) => setLongitude(e.target.value)} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Image File Upload</label>
                      <input type="file" className="form-control form-control-sm border shadow-none" onChange={handleFileChange} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Or Image Fallback URL</label>
                      <input type="text" className="form-control form-control-sm border shadow-none" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">Nearby Attractions</label>
                      <input type="text" className="form-control form-control-sm border shadow-none" value={nearbyAttractions} onChange={(e) => setNearbyAttractions(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted mb-0.5">AI Photo Tips</label>
                      <textarea className="form-control form-control-sm border shadow-none" rows="2" value={photographyTips} onChange={(e) => setPhotographyTips(e.target.value)}></textarea>
                    </div>

                    <div className="col-12 mt-3 text-end d-flex justify-content-end gap-2">
                      <button type="submit" className="btn btn-sm btn-premium" disabled={actionLoading}>
                        {actionLoading ? 'Saving...' : 'Save Location'}
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={resetForm} disabled={actionLoading}>
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Destinations Grid listing */}
              <div className="table-responsive">
                <table className="table table-hover align-middle small">
                  <thead>
                    <tr>
                      <th>Monument</th>
                      <th>Best Season</th>
                      <th>Entry Fee</th>
                      <th>Co-ords</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {destinations.map(dest => (
                      <tr key={dest.id}>
                        <td className="fw-bold">{dest.name}</td>
                        <td>{dest.best_season.split(' ')[0]}</td>
                        <td>{dest.entry_fee > 0 ? `INR ${dest.entry_fee}` : 'Free'}</td>
                        <td>{dest.latitude.toFixed(2)}, {dest.longitude.toFixed(2)}</td>
                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-1.5">
                            <button className="btn btn-sm btn-outline-info p-1" onClick={() => handleEditClick(dest)}>
                              <Edit size={12} />
                            </button>
                            <button className="btn btn-sm btn-outline-danger p-1" onClick={() => handleDeleteDestination(dest.id)}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <h5 className="fw-bold font-heading mb-4 text-gradient">Registered Users ({users.length})</h5>
              <div className="table-responsive">
                <table className="table table-hover align-middle small">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Email</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Role</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td className="fw-bold">@{u.username}</td>
                        <td>{u.email}</td>
                        <td>{u.first_name || '-'}</td>
                        <td>{u.last_name || '-'}</td>
                        <td>
                          <span className={`badge ${u.is_staff ? 'bg-danger text-white' : 'bg-light text-dark'}`}>
                            {u.is_staff ? 'Admin' : 'Visitor'}
                          </span>
                        </td>
                        <td className="text-end">
                          {!u.is_staff && (
                            <button className="btn btn-sm btn-outline-danger p-1" onClick={() => handleDeleteUser(u.id)} title="Delete Account">
                              <Trash2 size={12} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <h5 className="fw-bold font-heading mb-4 text-gradient">User Reviews ({reviews.length})</h5>
              {reviews.length > 0 ? (
                <div className="d-flex flex-column gap-3">
                  {reviews.map(rev => (
                    <div key={rev.id} className="p-3 border rounded-3 bg-light bg-opacity-25 d-flex justify-content-between align-items-start" style={{ borderColor: 'var(--border-color)' }}>
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <span className="fw-bold small" style={{ color: 'var(--text-primary)' }}>@{rev.username}</span>
                          <span className="small text-muted" style={{ fontSize: '0.75rem' }}>reviewed <b>{rev.destination_name}</b></span>
                        </div>
                        <p className="small mb-0 mt-1" style={{ color: 'var(--text-secondary)' }}>"{rev.comment}"</p>
                      </div>
                      
                      <button className="btn btn-sm btn-outline-danger p-1 shrink-0" onClick={async () => {
                        if (!window.confirm("Delete this review?")) return;
                        try {
                          await reviewsAPI.deleteReview(rev.id);
                        } catch(e) {
                          console.error("Failed to delete review", e);
                        }
                        // Re-fetch review listing
                        fetchReviews();
                        fetchStats();
                      }}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="small text-muted text-center py-4">No reviews posted yet.</p>
              )}
            </div>
          )}

          {/* Scrapbook / Gallery Tab */}
          {activeTab === 'gallery' && (
            <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
              <h5 className="fw-bold font-heading mb-4 text-gradient">Scrapbook Uploads ({photos.length})</h5>
              {photos.length > 0 ? (
                <div className="row g-3">
                  {photos.map(p => (
                    <div key={p.id} className="col-md-4">
                      <div className="card border overflow-hidden bg-light bg-opacity-10 h-100" style={{ borderColor: 'var(--border-color)' }}>
                        <img src={p.image} alt={p.caption} className="w-100 object-fit-cover" style={{ height: '100px' }} />
                        <div className="p-2 d-flex justify-content-between align-items-center">
                          <span className="small text-truncate" style={{ maxWidth: '100px', color: 'var(--text-primary)' }}>{p.caption || 'Photo'}</span>
                          <button className="btn btn-sm btn-outline-danger p-1" onClick={async () => {
                            if (!window.confirm("Delete this scrapbook photo?")) return;
                            try {
                              await galleryAPI.deletePhoto(p.id);
                              fetchGallery();
                              fetchStats();
                            } catch(e){}
                          }}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="small text-muted text-center py-4">No scrapbook photos uploaded yet.</p>
              )}
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
