const posts = [
  {
    id: 1,
    title: 'The Ultimate Guide to Layering Skincare Products',
    excerpt: 'Learn the correct order to apply your serums, moisturizers, and SPF for maximum efficacy and glowing results.',
    date: 'Dec 15, 2024',
    category: 'Skincare Tips',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    title: '5 Ingredients That Will Transform Your Skin in 2024',
    excerpt: 'From niacinamide to bakuchiol, discover the powerhouse ingredients dermatologists swear by this year.',
    date: 'Dec 10, 2024',
    category: 'Ingredients',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Winter Skincare: How to Keep Your Glow All Season',
    excerpt: "Cold weather doesn't mean dull skin. Here are our top tips for maintaining hydration and radiance.",
    date: 'Dec 5, 2024',
    category: 'Seasonal',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80&auto=format&fit=crop',
  },
];

export default function BlogGrid() {
  return (
    <section id="blog" className="py-20 md:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
            Beauty Journal
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Latest Articles
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Expert tips, ingredient deep-dives, and skincare inspiration
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-smooth border border-border/50"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 glass text-xs font-medium text-foreground rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <time className="text-xs text-muted-foreground font-medium">
                  {post.date}
                </time>
                <h3 className="font-serif text-lg font-semibold text-foreground mt-2 mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-smooth"
                >
                  Read More
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
