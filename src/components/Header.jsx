import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const Header = ({ cartCount, toggleCart }) => {
  return (
    <header>
      <div className="container header-container">
        <div className="logo">
          <h1>SimpleStore</h1>
        </div>
        <nav className="nav">
          <button className="cart-btn flex justify-center items-center gap-2" onClick={toggleCart}>
            <FaShoppingCart size={15} />
            Cart <span className="cart-count">({cartCount})</span>
          </button>
        </nav>
      </div>
    </header>
    // <header
    //   className={`bg-white py-5 sticky top-0 z-[100] transition-all border-b ${
    //     isScrolled ? "shadow-md border-gray-200" : "border-transparent"
    //   }`}
    // >
    //   <div className="container mx-auto flex items-center justify-between pt-2">
    //     {/* Logo */}
    //     <div className="logo">
    //       <h1 className="text-2xl font-bold text-primary">SimpleStore</h1>
    //     </div>

    //     {/* Navigation */}
    //     <nav>
    //       <button
    //         onClick={toggleCart}
    //         className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-2.5 rounded font-semibold transition-all hover:bg-black hover:-translate-y-[1px]"
    //       >
    //         <FaShoppingCart size={15} />
    //         Cart <span>({cartCount})</span>
    //       </button>
    //     </nav>
    //   </div>
    // </header>
  );
};

export default Header;
