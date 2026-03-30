import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { submitFormData } from '@/lib/formHandler';

const Vision = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleWaitlistSubmit = async (e: React.FormEvent, toolName: string) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await submitFormData('waitlist', { email, tool: toolName });
      if (result.success) {
        setSubmitted(true);
        toast({
          title: "You're on the list!",
          description: "We'll notify you when early access is available.",
        });
        setEmail('');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const brandAuditParameters = [
    'Positioning distinctiveness',
    'Voice and tone originality',
    'AI-dependency markers in copy',
    'Visual identity differentiation',
    'Category sameness indicators',
    'Founder story integration',
    'And 6 more parameters'
  ];

  const brandOsOutputs = [
    'Brand positioning statement',
    'Voice and tone guidelines',
    'Messaging hierarchy',
    'Content pillars',
    'Founder story framework',
    'Competitive differentiation map'
  ];

  const earlyPartnerBenefits = [
    'Beta access to Brand Audit Tool and Brand OS before public launch',
    'Founder-tier pricing locked in for life',
    'Your brand\'s data shapes the product — you get direct input into development',
    'Priority support and dedicated strategy sessions'
  ];

  return (
    <>
      <Helmet>
        <title>The Future of Branding - DigiDaksha's Manifesto on AI, Distinctiveness & What Comes Next</title>
        <meta name="description" content="AI has given every brand access to the same quality of output. The brands that win from here aren't the ones with better prompts, but the ones with a real point of view." />
      </Helmet>

      <HeroSection 
        title="The Future of Branding Isn't More AI."
        subhead="It's Knowing When to Stop Using It."
        subtitle="AI has given every brand access to the same quality of output. The brands that win from here aren't the ones with better prompts — but the ones with a real point of view. Here's how we're building for that future."
        ctaText="Book Your Brand Audit"
        ctaLink="/brand-audit"
        backgroundClass="bg-power text-white"
      />

      {/* Section 1 - The Manifesto */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">What's Actually Happening to Branding Right Now</h2>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p>
                In 2024, having an AI-first brand strategy felt like a competitive advantage.
              </p>
              <p>
                In 2026, every founder has one. And they all sound the same.
              </p>
              <p>
                AI is extraordinary at synthesis — it reads everything that exists and produces an optimized version of it. Which means when 10,000 founders prompt ChatGPT to "write my brand strategy," they get 10,000 polished, well-structured, completely indistinguishable brand strategies.
              </p>
              <p>
                The problem isn't the tool. The problem is founders mistaking output for thinking.
              </p>
              
              <div className="my-12 p-8 bg-stability text-white rounded-2xl">
                <p className="text-xl md:text-2xl font-bebas text-center mb-0">
                  The brands that will define their categories in the next five years aren't the ones using AI better. They're the ones using it for what it's actually good at — execution — while keeping the thinking, the positioning, and the point of view firmly human.
                </p>
              </div>
              
              <p className="text-xl font-semibold text-power">
                That's the future we're building toward. And we're building tools to prove it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Brand Audit Tool */}
      <section className="py-24 bg-clean">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Search className="h-12 w-12 text-action" />
              <div>
                <h2 className="text-4xl font-bebas">Brand Audit Tool</h2>
                <span className="inline-block px-3 py-1 bg-action/20 text-action text-sm font-medium rounded-full">
                  Internal Use — Coming to Founders
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bebas mb-4">What it does:</h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We built a tool that does what we currently do manually for every client. It runs your brand through 12 distinctiveness parameters, checks for AI-dependency markers in your voice, positioning, visuals, and content — and gives you a single score that tells you exactly where you stand.
                  </p>
                  <p>
                    <strong>The Brand Distinctiveness Scorecard</strong> is the output. It shows you not just whether your brand is "good", but whether it's yours. Whether it sounds like you, or whether it sounds like the optimized average.
                  </p>
                  <p>
                    Right now, we run this audit manually for every founder we work with. The tool automates it. The standard is the same.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bebas mb-4">How it scores your brand across:</h3>
                <ul className="space-y-3">
                  {brandAuditParameters.map((param, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-action mr-3 flex-shrink-0" />
                      <span>{param}</span>
                    </li>
                  ))}
                </ul>

                {!submitted ? (
                  <form onSubmit={(e) => handleWaitlistSubmit(e, 'Brand Audit Tool')} className="mt-8">
                    <div className="flex gap-3">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                      />
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="btn-primary whitespace-nowrap"
                      >
                        {loading ? 'Joining...' : 'Get on the waitlist'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-8 p-4 bg-action/10 rounded-lg text-center">
                    <CheckCircle2 className="h-8 w-8 text-action mx-auto mb-2" />
                    <p className="font-semibold text-action">You're on the list!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - Brand OS Tool */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Layers className="h-12 w-12 text-action" />
              <div>
                <h2 className="text-4xl font-bebas">Brand OS</h2>
                <span className="inline-block px-3 py-1 bg-stability/20 text-stability text-sm font-medium rounded-full">
                  Internal Use — Coming to Founders in 2027
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bebas mb-4">What it does:</h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    It is for brands with no identity yet — Brand OS builds the system.
                  </p>
                  <p>
                    Give it context — your business model, your founder story, your competitors, your market, what you've tried before — and it generates a full brand identity framework built specifically around you. Not a template. Not a prompt output. A system that reflects what's genuinely different about your brand.
                  </p>
                  <p>
                    Think of it as a brand strategist available at any hour, already briefed on everything that matters about your business.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bebas mb-4">What Brand OS generates:</h3>
                <ul className="space-y-3">
                  {brandOsOutputs.map((output, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-action mr-3 flex-shrink-0" />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link to="/brand-audit" className="btn-primary">
                    Get on the waitlist
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 - Why We're Building This */}
      <section className="py-24 bg-clean">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title">Why We're Building These Tools</h2>
            <div className="text-lg text-gray-700 space-y-4">
              <p>
                Everything we build starts as something we do manually for our clients.
              </p>
              <p>
                When we systemize it into a product, founders who can't yet afford a full engagement get access to the same standard of thinking. That's the point.
              </p>
              <p className="font-semibold text-power">
                We're not building AI tools for the sake of AI. We're building tools that protect founders from the problem AI is creating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - Early Partner Benefits */}
      <section className="py-24 bg-stability text-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center mb-6">
                <Sparkles className="h-10 w-10 mr-3" />
                <h2 className="text-4xl font-bebas">Work With Us Now. Get Everything That Comes Next.</h2>
              </div>
              <p className="text-xl font-light mb-8">
                Founders who engage with DigiDaksha today are building their brand on the same framework that will power both tools. When they launch, your brand migrates seamlessly — and you get access before anyone else.
              </p>
              <Link to="/brand-audit" className="btn-secondary">
                Book Your Brand Audit
              </Link>
            </div>
            
            <div className="bg-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bebas mb-6">Early Partner Benefits</h3>
              <ul className="space-y-4">
                {earlyPartnerBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <span>{benefit}</span>
                  </li>
                ))}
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
