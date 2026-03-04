import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, BookOpen, Layout, Shield, BarChart3, Sparkles } from 'lucide-react';

import HeroSection from '@/components/HeroSection';
import ServiceGrid from '@/components/ServiceGrid';
import ContactButton from '@/components/ContactButton';
import WhyDifferent from '@/components/WhyDifferent';
import BrandOsSystem from '@/components/BrandOsSystem';

const Index = () => {
  // Service items
  const services = [
    {
      title: "Strategy & Identity",
      description: "Transform your business vision into a cohesive brand strategy that resonates with your ideal clients.",
      icon: <Target size={36} />,
      link: "/services#strategy"
    },
    {
      title: "Founder-Led Storytelling",
      description: "Convert your unique journey into compelling narratives that establish you as a thought leader.",
      icon: <BookOpen size={36} />,
      link: "/services#storytelling"
    },
    {
      title: "Content Operations",
      description: "Implement scalable systems for content creation and distribution that amplify your brand message consistently.",
      icon: <Layout size={36} />,
      link: "/services#content"
    },
    {
      title: "Legal & IP Protection",
      description: "Safeguard your brand assets and intellectual property with comprehensive protection strategies.",
      icon: <Shield size={36} />,
      link: "/services#legal"
    },
    {
      title: "GTM Systems",
      description: "Develop efficient go-to-market strategies that align your positioning with market opportunities.",
      icon: <BarChart3 size={36} />,
      link: "/services#gtm"
    },
    {
      title: "Brand Voice Analyzer",
      description: "Coming soon: AI-powered analysis to ensure consistent messaging across all platforms.",
      icon: <Sparkles size={36} />,
      link: "/services#ai-analyzer",
      comingSoon: true
    }
  ];

  // Add scroll animation
  const animatedSectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Get all sections that should be animated
    const sections = document.querySelectorAll('.animate-on-scroll');
    sections.forEach(section => {
      animatedSectionsRef.current.push(section as HTMLElement);
      observer.observe(section);
    });

    return () => {
      animatedSectionsRef.current.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>
      <HeroSection 
        title="We build founder legacies. Not just brand kits."
        subhead="For founders building category-defining brands — not just logos."
        subtitle="Transform your business into a category-defining brand through our comprehensive Brand System Framework."
        ctaText="Book Your Brand Audit"
        ctaLink="/brand-audit"
        backgroundImage="/lovable-uploads/Banner-new.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center animate-on-scroll opacity-0">
            <h2 className="text-4xl md:text-5xl font-bebas mb-6">About Digi Daksha</h2>
            <p className="text-xl font-light mb-10">
              We're the strategic partner for founders who refuse to be forgotten. 
              Our integrated approach transforms visionary businesses into memorable, 
              influential brands that dominate their categories.
            </p>
            
            <Link to="/about" className="group inline-flex items-center text-power font-semibold hover:text-action transition-all duration-300">
              Learn Our Story 
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-2" size={18} />
            </Link>
          </div>
        </div>
      </section>
      
      <WhyDifferent />
      
      <ServiceGrid 
        heading="Our Services"
        subheading="Comprehensive brand solutions designed for founders who refuse to be forgotten"
        services={services}
      />
      
      <BrandOsSystem />
      
      <section className="bg-power text-white py-24">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll opacity-0">
            <h2 className="section-title">Not For Everyone. Perfect For the Right Few.</h2>
            <p className="text-xl mb-12">
              We only take on a limited number of founder-led brands each quarter. If you're serious about building something iconic—let's talk.
            </p>
            <Link to="/scholarship" className="btn-secondary group inline-flex items-center transform transition-all duration-300 hover:scale-105">
              Brand Reboot Scholarship
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default Index;
