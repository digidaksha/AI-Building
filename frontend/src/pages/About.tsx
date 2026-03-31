
import React from 'react';
import { Clock, Globe, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';

const About = () => {
  const values = [
    {
      icon: <Clock size={48} className="text-action" />,
      title: "Vision-First Approach",
      description: "We believe that powerful brands start with a clear vision. We dig deep to understand your 'why' before crafting your 'how'."
    },
    {
      icon: <Globe size={48} className="text-action" />,
      title: "Founder Legacy",
      description: "Your personal story and vision are integral to your brand. We position founders as the driving force behind category-defining companies."
    },
    {
      icon: <Lightbulb size={48} className="text-action" />,
      title: "Systematic Excellence",
      description: "Great brands aren't accidents. We build systematic frameworks that ensure consistency, scalability, and long-term impact."
    }
  ];
  
  const team = [
    {
      name: "Ravinder Reddy Palla",
      title: "Founder & Brand Strategist",
      bio: "Visionary, strategist, digital guru. Ravinder isn't just at the helm of our ship; he's the compass guiding us through the digital seas. His foresight has propelled countless brands into the spotlight.",
      image: "/lovable-uploads/new-ravinder.png",
      imagePosition: "center top"
    },
    {
      name: "Shyni Bodda",
      title: "Co-Founder & Creative Director",
      bio: "Visionary, strategist, digital guru. Ravinder isn't just at the helm of our ship; he's the compass guiding us through the digital seas. His foresight has propelled countless brands into the spotlight.",
      image: "/lovable-uploads/new-shyni.png",
      imagePosition: "center 45%"
    }
  ];

  return (
    <>
      <HeroSection 
        title="About Digi Daksha"
        subtitle="On a mission to transform visionary businesses into category-defining brands"
        ctaText="Meet Our Team"
        ctaLink="#team"
        backgroundImage="https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&q=80"
      />

      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="section-title">Our Mission</h2>
              <p className="text-xl">
                Digi Daksha exists to transform visionary founder-led businesses into category-defining brands through holistic brand systems that elevate, protect, and scale your unique value proposition.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-6">{value.icon}</div>
                  <h3 className="text-2xl font-bebas mb-4">{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-stability text-white py-32">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title">Why Digi Daksha?</h2>
            <p className="text-xl mb-8">
              In a world of fragmented brand services, Digi Daksha offers a comprehensive approach that integrates strategy, storytelling, and systems under one roof.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              <div className="bg-white/10 p-8 rounded-lg">
                <h3 className="text-2xl font-bebas mb-4">The Old Approach</h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-white/20">✕</span>
                    <span>Fragmented services across multiple vendors</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-white/20">✕</span>
                    <span>Generic templates and cookie-cutter solutions</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-white/20">✕</span>
                    <span>Focus on visuals without strategic foundation</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-white/20">✕</span>
                    <span>Disconnected from business objectives</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 p-8 rounded-lg">
                <h3 className="text-2xl font-bebas mb-4">The Digi Daksha Way</h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-innovation/50">✓</span>
                    <span>Integrated brand system under one strategic vision</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-innovation/50">✓</span>
                    <span>Custom solutions built around founder vision</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-innovation/50">✓</span>
                    <span>Strategy-first approach to ensure long-term impact</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-5 h-5 mr-3 text-center rounded-full bg-innovation/50">✓</span>
                    <span>Directly aligned with growth and market objectives</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="section bg-clean">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="section-title">Our Leadership</h2>
            <p className="section-subtitle">Meet the minds behind Digi Daksha</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-80 object-cover"
                  style={{ objectPosition: member.imagePosition }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bebas mb-1">{member.name}</h3>
                  <p className="text-action mb-4">{member.title}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-power text-white py-24">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title">Partner With Us</h2>
            <p className="text-xl mb-12">
              Ready to transform your brand? Let's start with understanding your vision and goals through a complimentary brand audit.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/scholarship" className="btn-secondary">
                Book Your Brand Audit
              </Link>
              <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-power">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default About;
