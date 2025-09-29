import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        {/* Main Title Section */}
        <div className="about-header">
          <h1 className="main-title">Buy Phones & Other Mobile Phone Accessories</h1>
          <p className="main-description">
            Here at MOFO you get the chance to shop used or brand new phones and mobile phone accessories for affordable prices you'll love!
          </p>
        </div>

        {/* Cell Phone Repair Section */}
        <div className="repair-section">
          <h2 className="section-title">Cell Phone Repair</h2>
          <p className="section-description">
            In addition to buying phone and accessories, we also provide the most trusted cell phone repair services at our store located in Kotte. Our repair services can troubleshoot issues with any mobile brand.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="about-content">
          {/* Left Column - Image */}
          <div className="about-image-section">
            <img src="/assets/about.jpg" alt="Electronic repair work" className="about-image" />
          </div>

          {/* Right Column - Why Buy From Us */}
          <div className="about-text-section">
            <h2 className="why-title">Why buy from us?</h2>
            <p className="why-subtitle">We've got 3 reasons to help change your mind!</p>
            
            <ul className="benefits-list">
              <li className="benefit-item">
                <span className="benefit-text">Easy and variety of payment options offered from reputable partners</span>
                <ul className="sub-benefits">
                  <li>Cash on delivery</li>
                  <li>Digital banking</li>
                  <li>Direct bank transfers</li>
                </ul>
              </li>
              <li className="benefit-item">
                <span className="benefit-text">Secure delivery</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-text">you can shop anywhere, anytime!</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-text">Dedicated customer support</span>
              </li>
              <li className="benefit-item">
                <span className="benefit-text">you can always contact us for any assistance before or after shopping from us.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
