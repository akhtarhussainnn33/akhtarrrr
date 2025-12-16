import { useState } from 'react';
import { Dumbbell, Apple, User } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Personal Training',
    description: 'One-on-one customized workout programs designed for your specific goals and fitness level.',
    expandedItems: [
      {
        title: 'Personal Training (One-on-One)',
        description: 'Tailored in-person or virtual coaching designed around your specific goals—fat loss, muscle development, strength improvement, or overall fitness. Every session is personalized to ensure measurable progress.'
      },
      {
        title: 'Online Fitness Coaching',
        description: 'Fully remote coaching with structured training plans, weekly check-ins, progress evaluations, and video form analysis. Ideal for clients seeking expert guidance with maximum flexibility.'
      },
      {
        title: 'Custom Training Programs',
        description: 'Individualized 4-, 6-, or 8-week workout plans built around your goals, equipment availability, and training experience. A perfect solution for motivated individuals who prefer to train independently.'
      },
      {
        title: 'Weight Management & Fat Loss Coaching',
        description: 'Evidence-based fat loss programming combined with accountability, habit formation, and lifestyle guidance. Designed to help you achieve sustainable body composition changes.'
      },
      {
        title: 'Fitness Evaluations & Goal Planning',
        description: 'Comprehensive initial and follow-up assessments to measure performance, track growth, and establish clear SMART goals. A structured foundation for a successful, results-driven fitness journey.'
      }
    ]
  },
  {
    icon: Apple,
    title: 'Nutrition Coaching',
    description: 'Science-backed meal plans and nutritional guidance to fuel your transformation.',
    expandedItems: [
      {
        title: 'Nutrition Coaching & Accountability',
        description: 'Ongoing support to help you build sustainable eating habits that align with your fitness goals — with regular check-ins and adjustments.'
      },
      {
        title: 'Personalized Macro & Calorie Guidance',
        description: 'Customized macronutrient and calorie targets based on your body, activity level, and goals (fat loss, muscle gain, or maintenance).'
      },
      {
        title: 'Meal Planning Support',
        description: 'Simple, flexible meal ideas and templates to help you stay consistent without restrictive dieting — no one-size-fits-all plans.'
      },
      {
        title: 'Fat Loss Nutrition Coaching',
        description: 'A structured approach to losing body fat through sustainable eating, with education on energy balance, hunger cues, and consistency.'
      },
      {
        title: 'Muscle Gain Nutrition Support',
        description: 'Nutritional strategies for building lean muscle while managing energy intake, recovery, and performance.'
      }
    ]
  },
  {
    icon: User,
    title: 'Posing',
    description: 'Professional posing coaching for competition prep and stage presence.',
    expandedItems: [
      {
        title: '1-on-1 Posing Sessions',
        description: 'Personalized coaching to refine your posing technique, transitions, and stage presence. Available in-person or virtually.'
      },
      {
        title: 'Posing Routine Choreography',
        description: 'Custom classic posing routines choreographed to your chosen music. Focused on showcasing strengths, symmetry, and style.'
      },
      {
        title: 'Competition Prep Posing Package',
        description: 'A multi-week package designed to peak your posing just in time for show day. Includes ongoing sessions, feedback, and confidence-building drills.'
      },
      {
        title: 'Video Feedback & Virtual Check-Ins',
        description: 'Send in practice videos for critique and detailed feedback. Ideal for online clients or athletes outside the area.'
      },
      {
        title: 'Show Day Posing Warm-Up',
        description: 'Backstage or virtual posing warm-ups to help you stay sharp, calm nerves, and fine-tune final details before stepping on stage.'
      }
    ]
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-[#0A0A0A] noise-texture relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6">
            Inspired to
            <br />
            <span className="text-neon">Inspire Your Best Self</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive training solutions designed to transform your body, mind, and lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  relative p-8 border-3 border-gray-800 bg-black/50 backdrop-blur-sm
                  transition-all duration-300 cursor-pointer group
                  ${isHovered ? 'border-neon translate-y-[-8px] shadow-2xl shadow-neon/20' : ''}
                `}
              >
                <div className="relative z-10">
                  <div className={`
                    w-16 h-16 rounded-full flex items-center justify-center mb-6
                    transition-all duration-300
                    ${isHovered ? 'bg-neon' : 'bg-gray-900'}
                  `}>
                    <Icon className={`w-8 h-8 transition-colors duration-300 ${isHovered ? 'text-black' : 'text-neon'}`} />
                  </div>

                  <h3 className="font-display text-2xl font-bold mb-4 text-white">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <div className={`
                    overflow-hidden transition-all duration-300
                    ${isHovered ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
                  `}>
                    <div className="pt-4 border-t border-gray-800 space-y-4">
                      {service.expandedItems.map((item, idx) => (
                        <div key={idx} className="text-sm">
                          <h4 className="text-neon font-semibold mb-1">{item.title}</h4>
                          <p className="text-gray-400 leading-relaxed">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`
                    font-mono text-xs font-bold mt-6 transition-colors duration-300
                    ${isHovered ? 'text-neon' : 'text-gray-600'}
                  `}>
                    0{index + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
