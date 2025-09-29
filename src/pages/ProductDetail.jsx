import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart, ArrowLeft, Share2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  // Get product data from database based on ID
  const product = getProductById(id);
  
  // If product not found, show error message
  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="product-not-found">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft />
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2
    }).format(price);
  };

  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    // Add product to cart with selected quantity
    const productWithStock = {
      ...product,
      image: product.images[0], // Use first image as main image
      inStock: product.inStock
    };
    
    addToCart(productWithStock, quantity);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Add to wishlist functionality
  };

  return (
    <div className="product-detail">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/products" className="breadcrumb-link">Products</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </div>

        <div className="product-detail-content">
          <div className="product-images">
            <div className="main-image">
              <img src={product.images[selectedImage]} alt={product.name} />
              {discountPercentage > 0 && (
                <span className="discount-badge">-{discountPercentage}%</span>
              )}
            </div>
            <div className="add-to-cart-section">
              <button 
                className="btn btn-primary add-to-cart-main"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart />
                Add to Cart
              </button>
            </div>
          </div>

          <div className="product-info">
            <div className="product-header">
              <div className="product-category">{product.category}</div>
              <h1 className="product-title">{product.name}</h1>
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={i < Math.floor(product.rating) ? 'filled' : ''} 
                    />
                  ))}
                </div>
                <span className="rating-text">({product.reviews} reviews)</span>
              </div>
              {product.condition && (
                <div className="product-condition">
                  <span className="condition-label">Condition:</span>
                  <span className="condition-value">{product.condition}</span>
                </div>
              )}
              {product.warranty && (
                <div className="product-warranty">
                  <span className="warranty-label">Warranty:</span>
                  <span className="warranty-value">{product.warranty}</span>
                </div>
              )}
            </div>

            <div className="product-pricing">
              <div className="price-row">
                <span className="current-price">{formatPrice(product.price)}</span>
                <span className="original-price">{formatPrice(product.originalPrice)}</span>
              </div>
              <div className="installment-info">
                or 3 X {formatPrice(product.price / 3)} with Koko
              </div>
            </div>

            <div className="product-description">
              <p>{product.description}</p>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <span className="stock-info">
                  {product.stockCount} in stock
                </span>
              </div>

              <div className="action-buttons">
                <button 
                  className={`btn btn-outline wishlist ${isWishlisted ? 'active' : ''}`}
                  onClick={handleWishlist}
                >
                  <Heart />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                <button className="btn btn-outline share">
                  <Share2 />
                  Share
                </button>
              </div>
            </div>

            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="product-tabs">
          <div className="tab-content">
            <h3>Specifications</h3>
            <div className="specifications">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="spec-row">
                  <span className="spec-label">{key}</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
