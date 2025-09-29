import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  MapPin, 
  User, 
  Heart, 
  LogOut,
  AlertCircle,
  CheckCircle,
  ArrowDown,
  Home
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      {/* My Account Banner */}
      <section className="account-banner">
        <div className="banner-content">
          <h1>My account</h1>
          <p>Home / <strong>My account</strong></p>
        </div>
      </section>

      {/* Main Content */}
      <div className="dashboard-main">
        <div className="dashboard-container">
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <h2 className="sidebar-title">MY ACCOUNT</h2>
            <nav className="sidebar-nav">
              <Link to="/dashboard" className="nav-item active">
                <Home size={20} />
                Dashboard
              </Link>
              <Link to="/orders" className="nav-item">
                <FileText size={20} />
                Orders
              </Link>
              <Link to="/downloads" className="nav-item">
                <Download size={20} />
                Downloads
              </Link>
              <Link to="/addresses" className="nav-item">
                <MapPin size={20} />
                Addresses
              </Link>
              <Link to="/account-details" className="nav-item">
                <User size={20} />
                Account details
              </Link>
              <Link to="/wishlist" className="nav-item">
                <Heart size={20} />
                Wishlist
              </Link>
              <Link to="/logout" className="nav-item">
                <LogOut size={20} />
                Logout
              </Link>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="dashboard-content">
            {/* Alert Banner */}
            <div className="alert-banner">
              <AlertCircle size={20} />
              <span>Your account with MOFO TECHNOLOGIES is using a temporary password. We emailed you a link to change your password.</span>
            </div>

            {/* Welcome Message */}
            <div className="welcome-section">
              <h1>Hello sk (not sk? <Link to="/logout">Log out</Link>)</h1>
              <p>From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.</p>
            </div>

            {/* Dashboard Cards */}
            <div className="dashboard-cards">
              <Link to="/orders" className="dashboard-card">
                <div className="card-icon">
                  <FileText size={24} />
                </div>
                <span>Orders</span>
              </Link>
              
              <Link to="/downloads" className="dashboard-card">
                <div className="card-icon">
                  <ArrowDown size={24} />
                </div>
                <span>Downloads</span>
              </Link>
              
              <Link to="/addresses" className="dashboard-card">
                <div className="card-icon">
                  <MapPin size={24} />
                </div>
                <span>Addresses</span>
              </Link>
              
              <Link to="/account-details" className="dashboard-card">
                <div className="card-icon">
                  <User size={24} />
                </div>
                <span>Account details</span>
              </Link>
              
              <Link to="/wishlist" className="dashboard-card">
                <div className="card-icon">
                  <Heart size={24} />
                </div>
                <span>Wishlist</span>
              </Link>
              
              <Link to="/logout" className="dashboard-card">
                <div className="card-icon">
                  <LogOut size={24} />
                </div>
                <span>Logout</span>
              </Link>
            </div>
          </main>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;