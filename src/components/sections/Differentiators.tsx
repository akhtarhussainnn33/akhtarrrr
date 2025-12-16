import { Award, Clock, Heart, Shield } from 'lucide-react';

const differentiators = [
  {
    icon: Award,
    title: 'Certified Excellence',
    description: 'NASM-certified with 10+ years of transforming lives through evidence-based training.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    size: 'large'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock access to guidance, motivation, and accountability.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    size: 'small'
  },
  {
    icon: Heart,
    title: 'Holistic Approach',
    description: 'Mind, body, and nutrition working in harmony for lasting results.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    size: 'small'
  },
  {
    icon: Shield,
    title: 'Results Guaranteed',
    description: 'Proven methodology with 95% client success rate. Your transformation is our commitment.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
    size: 'large'
  }
];

export default function Differentiators() {
  return (
    <section className="py-24 lg:py-32 bg-[#0F0F0F] noise-texture relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6">
            Discover
            <br />
            <span className="text-neon">What Sets Us Apart</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Not just another gym trainer. A dedicated partner in your transformation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            const isLarge = item.size === 'large';

            return (
              <div
                key={index}
                className={`
                  relative overflow-hidden border-3 border-gray-800 bg-black/50
                  transition-all duration-300 hover:border-neon hover:translate-y-[-8px]
                  hover:shadow-2xl hover:shadow-neon/20 group cursor-pointer
                  ${isLarge ? 'md:col-span-1 h-[400px]' : 'h-[300px]'}
                `}
              >
                {/* Background image */}
                <div className="absolute inset-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale brightness-[0.3] group-hover:brightness-[0.4] transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-end">
                  <div className="w-14 h-14 rounded-full bg-neon/10 border-2 border-neon flex items-center justify-center mb-6 group-hover:bg-neon transition-all duration-300">
                    <Icon className="w-7 h-7 text-neon group-hover:text-black transition-colors duration-300" />
                  </div>

                  <h3 className="font-display text-3xl font-bold mb-3 text-white">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
