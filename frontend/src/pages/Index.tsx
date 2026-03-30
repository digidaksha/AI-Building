import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, BookOpen, Layout, Shield, BarChart3, Sparkles } from 'lucide-react';

import HeroSection from '@/components/HeroSection';
import ServiceGrid from '@/components/ServiceGrid';
import ContactButton from '@/components/ContactButton';
import WhyDifferent from '@/components/WhyDifferent';
import BrandOsSystem from '@/components/BrandOsSystem';
import ManifestoBlock from '@/components/ManifestoBlock';

const Index = () => {
  // Service items with new descriptions
  const services = [
    {
      title: "Strategy & Identity",
      description: "Your brand's point of view, voice, visual system, and positioning. Built around what makes you genuinely different, not what performs well on a template.",
      icon: <Target size={36} />,
      link: "/services#strategy"
    },
    {
      title: "Founder-Led Storytelling",
      description: "Your story is your sharpest competitive asset. We turn your founder journey into content that builds authority, attracts the right clients, and creates a brand only you can own.",
      icon: <BookOpen size={36} />,
      link: "/services#storytelling"
    },
    {
      title: "Content Operations",
      description: "A content system that runs without you burning out - structured, consistent, and always tied back to your positioning. Built for founders, not content teams.",
      icon: <Layout size={36} />,
      link: "/services#content"
    },
    {
      title: "Legal & IP Protection",
      description: "Your brand name, assets, and identity, protected before someone else claims them. We set this up so you're building on solid ground from day one.",
      icon: <Shield size={36} />,
      link: "/services#legal"
    },
    {
      title: "GTM Systems",
      description: "A go-to-market strategy that matches your positioning with the right channels, the right message, and the right timing. No generic funnels.",
      icon: <BarChart3 size={36} />,
      link: "/services#gtm"
    },
    {
      title: "Brand Voice Analyzer",
      description: "AI-powered analysis that checks your content for distinctiveness, flags AI-dependency patterns, and scores how differentiated your brand voice actually is across platforms.",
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
        title="AI gave every founder the same brand strategy."
        subhead="We give you a point of view."
        subtitle="AI gives you polished output. And it gave the same output to 200 other founders this week. We build the thinking, the positioning, the voice, the distinctiveness that makes your brand impossible to ignore — which the tools can't."
        ctaText="Book Your Brand Audit"
        ctaLink="/brand-audit"
        secondaryCta="See How It Works"
        secondaryCtaLink="/services"
        backgroundImage="/lovable-uploads/Banner-new.png"
      />
      
      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center animate-on-scroll opacity-0">
            <h2 className="text-4xl md:text-5xl font-bebas mb-6">We're the agency built for the AI branding problem.</h2>
            <div className="text-lg font-light mb-10 space-y-4 text-left">
              <p>
                Every founder is using AI now. The result? A sea of brands that look alike, sound alike, and position alike — as they're all prompting the same tools with the same briefs.
              </p>
              <p>
                DigiDaksha exists for the founders who've noticed this problem. We combine human strategy with AI-powered execution, so that your brand has something which most brands in 2026 don't — a genuine point of view.
              </p>
              <p>
                We work with a limited number of founders each quarter. When we take you on, we work like a co-founder, not an agency.
              </p>
            </div>
            
            <Link to="/about" className="group inline-flex items-center text-power font-semibold hover:text-action transition-all duration-300">
              Learn Our Story 
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-2" size={18} />
            </Link>
          </div>
        </div>
      </section>
      
      <WhyDifferent />
      
      {/* Manifesto Block - NEW SECTION */}
      <ManifestoBlock />
      
      <ServiceGrid 
        heading="Our Services"
        subheading="Built for founders who want to be remembered, not just ranked."
        services={services}
      />
      
      <BrandOsSystem />
      
      {/* Closing CTA Section */}
      <section className="bg-power text-white py-24">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll opacity-0">
            <h2 className="section-title">Not For Everyone. Perfect For the Right Few.</h2>
            <div className="text-xl mb-12 space-y-4">
              <p>
                We take on a limited number of founder-led brands each quarter. Not because we're precious about it — because the work requires genuine depth, and we'd rather do it properly for a few than superficially for many.
              </p>
              <p>
                If you're building something you actually believe in and want a brand that reflects that, let's talk.
              </p>
            </div>
            <Link to="/brand-audit" className="btn-secondary group inline-flex items-center transform transition-all duration-300 hover:scale-105">
              Book Your Brand Audit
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
