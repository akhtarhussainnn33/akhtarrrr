import { useState } from 'react';
import { TrendingUp } from 'lucide-react';

const transformations = [
  {
    before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1583454155184-1bfb4d7b4f1e?w=600&q=80',
    name: 'Sarah M.',
    stats: '45 lbs lost • 6 months',
    quote: 'Completely transformed my relationship with fitness'
  },
  {
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    name: 'Marcus T.',
    stats: '30 lbs muscle gain • 8 months',
    quote: 'Built the physique I always dreamed of'
  },
  {
    before: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    name: 'Jessica L.',
    stats: '35 lbs lost • 5 months',
    quote: 'Finally achieved sustainable results'
  },
  {
    before: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    name: 'David R.',
    stats: '50 lbs lost • 10 months',
    quote: 'Changed my life from the inside out'
  }
];

export default function TransformationGallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-[#0F0F0F] noise-texture relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6">
            Your Success Stories.
            <br />
            <span className="text-neon">Our Inspiration</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real people. Real transformations. Real results that speak louder than words.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {transformations.map((transformation, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden border-3 border-gray-800 hover:border-neon transition-all duration-300 mb-6">
                  {/* Before image */}
                  <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                    <img
                      src={transformation.before}
                      alt={`${transformation.name} before`}
                      className="w-full h-full object-cover grayscale brightness-75"
                    />
                    <div className="absolute top-4 left-4 bg-black/80 px-4 py-2 border-2 border-gray-700">
                      <span className="font-mono text-xs font-bold text-gray-400">BEFORE</span>
                    </div>
                  </div>

                  {/* After image */}
                  <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <img
                      src={transformation.after}
                      alt={`${transformation.name} after`}
                      className="w-full h-full object-cover grayscale brightness-90"
                    />
                    <div className="absolute top-4 left-4 bg-neon px-4 py-2 border-2 border-black">
                      <span className="font-mono text-xs font-bold text-black">AFTER</span>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-neon" />
                        <span className="font-mono text-sm font-bold text-neon">TRANSFORMATION</span>
                      </div>
                      <p className="text-white text-lg italic">"{transformation.quote}"</p>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {transformation.name}
                  </h3>
                  <p className="font-mono text-sm text-neon font-bold">
                    {transformation.stats}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-block bg-black/50 border-3 border-neon px-8 py-6">
            <div className="flex items-center gap-8">
              <div>
                <div className="font-display text-4xl font-extrabold text-neon">95%</div>
                <div className="font-mono text-xs text-gray-400">SUCCESS RATE</div>
              </div>
              <div className="w-px h-12 bg-gray-700" />
              <div>
                <div className="font-display text-4xl font-extrabold text-neon">500+</div>
                <div className="font-mono text-xs text-gray-400">TRANSFORMATIONS</div>
              </div>
              <div className="w-px h-12 bg-gray-700" />
              <div>
                <div className="font-display text-4xl font-extrabold text-neon">10+</div>
                <div className="font-mono text-xs text-gray-400">YEARS EXPERIENCE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
