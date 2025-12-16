import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle2, Send } from 'lucide-react';

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Create mailto link with form data
      const subject = encodeURIComponent('New Contact Form Submission');
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n\n` +
        `Message:\n${formData.message}`
      );
      
      window.location.href = `mailto:Frankgriffin.fit@gmail.com?subject=${subject}&body=${body}`;
      
      setIsSubmitted(true);

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-neon noise-texture relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-black/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6 text-black">
              Connect. Engage.
              <br />
              Transform
            </h2>
            <p className="text-xl text-black/80 max-w-2xl mx-auto font-medium">
              Ready to start your transformation? Fill out the form below and let's begin your journey to peak performance.
            </p>
            <div className="mt-6 inline-block bg-black px-6 py-3 border-3 border-black">
              <p className="font-mono text-sm font-bold text-neon">
                ⚡ LIMITED SPOTS AVAILABLE • APPLY NOW
              </p>
            </div>
          </div>

          <div className="bg-black border-3 border-black p-8 lg:p-12">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-mono text-sm font-bold text-neon mb-2">
                      FULL NAME *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`bg-gray-900 border-2 ${
                        errors.name ? 'border-red-500' : 'border-gray-800'
                      } text-white focus:border-neon focus:ring-neon h-12`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1 font-mono">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-mono text-sm font-bold text-neon mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`bg-gray-900 border-2 ${
                        errors.email ? 'border-red-500' : 'border-gray-800'
                      } text-white focus:border-neon focus:ring-neon h-12`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block font-mono text-sm font-bold text-neon mb-2">
                    PHONE NUMBER *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`bg-gray-900 border-2 ${
                      errors.phone ? 'border-red-500' : 'border-gray-800'
                    } text-white focus:border-neon focus:ring-neon h-12`}
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 font-mono">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-sm font-bold text-neon mb-2">
                    YOUR GOALS & MESSAGE *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`bg-gray-900 border-2 ${
                      errors.message ? 'border-red-500' : 'border-gray-800'
                    } text-white focus:border-neon focus:ring-neon resize-none`}
                    placeholder="Tell me about your fitness goals, current challenges, and what you hope to achieve..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1 font-mono">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-neon text-black hover:bg-neon/90 text-lg py-7 font-bold transition-all duration-200 hover:scale-[1.02] group"
                >
                  SUBMIT APPLICATION
                  <Send className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-center text-gray-400 text-sm font-mono">
                  By submitting, you agree to be contacted about our training programs
                </p>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon mb-6 animate-bounce">
                  <CheckCircle2 className="w-10 h-10 text-black" />
                </div>
                <h3 className="font-display text-4xl font-extrabold text-neon mb-4">
                  Application Received!
                </h3>
                <p className="text-xl text-gray-300 mb-2">
                  Thank you for taking the first step toward your transformation.
                </p>
                <p className="text-gray-400">
                  I'll review your application and get back to you within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
