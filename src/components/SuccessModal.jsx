import React from "react";

export default function SuccessModal({ open, onClose, onProceedToLogin }) {
  if (!open) return null;
  return (
    <div className="modalOverlay">
      <div className="modal">
        <h3>Registration successful</h3>
        <p>Your account has been created successfully.</p>
        <div className="modalActions">
          <button className="btn" onClick={onClose}>
            Close
          </button>
          <button className="btn primary" onClick={onProceedToLogin}>
            Go to login
          </button>
        </div>
      </div>
    </div>
  );
}
