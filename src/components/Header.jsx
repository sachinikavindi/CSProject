import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Menu, X, User, ArrowRightLeft, ChevronDown, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoginModal from './LoginModal';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const { getCartCount, getCartTotals } = useCart();
  
  const cartCount = getCartCount();
  const { total } = getCartTotals();

  const categories = [
    {
      name: 'Mobile Phones',
      hasSubmenu: true,
      link: '/products/mobile-phones'
    },
    {
      name: 'Laptops',
      hasSubmenu: false,
      link: '/products/laptops'
    },
    {
      name: 'Phone Accessories',
      hasSubmenu: true,
      link: '/products/phone-accessories'
    },
    {
      name: 'Phone Parts',
      hasSubmenu: true,
      link: '/products/phone-parts'
    },
    {
      name: 'Back Covers',
      hasSubmenu: true,
      link: '/products/back-covers'
    },
    {
      name: 'Tempered Glass',
      hasSubmenu: true,
      link: '/products/tempered-glass'
    },
    {
      name: 'PC Accessories',
      hasSubmenu: true,
      link: '/products/pc-accessories'
    },
    {
      name: 'Smartwatches',
      hasSubmenu: true,
      link: '/products/smartwatches'
    }
  ];

  return (
    <header className="header">
      

      <div className="header-main">
        <div className="container">
          <div className="header-main-content">
            <div className="logo">
              <Link to="/">
                <img src="/logo.svg" alt="MOFO Technologies" className="logo-image" />
              </Link>
            </div>

            <div className="search-bar">
              <div className="search-input-container">
                <Search className="search-icon" />
                <input 
                  type="text" 
                  placeholder="Search for products..." 
                  className="search-input"
                />
              </div>
            </div>

            <div className="header-actions">
              {/* User/Login Icon - First icon, opens login modal */}
              <button
                className="action-btn user-btn"
                title="Login / Register"
                onClick={() => setIsLoginModalOpen(true)}
              >
                <User />
              </button>

              {/* Search Icon */}
              <button className="action-btn search-btn" title="Search">
                <Search />
              </button>

              {/* Shuffle/Compare Icon */}
              <Link to="/compare" className="action-btn compare-btn" title="Compare Products">
                <ArrowRightLeft />
                <span className="count">0</span>
              </Link>

              {/* Wishlist Icon */}
              <Link to="/wishlist" className="action-btn wishlist-btn" title="Wishlist">
                <Heart />
                <span className="count">0</span>
              </Link>

              {/* Shopping Cart Icon */}
              <Link to="/cart" className="action-btn cart-btn" title="Shopping Cart">
                <ShoppingCart />
                <span className="count">{cartCount}</span>
               
              </Link>
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <nav className={`navigation ${isMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <ul className="nav-menu">
            <li><Link to="/">Home</Link></li>
            <li className="dropdown">
              <button 
                className="categories-btn"
                onMouseEnter={() => setIsCategoriesOpen(true)}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                Categories
                <ChevronDown className="chevron-down" />
              </button>
              {isCategoriesOpen && (
                <div 
                  className="categories-dropdown"
                  onMouseEnter={() => setIsCategoriesOpen(true)}
                  onMouseLeave={() => setIsCategoriesOpen(false)}
                >
                  {categories.map((category, index) => (
                    <Link 
                      key={index} 
                      to={category.link} 
                      className="category-item"
                    >
                      {category.name}
                      {category.hasSubmenu && <ChevronRight className="chevron-right" />}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </header>
  );
};

export default Header;
