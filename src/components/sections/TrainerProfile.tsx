import { Award, BookOpen, Users, Trophy } from 'lucide-react';

const credentials = [
  { icon: Award, label: 'NASM Certified' },
  { icon: BookOpen, label: 'Nutrition Specialist' },
  { icon: Users, label: '500+ Clients' },
  { icon: Trophy, label: '10+ Years Experience' }
];

export default function TrainerProfile() {
  return (
    <section className="py-24 lg:py-32 bg-[#0A0A0A] noise-texture relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden border-3 border-gray-800">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                alt="Personal Trainer"
                className="w-full h-full object-cover grayscale brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Floating credential badges */}
            <div className="absolute -bottom-6 -right-6 bg-neon p-6 border-3 border-black">
              <div className="text-black text-center">
                <div className="font-display text-4xl font-extrabold">10+</div>
                <div className="font-mono text-xs font-bold">YEARS</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="mb-8">
              <div className="font-mono text-neon text-sm font-bold mb-4">MEET YOUR TRAINER</div>
              <h2 className="font-display text-5xl md:text-6xl font-extrabold mb-6">
                Train Smarter.
                <br />
                <span className="text-neon">Unleash Your Potential</span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed mb-10">
              <p>
                I'm not here to sell you quick fixes or magic pills. I'm here to guide you through 
                a proven, science-backed transformation process that delivers real, lasting results.
              </p>
              <p>
                With over a decade of experience and hundreds of successful transformations, I've 
                developed a methodology that combines intelligent programming, nutritional precision, 
                and unwavering accountability.
              </p>
              <p>
                Your goals become my mission. Whether you're looking to build strength, lose fat, 
                or completely transform your physique, I'll be with you every step of the way.
              </p>
            </div>

            {/* Credentials grid */}
            <div className="grid grid-cols-2 gap-4">
              {credentials.map((cred, index) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 border-2 border-gray-800 bg-black/50 hover:border-neon transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center group-hover:bg-neon transition-colors duration-300">
                      <Icon className="w-5 h-5 text-neon group-hover:text-black transition-colors duration-300" />
                    </div>
                    <span className="font-mono text-sm font-bold text-gray-300 group-hover:text-neon transition-colors duration-300">
                      {cred.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
