import { useState } from 'react';
import { User, Wifi, FileText, Scale, ClipboardCheck, ArrowRight } from 'lucide-react';

const trainingServices = [
  {
    icon: User,
    title: 'Personal Training (One-on-One)',
    description: 'Tailored in-person or virtual coaching designed around your specific goals—fat loss, muscle development, strength improvement, or overall fitness. Every session is personalized to ensure measurable progress.',
  },
  {
    icon: Wifi,
    title: 'Online Fitness Coaching',
    description: 'Fully remote coaching with structured training plans, weekly check-ins, progress evaluations, and video form analysis. Ideal for clients seeking expert guidance with maximum flexibility.',
  },
  {
    icon: FileText,
    title: 'Custom Training Programs',
    description: 'Individualized 4-, 6-, or 8-week workout plans built around your goals, equipment availability, and training experience. A perfect solution for motivated individuals who prefer to train independently.',
  },
  {
    icon: Scale,
    title: 'Weight Management & Fat Loss Coaching',
    description: 'Evidence-based fat loss programming combined with accountability, habit formation, and lifestyle guidance. Designed to help you achieve sustainable body composition changes.',
  },
  {
    icon: ClipboardCheck,
    title: 'Fitness Evaluations & Goal Planning',
    description: 'Comprehensive initial and follow-up assessments to measure performance, track growth, and establish clear SMART goals. A structured foundation for a successful, results-driven fitness journey.',
  },
];

export default function PersonalTraining() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="personal-training" className="py-24 lg:py-32 bg-[#0D0D0D] noise-texture relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-neon text-sm font-bold tracking-widest uppercase mb-4 block">
            Training Programs
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            Personal Training
            <br />
            <span className="text-neon">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Expert coaching tailored to your unique goals. Choose the program that fits your lifestyle and start your transformation today.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {trainingServices.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  relative p-8 rounded-2xl border-2 bg-[#111111]/80 backdrop-blur-sm
                  transition-all duration-300 cursor-pointer group
                  ${isHovered 
                    ? 'border-neon translate-y-[-8px] shadow-2xl shadow-neon/10' 
                    : 'border-gray-800/50 hover:border-gray-700'
                  }
                  ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
                `}
              >
                {/* Card number */}
                <div className={`
                  absolute top-4 right-4 font-mono text-xs font-bold transition-colors duration-300
                  ${isHovered ? 'text-neon' : 'text-gray-700'}
                `}>
                  0{index + 1}
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`
                    w-14 h-14 rounded-xl flex items-center justify-center mb-6
                    transition-all duration-300
                    ${isHovered ? 'bg-neon' : 'bg-[#1A1A1A] border border-gray-800'}
                  `}>
                    <Icon className={`w-7 h-7 transition-colors duration-300 ${isHovered ? 'text-black' : 'text-neon'}`} />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold mb-4 text-white leading-tight">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Learn more link */}
                  <div className={`
                    flex items-center gap-2 mt-6 text-sm font-medium transition-all duration-300
                    ${isHovered ? 'text-neon' : 'text-gray-500'}
                  `}>
                    <span>Learn more</span>
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                  </div>
                </div>

                {/* Hover glow effect */}
                {isHovered && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon/5 to-transparent pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={scrollToContact}
              className="px-10 py-4 rounded-full bg-neon text-black font-bold text-lg hover:bg-neon/90 transition-all duration-300 hover:scale-105 glow-neon flex items-center gap-2"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-gray-500 text-sm">
              Free consultation included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
