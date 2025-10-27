import React from "react";

export default function Home({ user, onLogout }) {
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <h2>Welcome, {user?.name || user?.username}</h2>
      <p>You are logged in with {user?.email}</p>
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
