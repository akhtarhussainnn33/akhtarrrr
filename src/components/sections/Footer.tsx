import { Instagram, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/Frankgriffin.FIT', label: 'Instagram' }
];

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Training', href: '#personal-training' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];

const contactInfo = [
  { icon: Mail, text: 'Frankgriffin.fit@gmail.com', href: 'mailto:Frankgriffin.fit@gmail.com' }
];

export default function Footer() {
  return (
    <footer className="bg-black border-t-3 border-gray-900 noise-texture">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/fgf-logo.png" 
                alt="Frankgriffin Fitness" 
                className="w-12 h-12 object-contain"
              />
              <h3 className="font-display text-2xl font-extrabold text-white">
                Frankgriffin
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Transforming lives through science-backed training, expert nutrition, and unwavering commitment to your success.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 border-2 border-gray-800 bg-gray-900 rounded-lg flex items-center justify-center hover:border-neon hover:bg-neon/10 transition-all duration-300 group"
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-neon transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-sm font-bold text-neon mb-6">QUICK LINKS</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-neon transition-colors duration-300 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-mono text-sm font-bold text-neon mb-6">CONTACT INFO</h4>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <li key={index} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-neon flex-shrink-0 mt-0.5" />
                    <a href={info.href} className="text-gray-400 hover:text-neon transition-colors duration-300">
                      {info.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Frankgriffin Fitness. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-neon transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-neon transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-neon transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
