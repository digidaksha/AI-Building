
import React from 'react';
import { BrainCircuit, Layers, GitCompare } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const WhyDifferent = () => {
  const differentiators = [
    {
      title: "Founder-Led",
      description: "We understand the unique challenges founders face because we've been there. Our strategies are crafted for the ambitious visionaries who are reshaping industries.",
      icon: <GitCompare className="h-12 w-12 text-action mb-4" />
    },
    {
      title: "AI-First",
      description: "While others are catching up, we're pioneering AI integration in brand development. Our tools analyze, optimize, and amplify your brand presence with unparalleled precision.",
      icon: <BrainCircuit className="h-12 w-12 text-action mb-4" />
    },
    {
      title: "System Thinking",
      description: "We don't do one-off projects. We build interconnected brand systems that evolve with your business, ensuring consistent excellence across all touchpoints.",
      icon: <Layers className="h-12 w-12 text-action mb-4" />
    }
  ];

  return (
    <section className="py-24 bg-clean">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title">Why We're Different</h2>
          <p className="section-subtitle">
            Our approach redefines what brand development means for ambitious founders
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 h-full"
            >
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                {item.icon}
                <h3 className="text-2xl font-bebas mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyDifferent;
