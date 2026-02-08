import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser, login, getCurrentUser } from '../api';
import { useAuth } from './AuthContext';

const Auth = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Invalid email format');
      return;
    }
    if (password.length === 0) {
      setError('Password cannot be empty');
      return;
    }
    if (activeTab === 'signup' && fullName.trim().length === 0) {
      setError('Full name is required for sign up');
      return;
    }
    setError('');
    
    try {
      let token;
      if (activeTab === 'signup') {
        await createUser({
          email,
          password,
          username: fullName,
          avatar_url: null,
        });
        token = await login({ email, password });
      } else {
        token = await login({ email, password });
      }
      localStorage.setItem('token', token);
      const userData = await getCurrentUser();
      setUser(userData);
      navigate('/');
    } catch (err) {
      setError('Authentication failed: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🍷 SpiritShop</div>
        <p className="auth-welcome">Welcome to the premium alcohol marketplace</p>
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${activeTab === 'signin' ? 'active' : ''}`}
            onClick={() => setActiveTab('signin')}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {activeTab === 'signup' && (
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder={activeTab === 'signup' ? 'Create a password' : 'Password'}
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-button">
            {activeTab === 'signin' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
