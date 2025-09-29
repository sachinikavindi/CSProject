// Product database with all pre-owned products and their details
import pixel6aImg from '../assets/pixel6a.png';
import pixel7aImg from '../assets/pixel7a.png';
import iphone11ProMaxImg from '../assets/11promax.jpg';
import iphone12ProImg from '../assets/12pro.jpg';
import displayImg from '../assets/display.jpg';
import powerBankImg from '../assets/powerbank.jpg';
import backCoversImg from '../assets/backcovers.jpg';
import wirelessChargerImg from '../assets/wirelesscharges.jpg';
import airpodsImg from '../assets/airpods.jpg';
import headsetImg from '../assets/headset.jpg';
import holderImg from '../assets/holder.jpg';
import phoneChainImg from '../assets/phone chain.jpg';
import caseImage from '../assets/caseimage.jpg';

export const products = [
  {
    id: 1,
    name: 'Google Pixel 7A Pre Owned',
    price: 150000,
    originalPrice: 156000,
    images: [pixel6aImg, pixel6aImg, pixel6aImg, pixel6aImg],
    category: 'Pre-Owned',
    brand: 'Pixel',
    rating: 4.5,
    reviews: 23,
    description: 'The Google Pixel 7A is a powerful smartphone that combines cutting-edge technology with an affordable price point. This pre-owned device has been thoroughly tested and comes with a warranty.',
    features: [
      '6.1-inch OLED display with 90Hz refresh rate',
      'Google Tensor G2 chipset for superior performance',
      '64MP main camera with OIS and Night Sight',
      '13MP ultrawide camera with 120° field of view',
      '4,385mAh battery with 18W fast charging',
      'Android 13 with 3 years of security updates',
      '5G connectivity for faster internet speeds',
      'IP67 water and dust resistance',
      'Wireless charging support',
      'Stereo speakers with spatial audio'
    ],
    specifications: {
      'Display': '6.1" OLED, 90Hz, 1080x2400',
      'Processor': 'Google Tensor G2',
      'RAM': '8GB LPDDR5',
      'Storage': '128GB UFS 3.1',
      'Camera': '64MP + 13MP ultrawide',
      'Front Camera': '13MP',
      'Battery': '4,385mAh with 18W fast charging',
      'OS': 'Android 13',
      'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3',
      'Dimensions': '152.4 x 72.9 x 9.0 mm',
      'Weight': '193g',
      'Colors': 'Charcoal, Snow, Sea'
    },
    inStock: true,
    stockCount: 5,
    condition: 'Excellent',
    warranty: '6 months'
  },
  {
    id: 2,
    name: 'Google Pixel 6 Pre Owned',
    price: 141000,
    originalPrice: 149000,
    images: [pixel7aImg, pixel7aImg, pixel7aImg, pixel7aImg],
    category: 'Pre-Owned',
    brand: 'Pixel',
    rating: 4.3,
    reviews: 18,
    description: 'The Google Pixel 6 features Google\'s first custom chip, the Tensor, delivering AI-powered experiences and exceptional camera performance. This pre-owned device is in excellent condition.',
    features: [
      '6.4-inch OLED display with 90Hz refresh rate',
      'Google Tensor chipset with AI capabilities',
      '50MP main camera with OIS and Night Sight',
      '12MP ultrawide camera',
      '4,614mAh battery with 30W fast charging',
      'Android 12 with 3 years of updates',
      '5G connectivity',
      'IP68 water and dust resistance',
      'Wireless charging and reverse wireless charging',
      'Titan M2 security chip'
    ],
    specifications: {
      'Display': '6.4" OLED, 90Hz, 1080x2400',
      'Processor': 'Google Tensor',
      'RAM': '8GB LPDDR5',
      'Storage': '128GB/256GB UFS 3.1',
      'Camera': '50MP + 12MP ultrawide',
      'Front Camera': '8MP',
      'Battery': '4,614mAh with 30W fast charging',
      'OS': 'Android 12',
      'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.2',
      'Dimensions': '158.6 x 74.8 x 8.9 mm',
      'Weight': '207g',
      'Colors': 'Stormy Black, Kinda Coral, Sorta Seafoam'
    },
    inStock: true,
    stockCount: 3,
    condition: 'Very Good',
    warranty: '6 months'
  },
  {
    id: 3,
    name: 'iPhone 11 Pro Max',
    price: 110000,
    originalPrice: 120000,
    images: [iphone11ProMaxImg, iphone11ProMaxImg, iphone11ProMaxImg, iphone11ProMaxImg],
    category: 'Pre-Owned',
    brand: 'iPhone',
    rating: 4.7,
    reviews: 45,
    description: 'The iPhone 11 Pro Max features a stunning Super Retina XDR display, A13 Bionic chip, and a triple-camera system. This pre-owned device has been professionally inspected and tested.',
    features: [
      '6.5-inch Super Retina XDR OLED display',
      'A13 Bionic chip with Neural Engine',
      'Triple 12MP camera system with Night mode',
      '12MP TrueDepth front camera',
      '3,969mAh battery with 18W fast charging',
      'iOS 15 with regular updates',
      'Face ID for secure authentication',
      'IP68 water and dust resistance',
      'Wireless charging support',
      'Dolby Vision and HDR10 support'
    ],
    specifications: {
      'Display': '6.5" Super Retina XDR OLED, 1242x2688',
      'Processor': 'A13 Bionic chip',
      'RAM': '4GB',
      'Storage': '64GB/256GB/512GB',
      'Camera': '12MP + 12MP + 12MP (ultrawide)',
      'Front Camera': '12MP TrueDepth',
      'Battery': '3,969mAh with 18W fast charging',
      'OS': 'iOS 15',
      'Connectivity': '4G LTE, Wi-Fi 6, Bluetooth 5.0',
      'Dimensions': '158.0 x 77.8 x 8.1 mm',
      'Weight': '226g',
      'Colors': 'Space Gray, Silver, Gold, Midnight Green'
    },
    inStock: true,
    stockCount: 7,
    condition: 'Excellent',
    warranty: '6 months'
  },
  {
    id: 4,
    name: 'iPhone 12 Pro',
    price: 129000,
    originalPrice: 135000,
    images: [iphone12ProImg, iphone12ProImg, iphone12ProImg, iphone12ProImg],
    category: 'Pre-Owned',
    brand: 'iPhone',
    rating: 4.8,
    reviews: 52,
    description: 'The iPhone 12 Pro features 5G connectivity, A14 Bionic chip, and a Pro camera system with LiDAR Scanner. This pre-owned device is in pristine condition with minimal wear.',
    features: [
      '6.1-inch Super Retina XDR OLED display',
      'A14 Bionic chip with 16-core Neural Engine',
      'Pro 12MP camera system with LiDAR Scanner',
      '12MP TrueDepth front camera',
      '2,815mAh battery with 20W fast charging',
      'iOS 16 with regular updates',
      'Face ID for secure authentication',
      'IP68 water and dust resistance',
      'MagSafe wireless charging',
      '5G connectivity for faster speeds'
    ],
    specifications: {
      'Display': '6.1" Super Retina XDR OLED, 1170x2532',
      'Processor': 'A14 Bionic chip',
      'RAM': '6GB',
      'Storage': '128GB/256GB/512GB/1TB',
      'Camera': '12MP + 12MP + 12MP + LiDAR',
      'Front Camera': '12MP TrueDepth',
      'Battery': '2,815mAh with 20W fast charging',
      'OS': 'iOS 16',
      'Connectivity': '5G, Wi-Fi 6, Bluetooth 5.0',
      'Dimensions': '146.7 x 71.5 x 7.4 mm',
      'Weight': '189g',
      'Colors': 'Graphite, Silver, Gold, Pacific Blue'
    },
    inStock: true,
    stockCount: 4,
    condition: 'Excellent',
    warranty: '6 months'
  },
  {
    id: 5,
    name: 'Samsung Galaxy S21 Display',
    price: 45000,
    originalPrice: 50000,
    images: [displayImg, displayImg, displayImg, displayImg],
    category: 'Phone Parts',
    brand: 'Samsung',
    rating: 4.6,
    reviews: 38,
    description: 'Original Samsung Galaxy S21 display replacement part. High-quality OLED display with 120Hz refresh rate. Perfect for screen repairs.',
    features: [
      '6.2-inch Dynamic AMOLED 2X display',
      '120Hz adaptive refresh rate',
      'Full HD+ resolution (1080x2400)',
      'HDR10+ support',
      'Gorilla Glass Victus protection',
      'Always-on display feature',
      'Eye comfort shield',
      'Original Samsung quality',
      'Easy installation guide included',
      '6 months warranty'
    ],
    specifications: {
      'Display Size': '6.2" Dynamic AMOLED 2X',
      'Resolution': '1080x2400 pixels',
      'Refresh Rate': '120Hz adaptive',
      'Protection': 'Gorilla Glass Victus',
      'Brightness': '1300 nits peak',
      'Color Gamut': 'DCI-P3 100%',
      'Touch': 'Capacitive multi-touch',
      'Compatibility': 'Samsung Galaxy S21',
      'Warranty': '6 months',
      'Installation': 'Professional recommended'
    },
    inStock: true,
    stockCount: 12,
    condition: 'New',
    warranty: '6 months'
  },
  {
    id: 6,
    name: 'Anker PowerCore 10000 Power Bank',
    price: 8500,
    originalPrice: 10000,
    images: [powerBankImg, powerBankImg, powerBankImg, powerBankImg],
    category: 'Accessories',
    brand: 'Anker',
    rating: 4.4,
    reviews: 67,
    description: 'Compact and powerful 10000mAh power bank with fast charging technology. Perfect for keeping your devices charged on the go.',
    features: [
      '10000mAh high-capacity battery',
      'PowerIQ 3.0 fast charging technology',
      'USB-C and USB-A ports',
      '18W Power Delivery support',
      'Compact and lightweight design',
      'LED power indicator',
      'MultiProtect safety system',
      'Compatible with all devices',
      'Premium build quality',
      '12-month warranty'
    ],
    specifications: {
      'Capacity': '10000mAh',
      'Input': 'USB-C 5V/3A, Micro-USB 5V/2A',
      'Output': 'USB-C 5V/3A, USB-A 5V/2.4A',
      'Power Delivery': '18W',
      'Dimensions': '90 x 58 x 22 mm',
      'Weight': '180g',
      'Charging Time': '4-5 hours',
      'Compatibility': 'iPhone, Android, tablets',
      'Safety': 'MultiProtect system',
      'Warranty': '12 months'
    },
    inStock: true,
    stockCount: 25,
    condition: 'New',
    warranty: '12 months'
  }
];

// Function to get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

// Function to get products by category
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Function to get all products
export const getAllProducts = () => {
  return products;
};
