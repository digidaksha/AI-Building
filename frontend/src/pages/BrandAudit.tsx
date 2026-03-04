
import React, { useState } from 'react';
import { CheckCircle2, FileCheck, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';
import { Card, CardContent } from "@/components/ui/card";
import { submitFormData } from '@/lib/formHandler';

const BrandAudit = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    industryFocus: '',
    currentChallenges: '',
    goals: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Use our submitFormData function
      const result = await submitFormData('brand-audit', formData, 'info@digidaksha.com');
      
      if (result.success) {
        setSubmitted(true);
        toast({
          title: "Application Received!",
          description: "We'll review your information and contact you soon.",
        });
        sonnerToast.success("Application received successfully!");
      } else {
        toast({
          title: "Submission Failed",
          description: result.message || "Please try again or contact us directly.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "There was a problem submitting your form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    {
      icon: <FileCheck className="h-8 w-8 text-action" />,
      title: "Brand System Audit",
      description: "We'll analyze your current brand assets, messaging consistency, and market positioning."
    },
    {
      icon: <Award className="h-8 w-8 text-action" />,
      title: "Strategic Recommendations",
      description: "Receive actionable insights to elevate your brand and stand out in your category."
    },
    {
      icon: <ChevronRight className="h-8 w-8 text-action" />,
      title: "Next Steps Roadmap",
      description: "Get a clear pathway to transform your brand from where it is to where it needs to be."
    }
  ];

  return (
    <>
      <HeroSection 
        title="Let us audit your brand systems for chaos and clarity"
        subtitle="Get expert guidance to transform your brand presence and establish category leadership"
        ctaText="Apply Now"
        ctaLink="#application-form"
        backgroundClass="bg-stability text-white"
      />

      <section className="section bg-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="section-title">What You'll Receive</h2>
              <p className="section-subtitle">
                Our complimentary brand audit gives founders valuable insights into their current brand positioning and path forward
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border-0 shadow-md rounded-2xl hover:shadow-lg transition-duration-300">
                  <CardContent className="p-8">
                    <div className="mb-4">
                      {benefit.icon}
                    </div>
                    <h3 className="text-2xl font-bebas mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="application-form" className="section bg-clean">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Apply for Your Brand Audit</h2>
              <p className="text-lg">
                Fill out the form below to schedule your complimentary brand audit session.
              </p>
            </div>
            
            {submitted ? (
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <CheckCircle2 className="text-action mx-auto mb-4" size={64} />
                <h3 className="text-2xl font-bebas mb-2">Application Received!</h3>
                <p className="mb-6">
                  Thank you for applying for our Brand Audit. Our team will review your application and contact you within 2 business days.
                </p>
                <Link to="/" className="btn-primary">
                  Return to Home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 font-medium">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block mb-2 font-medium">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="company" className="block mb-2 font-medium">
                      Company Name *
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="website" className="block mb-2 font-medium">
                      Website URL
                    </label>
                    <input
                      id="website"
                      name="website"
                      type="url"
                      value={formData.website}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="industryFocus" className="block mb-2 font-medium">
                    Industry Focus *
                  </label>
                  <select
                    id="industryFocus"
                    name="industryFocus"
                    required
                    value={formData.industryFocus}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                  >
                    <option value="">Select Industry</option>
                    <option value="Technology">Technology</option>
                    <option value="Finance">Finance</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="currentChallenges" className="block mb-2 font-medium">
                    Current Brand Challenges *
                  </label>
                  <textarea
                    id="currentChallenges"
                    name="currentChallenges"
                    rows={4}
                    required
                    value={formData.currentChallenges}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    placeholder="Describe the key challenges you're facing with your brand..."
                  ></textarea>
                </div>
                
                <div className="mb-8">
                  <label htmlFor="goals" className="block mb-2 font-medium">
                    Brand Goals for Next 12 Months
                  </label>
                  <textarea
                    id="goals"
                    name="goals"
                    rows={4}
                    value={formData.goals}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-action"
                    placeholder="What do you hope to achieve with your brand in the coming year?"
                  ></textarea>
                </div>
                
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary min-w-[200px]"
                  >
                    {loading ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <p className="mt-4 text-sm text-gray-500">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default BrandAudit;
