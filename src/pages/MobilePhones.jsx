import React from 'react';
import ProductCard from '../components/ProductCard';
import { getProductsByCategory } from '../data/products';
import './MobilePhones.css';

const MobilePhones = () => {
  // Get all pre-owned products (mobile phones)
  const mobilePhones = getProductsByCategory('Pre-Owned').map(product => ({
    ...product,
    image: product.images[0] // Use first image as main image for ProductCard
  }));

  return (
    <div className="mobile-phones-page">
      <div className="container">
        <div className="page-header">
          <h1>Mobile Phones</h1>
          <p>Discover our collection of pre-owned mobile phones at affordable prices</p>
        </div>

        <div className="products-grid">
          {mobilePhones.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {mobilePhones.length === 0 && (
          <div className="no-products">
            <h3>No mobile phones available</h3>
            <p>Check back soon for new arrivals!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobilePhones;
