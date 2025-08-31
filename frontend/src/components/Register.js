import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css'; 

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }
    
    try {
      setError('');
      setLoading(true);
      const result = await register(name, email, password);
      
      if (result && result.success) {
        navigate('/');
      }
    } catch (err) {
      setError('Failed to create an account. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="register-container">
      {/* Background Animation */}
      <div className="register-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
      
      <div className="register-card">
        {/* Left side with illustration */}
        <div className="register-illustration">
          <img 
            src="https://www.glasscubes.com/assets/Uploads/task-management-ultimate-guide-glasscubes.jpg" 
            alt="Join our community" 
            className="illustration-img"
          />
          <div className="illustration-overlay">
            <h3>Start Your Productivity Journey</h3>
            <p>Join thousands of users who manage their tasks efficiently with our app</p>
          </div>
        </div>
        
        {/* Right side with form */}
        <div className="register-form-section">
          <div className="register-header">
            <img 
              src="https://media.istockphoto.com/id/1492645918/photo/survey-form-concept-businessman-using-laptops-do-online-checklist-surveys-questionnaire-with.jpg?s=612x612&w=0&k=20&c=lqbzWDBLxqRe99kOz2GwfWDRzkVduf2BvUzn1NBGh7Q=" 
              alt="Logo" 
              className="logo-img"
            />
            <h2>Create Account</h2>
            <p>Join us to organize your tasks and boost productivity</p>
          </div>
          
          {error && (
            <div className="error-message animate-shake">
             
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-container">
                
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Enter your full name"
                  className="input-field"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-container">
                
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="input-field"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-container">
                
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Create a password"
                  className="input-field"
                />
              </div>
              <div className="password-strength">
                <div className={`strength-bar ${password.length > 0 ? 'active' : ''} ${password.length >= 8 ? 'strong' : 'weak'}`}></div>
                <span className="strength-text">
                  {password.length >= 8 ? 'Strong password' : password.length > 0 ? 'Weak password' : ''}
                </span>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-container">
                
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Confirm your password"
                  className="input-field"
                />
              </div>
              {confirmPassword && password !== confirmPassword && (
                <div className="password-mismatch">Passwords don't match</div>
              )}
              {confirmPassword && password === confirmPassword && (
                <div className="password-match">Passwords match!</div>
              )}
            </div>
            
            <button 
              disabled={loading} 
              type="submit" 
              className={`register-btn ${loading ? 'loading' : ''}`}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  Creating Account...
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>
          
          <div className="register-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;