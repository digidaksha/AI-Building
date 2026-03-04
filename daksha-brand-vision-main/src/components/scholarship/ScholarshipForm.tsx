
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitFormData } from '@/lib/formHandler';

const ScholarshipForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    foundedYear: '',
    industryFocus: '',
    currentChallenges: '',
    goals: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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
      const result = await submitFormData(
        'scholarship_application', 
        formData, 
        'info@digidaksha.com'
      );
      
      if (result.success) {
        setSubmitted(true);
        toast({
          title: "Application submitted!",
          description: "We'll review your scholarship application and get back to you soon.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Submission failed",
          description: result.message || "There was a problem submitting your application. Please try again.",
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        variant: "destructive",
        title: "Submission error",
        description: "An unexpected error occurred. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <CheckCircle2 className="text-action mx-auto mb-4" size={64} />
        <h3 className="text-2xl font-bebas mb-2">Application Received!</h3>
        <p className="mb-6">
          Thank you for applying to our Brand Reboot Scholarship. Our team will review your application and get back to you within 2-3 business days.
        </p>
        <Link to="/" className="btn-primary">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow">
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
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="foundedYear" className="block mb-2 font-medium">
            Year Founded
          </label>
          <input
            id="foundedYear"
            name="foundedYear"
            type="text"
            value={formData.foundedYear}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
          />
        </div>
        
        <div>
          <label htmlFor="industryFocus" className="block mb-2 font-medium">
            Industry Focus *
          </label>
          <select
            id="industryFocus"
            name="industryFocus"
            required
            value={formData.industryFocus}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-action"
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
  );
};

export default ScholarshipForm;
