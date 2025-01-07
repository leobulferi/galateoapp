import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const testimonials = [
  {
    text: "Galateo made dating stress-free. I found someone amazing in just a day!",
    author: "Sarah M.",
    location: "Milan",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    match: {
      name: "Alessandro",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  },
  {
    text: "The AI understood exactly what I was looking for. Perfect matches every time!",
    author: "Marco R.",
    location: "Rome",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    match: {
      name: "Elena",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  },
  {
    text: "No more endless swiping! Found my perfect match through meaningful conversation.",
    author: "Julia K.",
    location: "Florence",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    match: {
      name: "Lorenzo",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    }
  },
  {
    text: "The date planning feature made everything so seamless and romantic!",
    author: "Sofia B.",
    location: "Venice",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face",
    match: {
      name: "Luca",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop&crop=face"
    }
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000); // Slower rotation

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 2 : prev - 2));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev >= testimonials.length - 2 ? 0 : prev + 2));
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="py-20 px-4 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl font-bold text-center mb-16 bg-gradient-to-r from-gold-light via-gold 
                     to-gold-dark bg-clip-text text-transparent">
          Success Stories
        </h2>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full 
                     bg-gradient-to-br from-white/5 via-white/10 to-transparent backdrop-blur-sm 
                     border border-white/10 text-white/60 hover:text-gold-light
                     transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6" />
            <div className="absolute inset-0 rounded-full bg-gold/5 opacity-0 
                         group-hover:opacity-100 blur-xl transition-opacity duration-300" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full 
                     bg-gradient-to-br from-white/5 via-white/10 to-transparent backdrop-blur-sm 
                     border border-white/10 text-white/60 hover:text-gold-light
                     transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6" />
            <div className="absolute inset-0 rounded-full bg-gold/5 opacity-0 
                         group-hover:opacity-100 blur-xl transition-opacity duration-300" />
          </button>

          {/* Testimonials Container */}
          <div className="relative overflow-hidden rounded-2xl">
            <div 
              className={cn(
                "flex gap-8 transition-transform duration-700 ease-out",
                isAnimating && "pointer-events-none"
              )}
              style={{ transform: `translateX(-${currentIndex * 50}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-[calc(50%-1rem)] p-8 rounded-2xl relative group"
                >
                  {/* Background with gradient and blur */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/10 
                               to-transparent backdrop-blur-sm rounded-2xl border border-white/10 
                               group-hover:border-gold/30 transition-all duration-300" />
                  
                  {/* Content */}
                  <div className="relative">
                    <Quote className="w-8 h-8 text-gold/20 group-hover:text-gold/30 
                                  transition-colors duration-300 mb-4" />
                    
                    <div className="space-y-6">
                      <p className="text-lg text-white/80 italic leading-relaxed">
                        "{testimonial.text}"
                      </p>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-4">
                          <div className="relative w-12 h-12 rounded-full border-2 border-gold/20 
                                      overflow-hidden group-hover:border-gold/40 transition-colors 
                                      duration-300">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.author}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="relative w-12 h-12 rounded-full border-2 border-gold/20 
                                      overflow-hidden group-hover:border-gold/40 transition-colors 
                                      duration-300">
                            <img 
                              src={testimonial.match.image} 
                              alt={testimonial.match.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <p className="font-medium text-white group-hover:text-gold-light 
                                    transition-colors duration-300">
                            {testimonial.author} & {testimonial.match.name}
                          </p>
                          <p className="text-sm text-white/60">
                            {testimonial.location}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-32 h-32 bg-gold/5 rounded-full 
                                 blur-2xl group-hover:bg-gold/10 transition-colors duration-300" />
                    <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gold/5 rounded-full 
                                 blur-2xl group-hover:bg-gold/10 transition-colors duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: testimonials.length / 2 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * 2)}
                className={cn(
                  "h-2 rounded-full transition-all duration-500",
                  currentIndex === index * 2
                    ? "w-8 bg-gradient-to-r from-gold-light via-gold to-gold-dark"
                    : "w-2 bg-white/20 hover:bg-white/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}