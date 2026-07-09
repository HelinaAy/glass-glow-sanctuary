export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1920&q=80&auto=format&fit=crop"
          alt="Luxury skincare lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-xl">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 animate-fade-in-up">
            New Collection 2024
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Glow on Your<br />Own Terms
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover luxurious skincare crafted with clean, powerful ingredients. 
            Your journey to radiant, healthy skin starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="#shop"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-smooth hover:shadow-lg hover:scale-[1.02] text-sm"
            >
              Shop Bestsellers
            </a>
            <a
              href="#quiz"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-primary text-primary font-medium rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth text-sm"
            >
              Take the Skin Quiz
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
