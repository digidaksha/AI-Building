import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Target, BookOpen, Layout, Shield, BarChart3, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';

const Services = () => {
  const location = useLocation();

  useEffect(() => {
    const { state } = location;
    if (state && state.scrollTo) {
      const element = document.getElementById(state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const services = [
    {
      id: 'strategy',
      title: 'Strategy & Identity',
      description: "Your brand's point of view, voice, visual system, and positioning. Built around what makes you genuinely different, not what performs well on a template.",
      icon: <Target size={48} className="text-action" />,
      features: [
        'Brand Strategy Development',
        'Visual Identity Systems',
        'Brand Architecture',
        'Positioning & Messaging',
        'Brand Guidelines'
      ],
      background: 'bg-clean',
      textColor: 'text-power',
    },
    {
      id: 'storytelling',
      title: 'Founder-Led Storytelling',
      description: "Your story is your sharpest competitive asset. We turn your founder journey into content that builds authority, attracts the right clients, and creates a brand only you can own.",
      icon: <BookOpen size={48} className="text-white" />,
      features: [
        'Founder Story Framework',
        'Personal Brand Alignment',
        'Thought Leadership Content',
        'Executive Presence Training',
        'Media Narrative Development'
      ],
      background: 'bg-power',
      textColor: 'text-white',
    },
    {
      id: 'content',
      title: 'Content Operations',
      description: "A content system that runs without you burning out - structured, consistent, and always tied back to your positioning. Built for founders, not content teams.",
      icon: <Layout size={48} className="text-action" />,
      features: [
        'Content Strategy',
        'Editorial Calendar Development',
        'Content Production Workflows',
        'Distribution Channel Strategy',
        'Content Performance Metrics'
      ],
      background: 'bg-clean',
      textColor: 'text-power',
    },
    {
      id: 'legal',
      title: 'Legal & IP Protection',
      description: "Your brand name, assets, and identity, protected before someone else claims them. We set this up so you're building on solid ground from day one.",
      icon: <Shield size={48} className="text-white" />,
      features: [
        'Trademark Registration',
        'Copyright Protection',
        'IP Strategy Development',
        'Brand Protection Plans',
        'Legal Documentation'
      ],
      background: 'bg-stability',
      textColor: 'text-white',
    },
    {
      id: 'gtm',
      title: 'GTM Systems',
      description: "A go-to-market strategy that matches your positioning with the right channels, the right message, and the right timing. No generic funnels.",
      icon: <BarChart3 size={48} className="text-action" />,
      features: [
        'Go-to-Market Planning',
        'Launch Strategy',
        'Channel Partner Development',
        'Market Entry Analysis',
        'Growth Metrics Framework'
      ],
      background: 'bg-clean',
      textColor: 'text-power',
    },
    {
      id: 'ai-analyzer',
      title: 'Brand Voice Analyzer',
      description: "AI-powered analysis that checks your content for distinctiveness, flags AI-dependency patterns, and scores how differentiated your brand voice actually is across platforms.",
      icon: <Sparkles size={48} className="text-white" />,
      features: [
        'Voice Consistency Analysis',
        'Tone & Style Recommendations',
        'AI-Dependency Pattern Detection',
        'Competitor Differentiation Metrics',
        'Distinctiveness Scoring'
      ],
      background: 'bg-action',
      textColor: 'text-white',
      comingSoon: true
    }
  ];

  return (
    <>
      <HeroSection 
        title="Our Services"
        subtitle="Built for founders who want to be remembered, not just ranked."
        ctaText="Book Your Brand Audit"
        ctaLink="/brand-audit"
        backgroundImage="https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&q=80"
      />

      {services.map((service, index) => (
        <section 
          key={service.id}
          id={service.id}
          className={`py-24 ${service.background} ${service.textColor}`}
        >
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="mb-6">
                  {service.icon}
                  {service.comingSoon && (
                    <span className="inline-flex items-center ml-3 px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white">
                      Coming Soon
                    </span>
                  )}
                </div>
                <h2 className="text-4xl md:text-5xl font-bebas mb-6">{service.title}</h2>
                <p className="text-xl mb-8">{service.description}</p>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <ArrowRight className="mr-3" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {!service.comingSoon && (
                  <Link 
                    to="/contact" 
                    className={service.background === 'bg-clean' ? 'btn-primary' : 'btn-secondary'}
                  >
                    Discuss Your Project
                  </Link>
                )}
                {service.comingSoon && (
                  <Link 
                    to="/future-of-branding" 
                    className="btn-secondary"
                  >
                    Learn About Our Vision
                  </Link>
                )}
              </div>
              
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} flex justify-center`}>
                <div className={`h-72 w-72 md:h-96 md:w-96 rounded-full ${service.background === 'bg-clean' ? 'bg-innovation/20' : 'bg-white/10'} flex items-center justify-center`}>
                  <div className={`h-48 w-48 md:h-64 md:w-64 rounded-full ${service.background === 'bg-clean' ? 'bg-innovation/40' : 'bg-white/20'} flex items-center justify-center`}>
                    {React.cloneElement(service.icon, { size: 64 })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-power text-white py-24">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title">Ready To Transform Your Brand?</h2>
            <p className="text-xl mb-12">
              Book a complimentary brand audit and discover how we can elevate your business to become the definitive voice in your industry.
            </p>
            <Link to="/brand-audit" className="btn-secondary">
              Book Your Brand Audit
            </Link>
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default Services;
