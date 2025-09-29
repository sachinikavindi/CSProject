import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { getAllProducts } from '../data/products';
import './Home.css';

// Image assets referenced in featured products
import pixel6aImg from '../assets/pixel6a.png';
import pixel7aImg from '../assets/pixel7a.png';
import iphone11ProMaxImg from '../assets/11promax.jpg';
import iphone12ProImg from '../assets/12pro.jpg';
import displayImg from '../assets/display.jpg';
import powerBankImg from '../assets/powerbank.jpg';
import backCoversImg from '../assets/backcovers.jpg';
import wirelessChargerImg from '../assets/wirelesscharges.jpg';
// Hero carousel images (use bundled src assets for reliability)
import home1Img from '../assets/home1.jpg';
import home2Img from '../assets/home2.jpg';
import home3Img from '../assets/home3.jpg';

// Accessory images for the Accessories section
import airpodsImg from '../assets/airpods.jpg';
import headsetImg from '../assets/headset.jpg';
import holderImg from '../assets/holder.jpg';
import phoneChainImg from '../assets/phone chain.jpg';
import caseImage from '../assets/caseimage.jpg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const location = useLocation();
  const categoryTilesRef = useRef(null);

  // Carousel data
  const carouselSlides = [
    {
      id: 1,
      title: "Shop Mobile Phones",
      subtitle: "Get the best deals on mobile phones without going broke —shop smart, save big with us!",
      buttonText: "TO SHOP",
      image: home1Img
    },
    {
      id: 2,
      title: "Shop Mobile Accessories",
      subtitle: "Upgrade your phone with premium accessories at unbeatable prices. Explore our range today - Anker, Bavin, Porodo, Green Lion and many more top brands available now.",
      buttonText: "TO SHOP",
      image: home2Img
    },
    {
      id: 3,
      title: "Repair Your Phone",
      subtitle: "We provide professional and affordable phone repair services using authentic and genuine phone parts.",
      buttonText: "TO SHOP",
      image: home3Img
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to anchor sections when a hash is present
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const scrollCategoryTiles = (direction) => {
    if (!categoryTilesRef.current) return;
    const container = categoryTilesRef.current;
    const scrollAmount = container.clientWidth * 0.9;
    container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };
  // Get products from database
  const allProducts = getAllProducts();
  const featuredProducts = allProducts.map(product => ({
    ...product,
    image: product.images[0] // Use first image as main image for ProductCard
  }));

  const features = [
    {
      icon: '🏆',
      title: 'We Provide High Quality Goods',
      description: "We're dedicated to providing quality services that fit your budget perfectly!"
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your orders delivered to your doorstep in no time—fast, reliable, and hassle-free!'
    },
    {
      icon: '⭐',
      title: 'Best Quality',
      description: 'Top-notch products designed to exceed your expectations every time.'
    },
    {
      icon: '💰',
      title: 'Affordable',
      description: 'Quality and performance within your budget.'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${carouselSlides[currentSlide].image})` }}>
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <div className="hero-left">
                <h1>{carouselSlides[currentSlide].title}</h1>
                <p>{carouselSlides[currentSlide].subtitle}</p>
                <Link to="/products" className="btn btn-primary">{carouselSlides[currentSlide].buttonText}</Link>
              </div>
            </div>
            <div className="carousel-indicators">
              {carouselSlides.map((_, index) => (
                <span 
                  key={index} 
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                ></span>
              ))}
            </div>
          </div>
          <div className="carousel-navigation">
            <button className="carousel-arrow left" onClick={prevSlide}>‹</button>
            <button className="carousel-arrow right" onClick={nextSlide}>›</button>
          </div>
        </div>
      </section>

      

      {/* Category Tiles Section (image-based) */}
      <section className="category-tiles-section">
        <div className="container">
          <div className="category-tiles-wrapper">
            <button className="category-slider-arrow left" onClick={() => scrollCategoryTiles('left')}>‹</button>
            <div className="category-tiles" ref={categoryTilesRef}>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={airpodsImg} alt="Earbuds" />
                </div>
                <h4 className="tile-title">EARBUDS</h4>
                <div className="tile-subtitle">18 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={headsetImg} alt="Headphones" />
                </div>
                <h4 className="tile-title">Headphones</h4>
                <div className="tile-subtitle">3 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={wirelessChargerImg} alt="Wall Chargers" />
                </div>
                <h4 className="tile-title">Wall Chargers</h4>
                <div className="tile-subtitle">37 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={powerBankImg} alt="Power Banks" />
                </div>
                <h4 className="tile-title">Power Banks</h4>
                <div className="tile-subtitle">7 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={holderImg} alt="Storage" />
                </div>
                <h4 className="tile-title">Storage</h4>
                <div className="tile-subtitle">9 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image tile-display">
                  <img src={displayImg} alt="Display" />
                </div>
                <h4 className="tile-title">Display</h4>
                <div className="tile-subtitle">65 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={pixel6aImg} alt="Pre-owned Phones" />
                </div>
                <h4 className="tile-title">PRE-OWNED</h4>
                <div className="tile-subtitle">24 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={iphone11ProMaxImg} alt="iPhones" />
                </div>
                <h4 className="tile-title">iPHONES</h4>
                <div className="tile-subtitle">12 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={backCoversImg} alt="Phone Cases" />
                </div>
                <h4 className="tile-title">PHONE CASES</h4>
                <div className="tile-subtitle">16 products</div>
              </div>
              <div className="category-tile">
                <div className="tile-image">
                  <img src={phoneChainImg} alt="Phone Accessories" />
                </div>
                <h4 className="tile-title">ACCESSORIES</h4>
                <div className="tile-subtitle">45 products</div>
              </div>
            </div>
            <button className="category-slider-arrow right" onClick={() => scrollCategoryTiles('right')}>›</button>
          </div>
        </div>
      </section>

      {/* Pre-Owned Phones Section */}
      <section id="preowned" className="preowned-section">
        <div className="container">
          <div className="section-header">
            <h2>Hurry up to buy</h2>
            <h3>PRE-OWNED PHONES</h3>
            <p>Shop our new arrivals now.</p>
            <div className="brand-tags">
              <span>pixel</span>
              <span>iPhones</span>
              <span>samsung</span>
              <span>Sony</span>
            </div>
          </div>
          <div className="products-grid">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Phone Parts Section */}
      <section className="phone-parts-section">
        <div className="container">
          <div className="section-header">
            <h2>PHONE PARTS</h2>
            <p>Shop our new arrivals now.</p>
            <div className="brand-tags">
              <span>BATTERIES</span>
              <span>DISPLAYS</span>
            </div>
          </div>
          <div className="products-grid">
            {featuredProducts.slice(4, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      

      {/* Accessories (renamed from Featured Products) */}
      <section className="featured-products">
        <div className="container">
          <h2>ACCESSORIES</h2>
          <div className="products-grid">
            <ProductCard product={{
              id: 9,
              name: 'Apple AirPods Pro',
              price: 45000,
              originalPrice: 50000,
              image: airpodsImg,
              category: 'Earbuds',
              brand: 'Apple',
              rating: 4.8,
              reviews: 124
            }} />
            <ProductCard product={{
              id: 10,
              name: 'Gaming Headset with Mic',
              price: 25000,
              originalPrice: 30000,
              image: headsetImg,
              category: 'Headphones',
              brand: 'Gaming Pro',
              rating: 4.6,
              reviews: 89
            }} />
            <ProductCard product={{
              id: 11,
              name: 'Phone Car Holder',
              price: 8500,
              originalPrice: 10000,
              image: holderImg,
              category: 'Car Accessories',
              brand: 'AutoGrip',
              rating: 4.4,
              reviews: 67
            }} />
            <ProductCard product={{
              id: 12,
              name: 'Decorative Phone Chain',
              price: 3500,
              originalPrice: 4500,
              image: phoneChainImg,
              category: 'Phone Accessories',
              brand: 'StyleChain',
              rating: 4.2,
              reviews: 43
            }} />
          </div>
        </div>
      </section>

      {/* Most Popular Products */}
      <section className="popular-products">
        <div className="container">
          <h2>Most Popular Products</h2>
          <div className="products-grid">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us Section */}
      <section className="why-shop-section">
        <div className="container">
          <h2>Why shop with us?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="special-offers">
        <div className="container">
          <div className="offers-grid">
            <div className="offer-card">
              <img src={caseImage} alt="Phone Cases" className="offer-image" />
              <h3>Cases for Phone</h3>
              <Link to="/category/back-covers" className="btn btn-outline">TO SHOP</Link>
            </div>
            <div className="offer-card">
              <h3>Smart Watches</h3>
              <Link to="/category/smartwatches" className="btn btn-outline">TO SHOP</Link>
            </div>
            <div className="offer-card special">
              <h3>Buy New Power Banks</h3>
              <Link to="/category/power-banks" className="btn btn-primary">SHOP NOW</Link>
            </div>
            <div className="offer-card">
              <h3>Charger Discount</h3>
              <Link to="/category/chargers" className="btn btn-outline">BUY NOW</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
