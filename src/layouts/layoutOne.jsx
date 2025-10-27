import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

export default function LayoutOne() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ width: '100%' }}>
      <header className="siteHeader">
  {/* Removed brand section */}

        <nav className={`siteNav ${open ? 'open' : ''}`}>
          <Link to="/" className="navLink" onClick={() => setOpen(false)}>Register</Link>
          <Link to="/login" className="navLink" onClick={() => setOpen(false)}>Login</Link>
        </nav>

        <button className="hamburger" onClick={() => setOpen((s) => !s)} aria-label="menu">
          <span />
          <span />
          <span />
        </button>
      </header>

      <main className="centerMain">
        <Outlet />
      </main>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
}
