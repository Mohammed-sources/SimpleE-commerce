import React from "react";
import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ProductCard from "./components/ProductCard";
import useLocalStorage from "./hooks/useLocalStorage";


const App = () => {
  const [cart, setCart] = useLocalStorage('ecommerce-cart', []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
      />

      <main className="main-content">
        <div className="container">
          <div className="hero-section">
            <h2>Simple E-Commerce Store</h2>
            <p>React Training: useState & useEffect Demo</p>
          </div>

          <ProductList addToCart={addToCart} />
        </div>
      </main>

      <Cart
        cartItems={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        closeCart={() => setIsCartOpen(false)}
        isOpen={isCartOpen}
      />
    </div>
  );
};

export default App;
