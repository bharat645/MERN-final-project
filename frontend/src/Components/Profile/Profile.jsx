
import React, { useEffect, useState } from "react";
import { getProfile } from "../../services/api";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userData = await getProfile();
        setUser(userData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/";
  };

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (error) {
    return <p className="profile-error">{error}</p>;
  }

  if (!user) {
    return <p>User not found.</p>;
  }

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <p><span>Name:</span> {user.name}</p>
      <p><span>Email:</span> {user.email}</p>
      <p><span>Role:</span> {user.role}</p>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
