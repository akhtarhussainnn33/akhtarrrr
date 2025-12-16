import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Differentiators from './sections/Differentiators';
import TrainerProfile from './sections/TrainerProfile';
import TransformationGallery from './sections/TransformationGallery';
import Testimonials from './sections/Testimonials';
import ContactCTA from './sections/ContactCTA';
import Footer from './sections/Footer';

function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0A0A0A]">
      <Navigation />
      <Hero />
      <div id="services">
        <Services />
      </div>
      <Differentiators />
      <div id="about">
        <TrainerProfile />
      </div>
      <div id="transformations">
        <TransformationGallery />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <ContactCTA />
      <Footer />
    </div>
  );
}

export default Home;
