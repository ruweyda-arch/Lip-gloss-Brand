import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-champagne via-soft-pink to-rose-gold-light/30">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blush/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-gold-light/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <p className="font-display text-rose-gold text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in">
          Premium Beauty Collection
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-rose-gold-dark mb-6 leading-tight">
          Shine With Confidence
        </h1>
        <p className="text-nude-dark text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body">
          Discover our luxurious lipgloss collection. Hydrating, glossy, and irresistibly chic — made for the modern woman who owns every room.
        </p>
        <Link
          to="/#products"
          className="inline-flex items-center gap-2 px-8 py-4 bg-rose-gold text-white font-medium rounded-full shadow-soft hover:bg-rose-gold-dark hover:shadow-soft-lg transform hover:-translate-y-0.5 transition-all duration-300"
        >
          Shop Now
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-gold/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
