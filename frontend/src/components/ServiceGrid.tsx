import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // <- Add this import
import { Badge } from "@/components/ui/badge";

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  comingSoon?: boolean;
}

interface ServiceGridProps {
  heading: string;
  subheading: string;
  services: Service[];
}

const ServiceGrid: React.FC<ServiceGridProps> = ({ heading, subheading, services }) => {
  const headingRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (headingRef.current) observer.observe(headingRef.current);
    if (servicesRef.current) observer.observe(servicesRef.current);

    return () => {
      if (headingRef.current) observer.unobserve(headingRef.current);
      if (servicesRef.current) observer.unobserve(servicesRef.current);
    };
  }, []);

  return (
    <section className="section bg-white">
      <div className="container-wide">
        <div ref={headingRef} className="text-center max-w-4xl mx-auto mb-16 opacity-0">
          <h2 className="section-title">{heading}</h2>
          <p className="section-subtitle">{subheading}</p>
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 opacity-0">
          {services.map((service, index) => (
            <Link // <- Changed to Link
              to={service.link} // <- Changed to to={service.link}
              key={index}
              className="bg-clean p-8 rounded-2xl transition-all duration-300 hover:shadow-lg group relative" // Removed cursor-pointer
              style={{ transitionDelay: `${0.1 * index}s` }}
            >
              <div className="mb-5 text-action">{service.icon}</div>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-2xl font-bebas">{service.title}</h3>
                {service.comingSoon && (
                  <Badge variant="outline" className="bg-action/10 text-action border-action/20">
                    Coming Soon
                  </Badge>
                )}
              </div>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <span className="font-semibold text-power flex items-center group"> {/* Changed to span */}
                Learn More 
                <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" size={18} />
              </span> {/* Changed to span */}
            </Link> // <- Changed to Link
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
