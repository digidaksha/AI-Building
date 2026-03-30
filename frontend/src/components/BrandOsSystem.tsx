import React from 'react';
import { Braces, Workflow, Rocket } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const BrandOsSystem = () => {
  const sprints = [
    {
      number: "01",
      title: "Reboot",
      description: "Diagnose what's generic. Audit your current brand, positioning, and voice. Find your real point of difference.",
      icon: <Braces className="h-12 w-12 text-action mb-4" />,
      bgColor: "bg-gradient-to-br from-white to-innovation/10"
    },
    {
      number: "02",
      title: "Systemize",
      description: "Build the operating layer. Content systems, legal setup, brand voice guidelines, and AI-usage rules that keep your brand consistent and distinctive.",
      icon: <Workflow className="h-12 w-12 text-action mb-4" />,
      bgColor: "bg-gradient-to-br from-white to-clean"
    },
    {
      number: "03",
      title: "Scale",
      description: "Go to market with precision. Partnerships, PR, funnel, and monetization strategy, all aligned to the positioning we built in Sprint 01.",
      icon: <Rocket className="h-12 w-12 text-action mb-4" />,
      bgColor: "bg-gradient-to-br from-white to-innovation/10"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Unique System</h2>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bebas mb-4 text-action">Introducing: The Brand OS Model™</h3>
            <p className="section-subtitle">
              A proprietary framework designed for founders who are serious about distinctiveness.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {sprints.map((sprint, index) => (
            <Card 
              key={index} 
              className={`border-0 shadow-md rounded-2xl hover:shadow-lg transition-all duration-300 overflow-hidden ${sprint.bgColor}`}
            >
              <CardContent className="p-8 text-center">
                <div className="flex justify-center">{sprint.icon}</div>
                <div className="inline-block px-4 py-1 bg-action/10 rounded-full text-action font-bold mb-3">
                  Sprint {sprint.number}
                </div>
                <h3 className="text-2xl font-bebas mb-2">{sprint.title}</h3>
                <p className="text-gray-600">{sprint.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-xl font-bebas tracking-wide text-power">
            It's not a retainer. It's a growth system built around your point of view.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandOsSystem;
