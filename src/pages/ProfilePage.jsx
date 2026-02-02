import React from "react";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user, logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="profile-page" style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>My Profile</h1>
      {user ? (
        <div className="profile-details" style={{ marginTop: "1rem" }}>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>UID:</strong> {user.uid}
          </p>
          
          <button
            onClick={handleLogout}
            style={{
              marginTop: "2rem",
              padding: "0.5rem 1rem",
              backgroundColor: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  );
};

export default ProfilePage;
