import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-champagne/95 backdrop-blur-md border-b border-rose-gold-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="font-display text-xl md:text-2xl font-semibold text-rose-gold-dark tracking-wide hover:text-rose-gold transition-colors duration-300">
            Luxe Lipgloss
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-nude-dark hover:text-rose-gold transition-colors duration-300 font-medium">
              Home
            </Link>
            <Link to="/#products" className="text-nude-dark hover:text-rose-gold transition-colors duration-300 font-medium">
              Shop
            </Link>
            <Link to="/cart" className="relative flex items-center gap-2 text-nude-dark hover:text-rose-gold transition-colors duration-300 font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-gold text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              Cart
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-rose-gold-dark hover:bg-soft-pink transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-rose-gold-light/30">
            <div className="flex flex-col gap-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-nude-dark hover:text-rose-gold transition-colors font-medium">
                Home
              </Link>
              <Link to="/#products" onClick={() => setIsOpen(false)} className="text-nude-dark hover:text-rose-gold transition-colors font-medium">
                Shop
              </Link>
              <Link to="/cart" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-nude-dark hover:text-rose-gold transition-colors font-medium">
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
