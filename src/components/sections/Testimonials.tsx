import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Executive',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'This program completely changed my life. Not just my body, but my entire mindset around health and fitness. The personalized approach made all the difference.',
    rating: 5,
    result: 'Lost 40 lbs in 6 months'
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'I\'ve tried countless programs before, but nothing compares to this level of dedication and expertise. The results speak for themselves, and I finally feel confident in my own skin.',
    rating: 5,
    result: 'Gained 25 lbs muscle'
  },
  {
    name: 'Sarah Thompson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'The accountability and support I received was incredible. Every workout was purposeful, every meal plan was sustainable. This is the real deal.',
    rating: 5,
    result: 'Lost 35 lbs in 5 months'
  },
  {
    name: 'James Wilson',
    role: 'Financial Analyst',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'Best investment I\'ve ever made in myself. The transformation goes beyond physical - I\'m more energized, focused, and confident in every aspect of my life.',
    rating: 5,
    result: 'Lost 50 lbs in 8 months'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 lg:py-32 bg-[#0A0A0A] noise-texture relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6">
            Your Success Stories.
            <br />
            <span className="text-neon">Our Inspiration</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hear from real clients who transformed their lives through dedication and expert guidance.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Main testimonial card */}
            <div className="bg-black/50 border-3 border-gray-800 p-12 lg:p-16">
              <Quote className="w-16 h-16 text-neon/30 mb-8" />

              <div className="mb-8">
                <p className="text-2xl lg:text-3xl text-white leading-relaxed italic mb-8">
                  "{currentTestimonial.quote}"
                </p>

                <div className="flex items-center gap-1 mb-8">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-neon text-neon" />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-neon">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-white">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {currentTestimonial.role}
                    </div>
                  </div>
                </div>

                <div className="bg-neon/10 border-2 border-neon px-6 py-3">
                  <div className="font-mono text-sm font-bold text-neon">
                    {currentTestimonial.result}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                onClick={goToPrevious}
                variant="outline"
                size="icon"
                className="w-12 h-12 border-2 border-gray-800 bg-black hover:border-neon hover:bg-neon/10 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 text-neon" />
              </Button>

              {/* Dots indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(index);
                    }}
                    className={`transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 h-2 bg-neon'
                        : 'w-2 h-2 bg-gray-700 hover:bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={goToNext}
                variant="outline"
                size="icon"
                className="w-12 h-12 border-2 border-gray-800 bg-black hover:border-neon hover:bg-neon/10 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 text-neon" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
