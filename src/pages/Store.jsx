import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import './Store.css';

const Store = () => {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: 'Future Nostalgia Hoodie', price: '$75.00', image: 'H' },
    { id: 2, name: 'Neon Shadows Cap', price: '$35.00', image: 'C' },
    { id: 3, name: 'Official Tour Poster', price: '$20.00', image: 'P' },
    { id: 4, name: 'Limited Edition Vinyl', price: '$45.00', image: 'V' },
  ];

  return (
    <div className="store-page pt-section">
      <div className="container">
        <div className="store-header">
          <motion.h1 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ margin: 0 }}
          >
            Official <span className="text-gradient">Merch Store</span>
          </motion.h1>
          
          <div className="cart-badge-container glass-card interactive" aria-label={`Cart items: ${cartCount}`}>
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </div>
        </div>

        <div className="store-grid">
          {products.map((product) => (
            <motion.div 
              key={product.id} 
              className="product-card glass-card interactive"
              whileHover={{ y: -10 }}
            >
              <div className="product-image-wrapper">
                <div className="product-placeholder">
                  <span>{product.image}</span>
                </div>
                <div className="product-actions">
                  <button className="prod-action-btn interactive"><Heart size={18} /></button>
                  <button className="prod-action-btn interactive"><Eye size={18} /></button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                <button 
                  className="btn-primary buy-btn interactive"
                  onClick={() => setCartCount(cartCount + 1)}
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Store;
