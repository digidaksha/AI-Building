
import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Sparkles, Lock, BarChart3, LayoutGrid } from 'lucide-react';

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';
import { Card, CardContent } from "@/components/ui/card";

const Vision = () => {
  const futureTools = [
    {
      name: "IP Vault",
      description: "Secure digital management of brand assets with blockchain verification and permissions management.",
      icon: <Lock className="h-10 w-10 text-action mb-4" />,
      year: "2026"
    },
    {
      name: "GTM Engine",
      description: "AI-powered go-to-market planning tool that optimizes launch strategies based on market data.",
      icon: <BarChart3 className="h-10 w-10 text-action mb-4" />,
      year: "2026"
    },
    {
      name: "BrandOps Suite",
      description: "Comprehensive brand operations platform integrating content creation, management, and analytics.",
      icon: <LayoutGrid className="h-10 w-10 text-action mb-4" />,
      year: "2027" 
    }
  ];

  return (
    <>
      <HeroSection 
        title="The Future of Brand Building"
        subtitle="Our vision for becoming the leading AI-first Brand Operating System by 2027"
        ctaText="Book Your Brand Audit"
        ctaLink="/brand-audit"
        backgroundClass="bg-power text-white"
      />

      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="section-title">Our 2027 Vision</h2>
              <p className="text-xl font-light mb-8">
                Digi Daksha is evolving from a strategic branding agency into the world's first 
                comprehensive Brand Operating System, powered by AI and designed for ambitious founders.
              </p>
              <div className="flex justify-center">
                <div className="inline-flex items-center justify-center p-2 bg-innovation/20 rounded-full">
                  <Sparkles className="h-6 w-6 text-action" />
                </div>
              </div>
            </div>

            <div className="space-y-12 mt-16">
              <div>
                <h3 className="text-2xl font-bebas mb-4">The Brand OS Revolution</h3>
                <p className="text-gray-700 mb-6">
                  By 2027, we envision a world where brands are not just managed, but operate as 
                  cohesive systems that continuously evolve and improve through AI-driven insights.
                </p>
                <p className="text-gray-700">
                  Our Brand OS will integrate strategy, storytelling, content operations, legal protection, 
                  and go-to-market systems into a single, intelligent platform that grows with your business.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bebas mb-4">AI-First Approach</h3>
                <p className="text-gray-700">
                  While others are retrofitting AI into existing processes, we're building our entire 
                  system around artificial intelligence from the ground up. This enables unprecedented 
                  insights, automation, and personalization that traditional branding services cannot match.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-clean">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="section-title">Future Tools & Platforms</h2>
            <p className="section-subtitle">
              Our roadmap of innovative solutions coming in 2026-2027
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {futureTools.map((tool, index) => (
              <Card key={index} className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center mb-6">
                    {tool.icon}
                  </div>
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-action/10 text-action text-xs font-medium rounded-full">
                      {tool.year}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bebas mb-3">{tool.name}</h3>
                  <p className="text-gray-600">{tool.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-stability text-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center mb-6">
                <Layers className="h-10 w-10 mr-3" />
                <h2 className="text-4xl font-bebas">Partner With Us Early</h2>
              </div>
              <p className="text-xl font-light mb-8">
                Clients who work with us today will gain privileged access to our upcoming tools 
                and platforms before they're available to the general market.
              </p>
              <p className="mb-8">
                By allowing us to build your brand system now, you'll be perfectly positioned to 
                seamlessly integrate with our Brand OS when it launches, giving you a significant 
                competitive advantage.
              </p>
              <Link to="/brand-audit" className="btn-secondary">
                Book Your Brand Audit
              </Link>
            </div>
            
            <div className="bg-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bebas mb-6">Early Partner Benefits</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Beta access to all new AI tools and platforms</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Founder-tier pricing locked in for life</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Direct input into product development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Priority support and dedicated strategy sessions</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>Seamless migration to new platforms at no extra cost</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default Vision;
