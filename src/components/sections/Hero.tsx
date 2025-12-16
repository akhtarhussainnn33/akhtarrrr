import { useEffect, useState } from 'react';
import { Clock, Flame, Activity, Dumbbell, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10" />
      
      {/* Radial gradient behind athlete */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[800px] h-[800px] bg-gradient-radial from-[#1a2a10]/40 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Hero image - centered athlete */}
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&q=90"
          alt="Fitness Athlete"
          className="h-[90vh] w-auto object-contain grayscale brightness-90 contrast-125"
          style={{ filter: 'grayscale(100%) brightness(0.9) contrast(1.25)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 lg:px-12 h-screen flex flex-col justify-center">
        {/* Main headline - positioned at top */}
        <div className="absolute top-24 left-0 right-0 text-center">
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-[0.9] tracking-tight">
              <span className="text-white italic">Sculpt </span>
              <span className="text-neon italic text-shadow-glow">Your </span>
              <span className="text-white italic">Body,</span>
            </h1>
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-[0.9] tracking-tight mt-2">
              <span className="text-white italic">Elevate </span>
              <span className="text-neon italic text-shadow-glow">Your </span>
              <span className="text-white italic">Spirit</span>
            </h1>
          </div>
        </div>

        {/* Floating stat cards */}
        {/* Hours card - top left of athlete */}
        <div 
          className={`absolute top-[35%] left-[15%] lg:left-[22%] transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="stat-card rounded-2xl p-4 w-20 h-24 flex flex-col items-center justify-center transform -rotate-12 hover:rotate-0 transition-transform duration-300">
            <Clock className="w-5 h-5 text-neon mb-1" />
            <span className="text-gray-400 text-xs font-medium">Hours</span>
            <span className="text-neon text-xl font-bold">1.5</span>
          </div>
        </div>

        {/* Poses card - top right of athlete */}
        <div 
          className={`absolute top-[30%] right-[15%] lg:right-[22%] transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="stat-card rounded-2xl p-4 w-20 h-24 flex flex-col items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
            <Activity className="w-5 h-5 text-neon mb-1" />
            <span className="text-gray-400 text-xs font-medium">Poses</span>
            <span className="text-neon text-xl font-bold">20</span>
          </div>
        </div>

        {/* Kcal card - middle left */}
        <div 
          className={`absolute top-[55%] left-[18%] lg:left-[25%] transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="stat-card rounded-2xl p-4 w-20 h-24 flex flex-col items-center justify-center transform rotate-6 hover:rotate-0 transition-transform duration-300">
            <Flame className="w-5 h-5 text-neon mb-1" />
            <span className="text-gray-400 text-xs font-medium">Kcal</span>
            <span className="text-neon text-xl font-bold">550</span>
          </div>
        </div>

        {/* Sets card - middle right */}
        <div 
          className={`absolute top-[50%] right-[18%] lg:right-[25%] transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="stat-card rounded-2xl p-4 w-20 h-24 flex flex-col items-center justify-center transform -rotate-6 hover:rotate-0 transition-transform duration-300">
            <Dumbbell className="w-5 h-5 text-neon mb-1" />
            <span className="text-gray-400 text-xs font-medium">Sets</span>
            <span className="text-neon text-xl font-bold">5</span>
          </div>
        </div>

        {/* PREV text - left side */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:block">
          <div className="flex flex-col items-center gap-1 text-gray-500 text-sm font-medium tracking-widest">
            {'PREV'.split('').map((letter, i) => (
              <span key={i} className="hover:text-neon transition-colors cursor-pointer">{letter}</span>
            ))}
          </div>
        </div>

        {/* NEXT text - right side */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block">
          <div className="flex flex-col items-center gap-1 text-gray-500 text-sm font-medium tracking-widest">
            {'NEXT'.split('').map((letter, i) => (
              <span key={i} className="hover:text-neon transition-colors cursor-pointer">{letter}</span>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="absolute bottom-12 left-0 right-0 px-6 lg:px-12">
          <div className="flex items-end justify-between">
            {/* Social proof - bottom left */}
            <div 
              className={`transition-all duration-700 delay-800 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" 
                    alt="User" 
                    className="w-12 h-12 rounded-full border-2 border-[#0A0A0A] object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" 
                    alt="User" 
                    className="w-12 h-12 rounded-full border-2 border-[#0A0A0A] object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" 
                    alt="User" 
                    className="w-12 h-12 rounded-full border-2 border-[#0A0A0A] object-cover"
                  />
                </div>
                <div>
                  <span className="font-display text-4xl font-bold text-white">12k+</span>
                  <p className="text-gray-400 text-sm">Happy Spirits</p>
                </div>
              </div>
            </div>

            {/* CTA Button - bottom right */}
            <div 
              className={`transition-all duration-700 delay-900 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <a 
                href="mailto:Frankgriffin.fit@gmail.com"
                className="group flex items-center gap-3 bg-neon text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-neon/90 transition-all duration-300 hover:scale-105 glow-neon"
              >
                Let's Start
                <span className="flex items-center">
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <ChevronRight className="w-5 h-5 -ml-3 group-hover:translate-x-1 transition-transform delay-75" />
                  <ChevronRight className="w-5 h-5 -ml-3 group-hover:translate-x-1 transition-transform delay-100" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
    </section>
  );
}
