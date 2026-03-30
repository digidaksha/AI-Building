import React from 'react';
import { BrainCircuit, Layers, GitCompare } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const WhyDifferent = () => {
  const differentiators = [
    {
      title: "Founder-Led",
      description: "We're not consultants who study founders from a distance. We are founders, building DigiDaksha. When we talk about positioning pressure, early-stage chaos, or the difficulty of standing out with a small team, we're talking from the same seat you're in.",
      icon: <GitCompare className="h-12 w-12 text-action mb-4" />
    },
    {
      title: "Thinking-First",
      description: "AI is incredible at synthesis. It learns from everything that exists and produces an optimised average. Optimised average = sounds like 400 other brands. We use AI for execution (the research, the copy, the speed). The strategy, the positioning, the point of view? That's still human. Yours and ours.",
      icon: <BrainCircuit className="h-12 w-12 text-action mb-4" />
    },
    {
      title: "System Thinking",
      description: "We don't do one-off projects. We build interconnected brand systems (strategy, content, legal, go-to-market) that evolve with your business. Everything connects. Nothing gets rebuilt from scratch six months later.",
      icon: <Layers className="h-12 w-12 text-action mb-4" />
    }
  ];

  return (
    <section className="py-24 bg-clean">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title">Why We're Different</h2>
          <p className="section-subtitle">
            The branding industry is full of AI-first agencies. We're a thinking-first agency that uses AI to execute.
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
