import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Home } from 'lucide-react';
import '../ProfilePage.css';

const ProfilePage =()=>
{
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = 1;

  useEffect(() => {
    fetch(`http://localhost:8080/api/profile/${userId}`)
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching profile:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading Profile...</div>;
  if (!profile) return <div className="error">Profile not found.</div>;

  return (
  <div className="profile-page">
    <div className="profile-wrapper">
      <div className="profile-header-section">
        <h1>My Profile</h1>
        
      </div>

      <div className="profile-grid">
        {/* Card 1: Basic Info */}
        <div className="profile-card">
          <div className="card-header">
            <User size={20} /> <h3>Basic Information</h3>
          </div>
          <div className="info-row">
            <label>Full Name</label>
            <span>{profile.name}</span>
          </div>
          <div className="info-row">
            <label>Email Address</label>
            <span>{profile.email}</span>
          </div>
          <div className="info-row">
            <label>Phone Number</label>
            <span>{profile.phoneNumber}</span>
          </div>
        </div>

        {/* Card 2: Address */}
        <div className="profile-card">
          <div className="card-header">
            <MapPin size={20} /> <h3>Address Details</h3>
          </div>
          <div className="info-row">
            <label>City</label>
            <span>{profile.city}</span>
          </div>
          <div className="info-row">
            <label>County</label>
            <span>{profile.county}</span>
          </div>
          <div className="info-row">
            <label>Eircode</label>
            <span className="eircode-badge">{profile.eircode}</span>
          </div>
          <div className="info-row">
            <label>Address</label>
            <span>{profile.addressLine1 || "No address provided"}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
)
};
export default ProfilePage;