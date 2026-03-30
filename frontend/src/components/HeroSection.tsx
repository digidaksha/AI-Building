import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundClass?: string;
  subhead?: string;
  backgroundImage?: string;
  secondaryCta?: string;
  secondaryCtaLink?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundClass = 'bg-power',
  subhead,
  backgroundImage,
  secondaryCta,
  secondaryCtaLink
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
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

    if (titleRef.current) observer.observe(titleRef.current);
    if (subtitleRef.current) observer.observe(subtitleRef.current);
    if (ctaRef.current) observer.observe(ctaRef.current);
    if (subheadRef.current) observer.observe(subheadRef.current);

    return () => {
      if (titleRef.current) observer.unobserve(titleRef.current);
      if (subtitleRef.current) observer.unobserve(subtitleRef.current);
      if (ctaRef.current) observer.unobserve(ctaRef.current);
      if (subheadRef.current) observer.unobserve(subheadRef.current);
    };
  }, []);

  return (
    <section 
      className="min-h-[85vh] flex items-center py-24 relative overflow-hidden" 
      style={{
        backgroundImage: backgroundImage ? `url('${backgroundImage}')` : `url('/lovable-uploads/fae57741-42e9-4122-bb84-967bc5d82f47.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="container-wide relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h1 
            ref={titleRef} 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bebas tracking-wider mb-4 opacity-0 text-white" 
            style={{
              textShadow: '0 0 15px rgba(30, 174, 219, 0.7)',
              transitionDelay: '0.2s'
            }}
            data-testid="hero-title"
          >
            {title}
          </h1>
          
          {subhead && (
            <p 
              ref={subheadRef} 
              className="text-2xl md:text-4xl font-bebas mb-6 opacity-0 text-action" 
              style={{
                textShadow: '0 0 8px rgba(0, 0, 0, 0.9)',
                transitionDelay: '0.3s'
              }}
              data-testid="hero-subhead"
            >
              {subhead}
            </p>
          )}
          
          <p 
            ref={subtitleRef} 
            className="text-lg md:text-xl font-montserrat font-light max-w-3xl mx-auto mb-12 opacity-0 text-[#F6F6F7]" 
            style={{
              textShadow: '0 0 8px rgba(0, 0, 0, 0.9)',
              transitionDelay: '0.4s'
            }}
            data-testid="hero-subtitle"
          >
            {subtitle}
          </p>
          
          <div 
            ref={ctaRef} 
            className="opacity-0 flex flex-col sm:flex-row gap-4 justify-center items-center" 
            style={{ transitionDelay: '0.6s' }}
          >
            {ctaLink.startsWith('#') ? (
              <a 
                href={ctaLink} 
                className="btn-primary group bg-action hover:bg-action/90 transform transition-all duration-300 hover:scale-105"
                data-testid="hero-cta-primary"
              >
                {ctaText}
                <ArrowRight className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2" size={18} />
              </a>
            ) : (
              <Link 
                to={ctaLink} 
                className="btn-primary group bg-action hover:bg-action/90 transform transition-all duration-300 hover:scale-105"
                data-testid="hero-cta-primary"
              >
                {ctaText}
                <ArrowRight className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2" size={18} />
              </Link>
            )}
            
            {secondaryCta && secondaryCtaLink && (
              <Link 
                to={secondaryCtaLink} 
                className="btn-secondary group transform transition-all duration-300 hover:scale-105"
                data-testid="hero-cta-secondary"
              >
                {secondaryCta}
                <ArrowRight className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2" size={18} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
