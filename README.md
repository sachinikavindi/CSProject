# MOFO Technologies Demo Website

This is a demo website that replicates the design and functionality of mofo.lk, a Sri Lankan mobile phone accessories and parts retailer.

## Features

- **Responsive Design**: Mobile-first approach with responsive layouts
- **Modern UI**: Clean, professional design with MOFO branding
- **Product Showcase**: Featured products with categories and pricing
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Navigation**: Comprehensive navigation with dropdown menus
- **Shopping Cart**: Cart functionality with item count display

## Design Changes Made

### Color Scheme
- Primary color changed to MOFO orange (#ff6b35)
- Secondary colors updated to match brand identity
- Consistent color usage across all components

### Branding
- Updated logo to "MOFO TECHNOLOGIES"
- Changed contact email to info@mofo.lk
- Updated page title and package name

### Product Data
- Added realistic product data with proper pricing
- Included popular brands: Pixel, iPhone, Samsung, Anker, Bavin, Porodo
- Added product categories: Pre-Owned phones, Batteries, Displays, Accessories

### Images
- Created local image structure in `/public/images/products/`
- Placeholder images ready for actual product photos
- Optimized for web performance

## Project Structure

```
techplanet/
├── public/
│   └── images/
│       └── products/
│           ├── pixel-7a.jpg
│           ├── iphone-battery.jpg
│           ├── bavin-earphone.jpg
│           ├── samsung-display.jpg
│           ├── anker-powerbank.jpg
│           ├── mobile-phones.jpg
│           ├── phone-accessories.jpg
│           └── phone-parts.jpg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── CategoryCard.jsx
│   │   ├── CategoryCard.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Products.jsx
│   │   ├── Products.css
│   │   ├── ProductDetail.jsx
│   │   ├── ProductDetail.css
│   │   ├── Cart.jsx
│   │   └── Cart.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the provided local URL

## Customization

To add real product images from mofo.lk:

1. Download actual product images from the original website
2. Replace the placeholder files in `/public/images/products/`
3. Ensure images are optimized for web (recommended: 300x300px for product images)

## Technologies Used

- React 19.1.1
- React Router DOM 7.9.3
- Vite 7.1.7
- Lucide React (icons)
- CSS3 with modern features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This is a demo website for demonstration purposes
- All product data is sample data
- Images are placeholders and should be replaced with actual product photos
- The design closely matches the original mofo.lk website structure and branding