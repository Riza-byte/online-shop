import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login(email, password)) {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="login-wrapper">
      {/* JONLI VIDEO FON - Manzil to'g'rilandi */}
      <video autoPlay loop muted playsInline className="background-video">
        <source src="/videos/videoplayback.mp4" type="video/mp4" />
        Sizning brauzeringiz videoni qo'llab-quvvatlamaydi.
      </video>

      {/* Overlay - videoni biroz qoraytirish va shisha effektini kuchaytirish uchun */}
      <div className="video-overlay"></div>

      <div className="glass-card">
        <div className="login-header">
          <h2>Kirish</h2>
          <div className="sub-line">tizimga kirishdan oldin royhatdan oting</div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-box">
            <input 
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="input-box">
            <input 
              type="password" 
              placeholder="Parol" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="submit-btn">Yuborish</button>
        </form>

        {error && <div className="error-popup">E-mail yoki parol xato. Qaytadan urining!</div>}
      </div>
    </div>
  );
};

export default Login;