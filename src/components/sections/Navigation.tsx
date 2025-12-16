import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#', active: true },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Training', href: '#personal-training' },
  { label: 'Testimonials', href: '#testimonials' }
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    setIsMobileMenuOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-gray-800/50'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <img 
                src="/fgf-logo.png" 
                alt="Frankgriffin Fitness" 
                className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-display text-xl font-bold text-white tracking-tight">
                Frankgriffin
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center gap-1 bg-[#1A1A1A]/60 backdrop-blur-sm rounded-full px-2 py-2">
                {navLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      link.active
                        ? 'bg-[#2A2A2A] text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="mailto:Frankgriffin.fit@gmail.com"
                className="px-6 py-2.5 rounded-full border border-gray-600 text-white text-sm font-medium hover:border-neon hover:text-neon transition-all duration-300"
              >
                Contact Us
              </a>
              <a
                href="mailto:Frankgriffin.fit@gmail.com"
                className="px-6 py-2.5 rounded-full bg-neon text-black text-sm font-semibold hover:bg-neon/90 transition-all duration-300 hover:scale-105 glow-neon"
              >
                Get Started
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-12 h-12 flex items-center justify-center rounded-xl border border-gray-700 hover:border-neon transition-colors duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-neon" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0A0A0A]/98 backdrop-blur-xl z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => handleNavClick(link.href)}
              className={`font-display text-3xl font-bold transition-colors duration-300 ${
                link.active ? 'text-neon' : 'text-white hover:text-neon'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-col gap-4 mt-8 w-full max-w-xs">
            <a
              href="mailto:Frankgriffin.fit@gmail.com"
              className="w-full px-8 py-4 rounded-full border border-gray-600 text-white font-medium hover:border-neon hover:text-neon transition-all duration-300 text-center"
            >
              Contact Us
            </a>
            <a
              href="mailto:Frankgriffin.fit@gmail.com"
              className="w-full px-8 py-4 rounded-full bg-neon text-black font-bold hover:bg-neon/90 transition-all duration-300 text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
