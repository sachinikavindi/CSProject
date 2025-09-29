import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../data/products';
import './Products.css';

const Products = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [filterCategory, setFilterCategory] = useState('all');

  // Get products from database
  const allProducts = getAllProducts();
  const products = allProducts.map(product => ({
    ...product,
    image: product.images[0] // Use first image as main image for ProductCard
  }));
  
  // Original sample data (commented out)
  /*
  const products = [
    {
      id: 1,
      name: 'Google Pixel 7A Pre Owned',
      price: 64606.74,
      originalPrice: 70000,
      image: '/images/products/pixel-7a.jpg',
      category: 'Pre-Owned',
      brand: 'Pixel',
      rating: 4.5,
      reviews: 23
    },
    {
      id: 2,
      name: 'Google Pixel 6 Pre Owned',
      price: 60561.80,
      originalPrice: 65000,
      image: '/images/products/pixel-7a.jpg',
      category: 'Pre-Owned',
      brand: 'Pixel',
      rating: 4.3,
      reviews: 18
    },
    {
      id: 3,
      name: 'Google Pixel 6a Pre Owned',
      price: 55056.18,
      originalPrice: 60000,
      image: '/images/products/pixel-7a.jpg',
      category: 'Pre-Owned',
      brand: 'Pixel',
      rating: 4.4,
      reviews: 15
    },
    {
      id: 4,
      name: 'Google Pixel 5 Pre Owned',
      price: 52247.19,
      originalPrice: 57000,
      image: '/images/products/pixel-7a.jpg',
      category: 'Pre-Owned',
      brand: 'Pixel',
      rating: 4.2,
      reviews: 12
    },
    {
      id: 5,
      name: 'iPhone 11 Pro Max Battery',
      price: 12247.19,
      originalPrice: 15000,
      image: '/images/products/iphone-battery.jpg',
      category: 'Battery',
      brand: 'iPhone',
      rating: 4.7,
      reviews: 45
    },
    {
      id: 6,
      name: 'Apple iPhone 6S Plus Battery',
      price: 3089.88,
      originalPrice: 4000,
      image: '/images/products/iphone-battery.jpg',
      category: 'Battery',
      brand: 'iPhone',
      rating: 4.6,
      reviews: 38
    },
    {
      id: 7,
      name: 'Samsung Note 10 Battery',
      price: 2471.91,
      originalPrice: 3000,
      image: '/images/products/samsung-display.jpg',
      category: 'Battery',
      brand: 'Samsung',
      rating: 4.4,
      reviews: 29
    },
    {
      id: 8,
      name: 'Apple iPhone 8 Battery',
      price: 3595.51,
      originalPrice: 4500,
      image: '/images/products/iphone-battery.jpg',
      category: 'Battery',
      brand: 'iPhone',
      rating: 4.5,
      reviews: 33
    },
    {
      id: 9,
      name: 'Bavin 39 Music High Quality Earphone',
      price: 5955.06,
      originalPrice: 7000,
      image: '/images/products/bavin-earphone.jpg',
      category: 'Earbuds',
      brand: 'Bavin',
      rating: 4.2,
      reviews: 12
    },
    {
      id: 10,
      name: 'Green Lion Patras Wireless Earbuds',
      price: 4325.84,
      originalPrice: 5000,
      image: '/images/products/bavin-earphone.jpg',
      category: 'Earbuds',
      brand: 'Green Lion',
      rating: 4.1,
      reviews: 8
    },
    {
      id: 11,
      name: 'Bavin 25 Bluetooth Earphone',
      price: 4382.02,
      originalPrice: 5200,
      image: '/images/products/bavin-earphone.jpg',
      category: 'Earbuds',
      brand: 'Bavin',
      rating: 4.0,
      reviews: 6
    },
    {
      id: 12,
      name: 'Anker Soundcore R50i Wireless Earbuds',
      price: 6011.24,
      originalPrice: 7500,
      image: '/images/products/anker-powerbank.jpg',
      category: 'Earbuds',
      brand: 'Anker',
      rating: 4.6,
      reviews: 19
    }
  ];
  */

  const categories = ['all', 'Pre-Owned', 'Battery', 'Earbuds', 'Display', 'Accessories'];

  const filteredProducts = products.filter(product => 
    filterCategory === 'all' || product.category === filterCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>All Products</h1>
          <p>Discover our wide range of mobile phones, accessories, and parts</p>
        </div>

        <div className="products-content">
          <div className="filters-sidebar">
            <div className="filter-section">
              <h3>Categories</h3>
              <div className="filter-options">
                {categories.map(category => (
                  <label key={category} className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={filterCategory === category}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    />
                    <span className="filter-label">
                      {category === 'all' ? 'All Products' : category}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h3>Price Range</h3>
              <div className="price-range">
                <input type="range" min="0" max="100000" className="price-slider" />
                <div className="price-labels">
                  <span>රු0</span>
                  <span>රු100,000</span>
                </div>
              </div>
            </div>

            <div className="filter-section">
              <h3>Brand</h3>
              <div className="filter-options">
                {['All', 'Pixel', 'iPhone', 'Samsung', 'Bavin', 'Anker', 'Green Lion'].map(brand => (
                  <label key={brand} className="filter-option">
                    <input type="checkbox" />
                    <span className="filter-label">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="products-main">
            <div className="products-header">
              <div className="results-count">
                Showing {sortedProducts.length} products
              </div>
              <div className="sort-options">
                <label>Sort by:</label>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
            </div>

            <div className="products-grid">
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters to see more results.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
