
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import RegistrationForm from "./components/RegistrationForm";
import SuccessModal from "./components/SuccessModal";
import LoginForm from "./components/LoginForm";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from "react-router-dom";
import LayoutOne from './layouts/layoutOne';
import ProtectedRoute from "./components/ProtectedRoute";
import { clearAuth, getAuthUser } from './utils/auth';

function InnerApp() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [bgUrl, setBgUrl] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const keywords = [
      "nature",
      "city",
      "mountains",
      "abstract",
      "sunrise",
      "forest",
      "beach",
      "technology",
      "architecture",
    ];
    const pick = keywords[Math.floor(Math.random() * keywords.length)];
    const url = `https://source.unsplash.com/1600x900/?${encodeURIComponent(pick)}`;
    setBgUrl(url);
  }, []);

  const [user, setUser] = useState(null);

  useEffect(()=>{
    // try to restore user from storage on mount
    const stored = getAuthUser();
    if (stored) setUser(stored);
  },[]);

  return (
    <div className="page" style={bgUrl ? { backgroundImage: `url(${bgUrl})` } : {}}>
      <Routes>
        <Route element={<LayoutOne />}>
          <Route index element={<Navigate to="/register" replace />} />

          <Route path="register" element={<RegistrationForm onSuccess={() => setShowSuccess(true)} />} />

          <Route path="login" element={<LoginForm onLogin={(u) => { setUser(u); navigate('/home'); }} />} />

          <Route path="home" element={
            <ProtectedRoute>
              <Home user={user} onLogout={() => { clearAuth(); setUser(null); navigate('/login'); }} />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>

      <SuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} onProceedToLogin={() => { setShowSuccess(false); navigate('/login'); }} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <InnerApp />
    </BrowserRouter>
  );
}
