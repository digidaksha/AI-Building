import React from 'react';
import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';
import BenefitsList from '@/components/scholarship/BenefitsList';
import EligibilityCriteria from '@/components/scholarship/EligibilityCriteria';
import ScholarshipForm from '@/components/scholarship/ScholarshipForm';

const ScholarshipLanding = () => {
  return (
    <>
      <HeroSection 
        title="Brand Reboot Scholarship"
        subtitle="Get expert guidance to transform your brand presence and establish category leadership"
        ctaText="Apply Now"
        ctaLink="#application-form"
        backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80"
      />
      
      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="section-title">Why Apply?</h2>
              <p className="section-subtitle">
                The Brand Reboot Scholarship gives selected founders access to our premium brand strategy services at no cost, helping you establish a solid foundation for growth.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <BenefitsList />
              <EligibilityCriteria />
            </div>
          </div>
        </div>
      </section>

      <section id="application-form" className="section bg-clean">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Apply for the Brand Reboot Scholarship</h2>
              <p className="text-lg">
                Fill out the form below to be considered for our complimentary brand audit and strategy session.
              </p>
            </div>
            
            <ScholarshipForm />
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default ScholarshipLanding;
