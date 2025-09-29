import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [registerData, setRegisterData] = useState({
    email: ''
  });

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Handle register logic here
    console.log('Register data:', registerData);

    // Check if email contains "gmail"
    if (registerData.email.toLowerCase().includes('gmail')) {
      // Navigate to dashboard/account page
      navigate('/dashboard');
    } else {
      // For now, just log other email types
      console.log('Non-Gmail email registered:', registerData.email);
      // You can add additional logic here for other email providers
    }
  };

  const handleLoginClick = () => {
    // Handle login logic here
    console.log('Login clicked');
  };

  return (
    <div className="login-page">
      {/* Hero Section with Background */}
      <section className="login-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>My account</h1>
            <p>Home / <strong>My account</strong></p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="login-main">
        <div className="container">
          <div className="login-container">
            {/* Register Section */}
            <div className="register-section">
              <h2>REGISTER</h2>
              <form onSubmit={handleRegisterSubmit} className="register-form">
                <div className="form-group">
                  <label htmlFor="email">Email address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <p className="register-info">
                  A link to set a new password will be sent to your email address.
                </p>
                <p className="privacy-info">
                  Your personal data will be used to support your experience throughout this website, 
                  to manage access to your account, and for other purposes described in our{' '}
                  <Link to="/privacy-policy" className="privacy-link">privacy policy</Link>.
                </p>
                <button type="submit" className="btn-register">REGISTER</button>
              </form>
            </div>

            {/* Login Section */}
            <div className="login-section">
              <h2>LOGIN</h2>
              <p className="login-description">
                Registering for this site allows you to access your order status and history. 
                Just fill in the fields below, and we'll get a new account set up for you in no time. 
                We will only ask you for information necessary to make the purchase process faster and easier.
              </p>
              <button onClick={handleLoginClick} className="btn-login">
                LOGIN
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
