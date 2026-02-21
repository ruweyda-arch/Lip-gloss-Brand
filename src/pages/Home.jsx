import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Products from '../components/Products';
import Footer from '../components/Footer';
import { products } from '../data/products';

const Home = ({ cart, onAddToCart }) => {
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main className="pt-16 md:pt-20">
        <Hero />
        <Products products={products} onAddToCart={onAddToCart} />
        <Footer />
      </main>
    </>
  );
};

export default Home;
