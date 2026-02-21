import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Cart = ({ cart, onRemoveFromCart }) => {
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="pt-16 md:pt-20 min-h-screen bg-champagne/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-display text-4xl font-semibold text-rose-gold-dark mb-8">
            Your Cart
          </h1>

          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-card p-12 text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-soft-pink flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-rose-gold/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-nude-dark text-lg mb-6">Your cart is empty</p>
              <Link
                to="/#products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-rose-gold text-white font-medium rounded-full hover:bg-rose-gold-dark transition-colors"
              >
                Shop Lipgloss
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-card p-6 flex flex-col sm:flex-row items-center gap-6 hover:shadow-soft transition-shadow"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-contain rounded-xl bg-gradient-to-br from-champagne to-soft-pink"
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-display text-xl font-semibold text-rose-gold-dark">{item.name}</h3>
                      <p className="text-nude-dark">
                        ${item.price} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-display text-xl font-semibold text-rose-gold">
                      ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="p-2 text-rose-gold hover:bg-soft-pink rounded-lg transition-colors"
                      aria-label="Remove from cart"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl shadow-card p-8">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-nude-dark text-lg">Subtotal</span>
                  <span className="font-display text-2xl font-semibold text-rose-gold">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <button className="w-full py-4 bg-rose-gold text-white font-medium rounded-full hover:bg-rose-gold-dark shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
};

export default Cart;
