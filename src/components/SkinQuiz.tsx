import { Sparkles } from 'lucide-react';

export default function SkinQuiz() {
  return (
    <section id="quiz" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1505944270255-72b8c68c6a70?w=1200&q=80&auto=format&fit=crop"
              alt="Skincare routine"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 px-6 py-16 md:px-16 md:py-24 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">Personalized for You</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4 leading-tight">
                What's Your Skin Type?
              </h2>
              <p className="text-white/85 text-base md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                Take our 2-minute skin quiz and discover the perfect routine tailored 
                to your unique skin concerns and goals.
              </p>
              <a
                href="#"
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-smooth hover:shadow-xl hover:scale-[1.02] text-sm md:text-base"
              >
                Start the Quiz
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
