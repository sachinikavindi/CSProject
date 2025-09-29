import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Load cart from localStorage on initialization
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cartItems');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });
  const [notifications, setNotifications] = useState([]);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  // Notification system
  const showNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove notification after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(notification => notification.id !== id));
    }, 3000);
  }, []);

  // Validation functions
  const validateCartItem = useCallback((item) => {
    const errors = [];
    
    if (!item.id || typeof item.id !== 'number') {
      errors.push('Invalid item ID');
    }
    
    if (!item.name || typeof item.name !== 'string' || item.name.trim() === '') {
      errors.push('Item name is required');
    }
    
    if (!item.price || typeof item.price !== 'number' || item.price <= 0) {
      errors.push('Valid price is required');
    }
    
    if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
      errors.push('Valid quantity is required');
    }
    
    if (typeof item.inStock !== 'boolean') {
      errors.push('Stock status must be defined');
    }
    
    return errors;
  }, []);

  const validateCartOperation = useCallback((operation, itemId, newQuantity = null) => {
    const item = cartItems.find(item => item.id === itemId);
    
    if (!item) {
      return { isValid: false, message: 'Item not found in cart' };
    }
    
    const validationErrors = validateCartItem(item);
    if (validationErrors.length > 0) {
      return { isValid: false, message: `Item validation failed: ${validationErrors.join(', ')}` };
    }
    
    if (operation === 'update' && newQuantity !== null) {
      if (newQuantity <= 0) {
        return { isValid: false, message: 'Quantity must be greater than 0' };
      }
      
      if (!item.inStock && newQuantity > item.quantity) {
        return { isValid: false, message: 'Cannot increase quantity for out-of-stock items' };
      }
    }
    
    return { isValid: true };
  }, [cartItems, validateCartItem]);

  // Add item to cart
  const addToCart = useCallback((product, quantity = 1) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      inStock: product.inStock !== undefined ? product.inStock : true
    };

    const validationErrors = validateCartItem(cartItem);
    if (validationErrors.length > 0) {
      showNotification(`Cannot add item: ${validationErrors.join(', ')}`, 'error');
      return false;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already exists
        const updatedItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        showNotification(`Updated ${product.name} quantity to ${existingItem.quantity + quantity}`, 'success');
        return updatedItems;
      } else {
        // Add new item
        showNotification(`Added ${product.name} to cart`, 'success');
        return [...prevItems, cartItem];
      }
    });

    return true;
  }, [validateCartItem, showNotification]);

  // Update quantity
  const updateQuantity = useCallback((id, change) => {
    const validation = validateCartOperation('update', id);
    
    if (!validation.isValid) {
      showNotification(validation.message, 'error');
      return;
    }
    
    setCartItems(items => {
      const updatedItems = items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          
          // Additional validation for stock status
          if (!item.inStock && newQuantity > item.quantity) {
            showNotification('Cannot increase quantity for out-of-stock items', 'warning');
            return item;
          }
          
          showNotification(`Updated ${item.name} quantity to ${newQuantity}`, 'success');
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      
      return updatedItems;
    });
  }, [validateCartOperation, showNotification]);

  // Remove item
  const removeItem = useCallback((id) => {
    const validation = validateCartOperation('remove', id);
    
    if (!validation.isValid) {
      showNotification(validation.message, 'error');
      return;
    }
    
    const itemToRemove = cartItems.find(item => item.id === id);
    
    if (itemToRemove) {
      setCartItems(items => items.filter(item => item.id !== id));
      showNotification(`Removed ${itemToRemove.name} from cart`, 'success');
    }
  }, [cartItems, validateCartOperation, showNotification]);

  // Clear cart
  const clearCart = useCallback(() => {
    if (cartItems.length === 0) {
      showNotification('Cart is already empty', 'info');
      return;
    }
    
    const itemCount = cartItems.length;
    setCartItems([]);
    showNotification(`Cleared ${itemCount} items from cart`, 'success');
  }, [cartItems, showNotification]);

  // Remove out of stock items
  const removeOutOfStockItems = useCallback(() => {
    const outOfStockItems = cartItems.filter(item => !item.inStock);
    
    if (outOfStockItems.length === 0) {
      showNotification('No out-of-stock items found', 'info');
      return;
    }
    
    setCartItems(items => items.filter(item => item.inStock));
    showNotification(`Removed ${outOfStockItems.length} out-of-stock items`, 'success');
  }, [cartItems, showNotification]);

  // Validate cart
  const validateCart = useCallback(() => {
    const issues = [];
    
    cartItems.forEach(item => {
      const errors = validateCartItem(item);
      if (errors.length > 0) {
        issues.push({ item: item.name, errors });
      }
    });
    
    if (issues.length === 0) {
      showNotification('Cart validation passed - all items are valid', 'success');
    } else {
      showNotification(`Found ${issues.length} items with validation issues`, 'warning');
      console.warn('Cart validation issues:', issues);
    }
    
    return issues.length === 0;
  }, [cartItems, validateCartItem, showNotification]);

  // Get cart totals
  const getCartTotals = useCallback(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50000 ? 0 : 1000;
    const total = subtotal + shipping;
    
    return { subtotal, shipping, total };
  }, [cartItems]);

  // Get cart count
  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    notifications,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    removeOutOfStockItems,
    validateCart,
    getCartTotals,
    getCartCount,
    showNotification
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
