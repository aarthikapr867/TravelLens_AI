import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { plannerAPI, heritageAPI, galleryAPI } from '../services/api';
import PhotoCard from '../components/PhotoCard';
import { 
  User, Mail, MapPin, ClipboardList, Heart, Image as ImageIcon, 
  Settings, LogOut, Check, Save, Download, Trash2, Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  // Sidebar editing states
  const [firstName, setFirstName] = useState(user?.first_name || "");
  const [lastName, setLastName] = useState(user?.last_name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState(user?.profile?.bio || "");
  const [location, setLocation] = useState(user?.profile?.location || "");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.profile?.avatar || "");
  
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  // History list states
  const [savedPlans, setSavedPlans] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [myPhotos, setMyPhotos] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState("trips");

  const fetchProfileHistory = async () => {
    setPlansLoading(true);
    try {
      // Fetch Saved trip plans
      const plansResponse = await plannerAPI.getHistory();
      setSavedPlans(plansResponse.data);

      // Fetch Saved destinations
      const wishlistResponse = await heritageAPI.listSaved();
      setWishlist(wishlistResponse.data);

      // Fetch user scrapbook uploads
      const photosResponse = await galleryAPI.listPhotos(true);
      setMyPhotos(photosResponse.data);
    } catch (err) {
      console.error("Failed to load profile history:", err);
    } finally {
      setPlansLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileHistory();
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    setSaveSuccess(false);

    const formData = new FormData();
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('email', email);
    formData.append('bio', bio);
    formData.append('location', location);
    
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    const result = await updateProfile(formData);
    setSaving(false);

    if (result.success) {
      setSaveSuccess(true);
      setEditMode(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } else {
      setErrors(result.errors);
    }
  };

  const handleDeletePlan = async (id) => {
    if (!window.confirm("Are you sure you want to delete this trip itinerary from history?")) return;
    try {
      await plannerAPI.deletePlan(id);
      setSavedPlans(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Failed to delete plan", err);
    }
  };

  const handleRemoveWishlist = async (id) => {
    try {
      await heritageAPI.toggleSave(id);
      setWishlist(prev => prev.filter(w => w.destination !== id));
    } catch (err) {
      console.error("Failed to remove from wishlist", err);
    }
  };

  const handleDeletePhoto = async (id) => {
    if (!window.confirm("Are you sure you want to delete this photo from your scrapbook?")) return;
    try {
      await galleryAPI.deletePhoto(id);
      setMyPhotos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Failed to delete image", err);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="container py-5 animate-fade-in min-vh-100">
      <div className="row g-4">
        
        {/* Profile Sidebar */}
        <div className="col-lg-4">
          <div className="card glass-card p-4 border text-center h-100" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
            
            {/* User Avatar */}
            <div className="position-relative d-inline-block mx-auto mb-3">
              <div 
                className="rounded-circle overflow-hidden border shadow-md d-flex align-items-center justify-content-center"
                style={{ width: '110px', height: '110px', backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
              >
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Profile" className="w-100 h-100 object-fit-cover" />
                ) : (
                  <User size={48} className="text-muted" />
                )}
              </div>
              
              {editMode && (
                <label className="btn btn-sm btn-premium p-1.5 rounded-circle shadow position-absolute bottom-0 end-0 cursor-pointer" style={{ cursor: 'pointer' }}>
                  <ImageIcon size={14} />
                  <input type="file" className="d-none" accept="image/*" onChange={handleAvatarChange} />
                </label>
              )}
            </div>

            {/* Profile editing states */}
            {!editMode ? (
              <>
                <h4 className="fw-bold font-heading m-0 text-gradient">{user?.first_name ? `${user.first_name} ${user.last_name}` : user?.username}</h4>
                <span className="small text-muted d-block mt-0.5">@{user?.username}</span>
                
                {location && (
                  <span className="small text-muted d-inline-flex align-items-center gap-1.5 mt-2 justify-content-center">
                    <MapPin size={12} className="text-info" /> {location}
                  </span>
                )}

                <p className="small mt-3 mb-4" style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {bio || "No biography details specified yet. Click edit to add a brief travel summary."}
                </p>

                <div className="d-flex flex-column gap-2">
                  <button className="btn btn-outline-primary rounded-pill w-100 d-flex align-items-center justify-content-center gap-1.5" onClick={() => setEditMode(true)}>
                    <Settings size={14} /> Edit Profile
                  </button>
                  <button className="btn btn-outline-danger rounded-pill w-100 d-flex align-items-center justify-content-center gap-1.5" onClick={handleLogout}>
                    <LogOut size={14} /> Log Out
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleProfileSubmit} className="text-start">
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label small fw-semibold text-muted mb-1">First Name</label>
                    <input
                      type="text"
                      className="form-control form-control-sm border shadow-none"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold text-muted mb-1">Last Name</label>
                    <input
                      type="text"
                      className="form-control form-control-sm border shadow-none"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-2">
                  <label className="form-label small fw-semibold text-muted mb-1">Email Address</label>
                  <input
                    type="email"
                    className="form-control form-control-sm border shadow-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  {errors.email && <span className="text-danger small mt-0.5 d-block" style={{ fontSize: '0.7rem' }}>{errors.email[0]}</span>}
                </div>

                <div className="mb-2">
                  <label className="form-label small fw-semibold text-muted mb-1">Location</label>
                  <input
                    type="text"
                    className="form-control form-control-sm border shadow-none"
                    placeholder="e.g. Chennai, India"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-muted mb-1">Bio Description</label>
                  <textarea
                    className="form-control form-control-sm border shadow-none"
                    rows="3"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-sm btn-premium w-50" disabled={saving}>
                    <Save size={12} className="me-1 d-inline" /> {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-sm btn-outline-secondary w-50" 
                    onClick={() => {
                      setEditMode(false);
                      setFirstName(user?.first_name || "");
                      setLastName(user?.last_name || "");
                      setEmail(user?.email || "");
                      setBio(user?.profile?.bio || "");
                      setLocation(user?.profile?.location || "");
                      setAvatarPreview(user?.profile?.avatar || "");
                    }}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {saveSuccess && (
              <div className="alert alert-success d-inline-flex align-items-center gap-1.5 py-1.5 px-3 mt-3 mb-0 small mx-auto">
                <Check size={14} /> Profile updated.
              </div>
            )}
          </div>
        </div>

        {/* History / Activities Tabs */}
        <div className="col-lg-8">
          <div className="card glass-card border overflow-hidden h-100" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)', transform: 'none' }}>
            
            {/* Headers Tabs bar */}
            <div className="d-flex border-bottom" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
              <button 
                className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeSubTab === 'trips' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                style={{ borderBottomWidth: '3px !important', color: activeSubTab === 'trips' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                onClick={() => setActiveSubTab("trips")}
              >
                <ClipboardList size={14} className="me-1.5 d-inline" /> Saved Trips ({savedPlans.length})
              </button>
              <button 
                className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeSubTab === 'favorites' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                style={{ borderBottomWidth: '3px !important', color: activeSubTab === 'favorites' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                onClick={() => setActiveSubTab("favorites")}
              >
                <Heart size={14} className="me-1.5 d-inline" /> Favourites ({wishlist.length})
              </button>
              <button 
                className={`btn border-0 rounded-0 px-4 py-3 fw-bold small ${activeSubTab === 'photos' ? 'bg-secondary text-primary border-bottom border-primary' : 'text-muted'}`}
                style={{ borderBottomWidth: '3px !important', color: activeSubTab === 'photos' ? 'var(--color-primary)' : 'var(--text-muted)' }}
                onClick={() => setActiveSubTab("photos")}
              >
                <ImageIcon size={14} className="me-1.5 d-inline" /> My Photos ({myPhotos.length})
              </button>
            </div>

            {/* Tab Body contents */}
            <div className="card-body p-4">
              {plansLoading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-info" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Saved Trips Tab */}
                  {activeSubTab === 'trips' && (
                    savedPlans.length > 0 ? (
                      <div className="d-flex flex-column gap-3">
                        {savedPlans.map((plan) => (
                          <div 
                            key={plan.id}
                            className="card glass-card p-3 border d-flex flex-sm-row justify-content-between align-items-sm-center gap-3"
                            style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)', transform: 'none', boxShadow: 'var(--shadow-sm)' }}
                          >
                            <div>
                              <h6 className="fw-bold font-heading m-0" style={{ color: 'var(--text-primary)' }}>Trip to {plan.destination}</h6>
                              <div className="d-flex align-items-center gap-2 mt-1 text-muted small" style={{ fontSize: '0.75rem' }}>
                                <Calendar size={10} /> <span>{new Date(plan.created_at).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>{plan.days} Days</span>
                                <span>•</span>
                                <span>INR {plan.budget}</span>
                              </div>
                            </div>
                            
                            <div className="d-flex gap-2">
                              <button 
                                className="btn btn-sm btn-outline-info rounded-pill px-3 d-flex align-items-center gap-1"
                                onClick={() => window.open(plannerAPI.getPDFUrl(plan.id), '_blank')}
                              >
                                <Download size={12} /> PDF
                              </button>
                              <button 
                                className="btn btn-sm btn-outline-danger rounded-pill px-3 d-flex align-items-center gap-1"
                                onClick={() => handleDeletePlan(plan.id)}
                              >
                                <Trash2 size={12} /> Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5">
                        <ClipboardList className="text-muted mb-2" size={32} />
                        <p className="small text-muted mb-0">No saved AI itineraries found. Try our AI Planner to generate one!</p>
                      </div>
                    )
                  )}

                  {/* Favourites Tab */}
                  {activeSubTab === 'favorites' && (
                    wishlist.length > 0 ? (
                      <div className="row g-3">
                        {wishlist.map((item) => (
                          <div key={item.id} className="col-md-6">
                            <div 
                              className="card glass-card border h-100 overflow-hidden" 
                              style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)', transform: 'none', boxShadow: 'var(--shadow-sm)' }}
                            >
                              <img 
                                src={item.destination_details?.image || item.destination_details?.image_url} 
                                alt={item.destination_details?.name}
                                className="w-100 object-fit-cover"
                                style={{ height: '120px' }}
                              />
                              <div className="p-3">
                                <h6 className="fw-bold font-heading mb-2 text-truncate" style={{ color: 'var(--text-primary)' }}>{item.destination_details?.name}</h6>
                                <div className="d-flex gap-1">
                                  <button 
                                    className="btn btn-sm btn-outline-info rounded-pill px-3.5 py-0.5 small"
                                    onClick={() => navigate(`/destinations/${item.destination}`)}
                                  >
                                    View
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-outline-danger rounded-pill px-3.5 py-0.5 small"
                                    onClick={() => handleRemoveWishlist(item.destination)}
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5">
                        <Heart className="text-muted mb-2" size={32} />
                        <p className="small text-muted mb-0">No saved heritage destinations. Browse places and click save!</p>
                      </div>
                    )
                  )}

                  {/* Scrapbook Photos Tab */}
                  {activeSubTab === 'photos' && (
                    myPhotos.length > 0 ? (
                      <div className="row g-3">
                        {myPhotos.map((photo) => (
                          <div key={photo.id} className="col-md-6">
                            <PhotoCard photo={photo} onDelete={handleDeletePhoto} />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5">
                        <ImageIcon className="text-muted mb-2" size={32} />
                        <p className="small text-muted mb-0">You haven't uploaded any memory photos yet. Head to Memory Lane to post one!</p>
                      </div>
                    )
                  )}
                </>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
