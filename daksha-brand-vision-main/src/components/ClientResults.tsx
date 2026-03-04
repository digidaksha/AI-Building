
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const ClientResults = () => {
  const results = [
    {
      clientName: "Fintech Startup",
      result: "300% increase in qualified leads after brand repositioning",
      imageSrc: "/placeholder.svg",
      bgColor: "bg-gradient-to-br from-white to-innovation/10"
    },
    {
      clientName: "SaaS Platform",
      result: "Series A funding secured within 45 days of brand refresh",
      imageSrc: "/placeholder.svg",
      bgColor: "bg-gradient-to-br from-white to-clean"
    },
    {
      clientName: "Healthcare Innovation",
      result: "Featured in industry publications following narrative strategy",
      imageSrc: "/placeholder.svg",
      bgColor: "bg-gradient-to-br from-white to-innovation/10"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title">Client Results</h2>
          <p className="section-subtitle">
            Transformative outcomes for founders who partnered with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {results.map((result, index) => (
            <Card 
              key={index} 
              className={`border-0 shadow-md rounded-2xl hover:shadow-lg transition-all duration-300 overflow-hidden ${result.bgColor}`}
            >
              <CardContent className="p-0">
                <div className="aspect-video w-full bg-gradient-to-b from-transparent to-black/5">
                  <img
                    src={result.imageSrc}
                    alt={result.clientName}
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bebas mb-2">{result.clientName}</h3>
                  <p className="font-medium text-gray-800 mb-4">{result.result}</p>
                  <button className="flex items-center text-action font-medium group">
                    View Case Study
                    <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientResults;
