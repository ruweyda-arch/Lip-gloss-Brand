const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-2 flex flex-col">
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-champagne to-soft-pink">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl font-semibold text-rose-gold-dark mb-2">
          {product.name}
        </h3>
        <p className="text-nude-dark text-sm mb-4 flex-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl font-semibold text-rose-gold">
            ${product.price}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="px-5 py-2.5 bg-rose-gold text-white text-sm font-medium rounded-full hover:bg-rose-gold-dark shadow-soft hover:shadow-soft-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
