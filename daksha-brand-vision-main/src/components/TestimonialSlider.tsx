
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company?: string;
  image?: string;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
  const [current, setCurrent] = useState(0);
  const length = testimonials.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);
    return () => clearInterval(interval);
  }, [current]);

  if (!Array.isArray(testimonials) || testimonials.length <= 0) {
    return null;
  }

  return (
    <section className="section bg-stability text-white py-20">
      <div className="container-wide">
        <div className="relative max-w-5xl mx-auto">
          <div className="absolute -top-10 left-0 text-innovation opacity-70">
            <Quote size={80} />
          </div>

          <div className="relative z-10">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`${
                  index === current
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 absolute translate-x-20'
                } transition-all duration-700 ease-in-out py-8`}
              >
                {index === current && (
                  <div className="text-center py-8">
                    <blockquote className="text-2xl md:text-3xl font-light italic mb-8 max-w-4xl mx-auto">
                      {testimonial.quote}
                    </blockquote>
                    <div className="flex flex-col items-center justify-center">
                      {testimonial.image && (
                        <img
                          src={testimonial.image}
                          alt={testimonial.author}
                          className="w-16 h-16 rounded-full object-cover mb-4"
                        />
                      )}
                      <div>
                        <p className="font-bebas text-xl tracking-wide">{testimonial.author}</p>
                        <p className="text-innovation text-sm">
                          {testimonial.title}
                          {testimonial.company && `, ${testimonial.company}`}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {length > 1 && (
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all ${
                  index === current ? 'w-8 bg-innovation' : 'w-2 bg-white/30'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
