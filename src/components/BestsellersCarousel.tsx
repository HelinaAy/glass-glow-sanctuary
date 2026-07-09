import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingBag } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const products = [
  {
    id: 1,
    name: 'Rose Petal Moisturizer',
    price: 48,
    rating: 4.8,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80&auto=format&fit=crop',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Vitamin C Brightening Serum',
    price: 62,
    rating: 4.9,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80&auto=format&fit=crop',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Gentle Foam Cleanser',
    price: 32,
    rating: 4.7,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80&auto=format&fit=crop',
    badge: null,
  },
  {
    id: 4,
    name: 'SPF 50 Daily Shield',
    price: 38,
    rating: 4.6,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80&auto=format&fit=crop',
    badge: 'Popular',
  },
  {
    id: 5,
    name: 'Hyaluronic Acid Booster',
    price: 55,
    rating: 4.8,
    reviews: 278,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&q=80&auto=format&fit=crop',
    badge: null,
  },
  {
    id: 6,
    name: 'Overnight Repair Mask',
    price: 44,
    rating: 4.7,
    reviews: 198,
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4ee3313?w=400&q=80&auto=format&fit=crop',
    badge: 'Limited',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  );
}

export default function BestsellersCarousel() {
  const [cartItems, setCartItems] = useState<Set<number>>(new Set());

  const addToCart = (id: number) => {
    setCartItems((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Loved by Thousands
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
              Our Bestsellers
            </h2>
          </div>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {products.map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-smooth border border-border/50">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-secondary">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-4 md:p-5">
                    <h3 className="font-medium text-foreground text-sm md:text-base mb-1.5 line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={product.rating} />
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-semibold text-foreground">
                        ${product.price}
                      </span>
                      <button
                        onClick={() => addToCart(product.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-smooth ${
                          cartItems.has(product.id)
                            ? 'bg-primary/10 text-primary'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {cartItems.has(product.id) ? 'Added' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden sm:flex gap-2 justify-end mt-4">
            <CarouselPrevious className="static translate-y-0 w-10 h-10 rounded-full border-primary/20 hover:bg-primary hover:text-primary-foreground transition-smooth" />
            <CarouselNext className="static translate-y-0 w-10 h-10 rounded-full border-primary/20 hover:bg-primary hover:text-primary-foreground transition-smooth" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
