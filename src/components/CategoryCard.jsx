import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <div className="category-card">
      <Link to={category.link} className="category-link">
        <div className="category-image">
          <img src={category.image} alt={category.name} />
          <div className="category-overlay">
            <h3>{category.name}</h3>
            <p>{category.description}</p>
            <span className="shop-now">Shop Now →</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;
