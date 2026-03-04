import React from 'react';
import { MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '@/components/HeroSection';
import ContactMethods from '@/components/contact/ContactMethods';
import CalendlyEmbed from '@/components/CalendlyEmbed'; // ADDED!

const Contact = () => {
  return (
    <>
      <HeroSection 
        title="Contact Us"
        subtitle="Get in touch with our team to discuss how we can transform your brand"
        ctaText="Schedule a Call"
        ctaLink="#contact-form"
        backgroundImage="https://images.unsplash.com/photo-1439337153520-7082a56a81f4?auto=format&fit=crop&q=80"
      />

      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-5xl mx-auto">
            <ContactMethods />
            
            <div id="contact-form" className="bg-clean rounded-lg p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-2">
                  <h2 className="text-4xl font-bebas mb-4">Let's Start a Conversation</h2>
                  <p className="mb-6">
                    Whether you're ready to transform your brand or just have questions, we're here to help.
                  </p>
                  
                  <div className="mb-8">
                    <h3 className="text-xl font-bebas mb-3">Office Hours</h3>
                    <p className="text-gray-600">Monday – Friday: 9AM – 5PM EST</p>
                    <p className="text-gray-600">Saturday – Sunday: Closed</p>
                  </div>
                  
                  <div>
                    <Link to="/brand-audit" className="flex items-center text-action font-medium group">
                      <MessageSquare className="mr-2" size={18} />
                      Book a Brand Audit
                      <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
                
                <div className="lg:col-span-5"> {/* Changed from 3 to 5 */}
                    <CalendlyEmbed url="https://calendly.com/digidaksha-info/30min" /> {/* Add this line here! */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="bg-stability text-white py-16">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bebas mb-6">Ready for a Brand Transformation?</h2>
            <p className="mb-8">
              Take the first step toward building a brand that truly represents your vision and connects with your audience.
            </p>
            <Link to="/brand-audit" className="btn-secondary transform transition-all duration-300 hover:scale-105">
              Book Your Brand Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
