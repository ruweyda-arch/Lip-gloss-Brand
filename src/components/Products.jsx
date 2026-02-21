import ProductCard from './ProductCard';

const Products = ({ products, onAddToCart }) => {
  return (
    <section id="products" className="py-20 md:py-28 bg-champagne/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-display text-rose-gold text-sm tracking-[0.3em] uppercase mb-3">
            Our Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-rose-gold-dark mb-4">
            Bestselling Lipgloss
          </h2>
          <p className="text-nude-dark text-lg max-w-2xl mx-auto">
            Each shade crafted to enhance your natural beauty with lasting shine and luxurious comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
