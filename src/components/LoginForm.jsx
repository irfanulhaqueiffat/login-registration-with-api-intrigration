import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";
import { makeMockToken, setToken, setAuthUser } from "../utils/auth";

export default function LoginForm({ onLogin }) {
  const location = useLocation();
  const prefill = location?.state?.username || "";
  const showWelcome = location?.state?.showWelcome;
  const [credentials, setCredentials] = useState({ identifier: prefill, password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const from = location?.state?.from?.pathname || '/home';

  // show welcome toast if coming from registration
  React.useEffect(() => {
    if (showWelcome) {
      toast.info("Registration successful — please log in with your new account");
    }
  }, [showWelcome]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { identifier, password } = credentials;
    if (!identifier || !password) {
      toast.error("Please enter your username/email and password");
      return;
    }
    setLoading(true);
    try {
      const raw = localStorage.getItem("registeredUser");
      if (!raw) {
        toast.error("No registered user found. Please register first.");
        setLoading(false);
        return;
      }
      const user = JSON.parse(raw);
      const match = (identifier === user.username || identifier === user.email) && password === user.password;
      if (match) {
        toast.success("Logged in successfully");
        // persist token and auth user
        try {
          const token = makeMockToken(user);
          setToken(token);
          setAuthUser(user);
        } catch (e) { /* ignore */ }
        onLogin && onLogin(user);
  // navigate to the original requested page or home
  try { navigate(from, { replace: true }); } catch (e) { /* ignore in non-router contexts */ }
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>Welcome back</h2>
      <div className="field">
        <label htmlFor="identifier">Username or email</label>
        <input id="identifier" name="identifier" value={credentials.identifier} onChange={handleChange} className="input" placeholder="username or email" />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={credentials.password} onChange={handleChange} className="input" placeholder="••••••••" />
      </div>
      <div className="actions">
        <button type="submit" className="btn primary" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </div>
    </form>
  );
}
