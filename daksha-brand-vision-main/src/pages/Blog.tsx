import React from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';

const Blog = () => {
  const blogPosts = [
    {
      id: '1',
      title: 'The Digi Daksha Promise - Empower Your Brand Digitally',
      excerpt: 'Well, we\’re not just about profits, we\’re about making things better. Our mission is to elevate businesses and make a tangible impact—not just on the bottom line but on the way businesses operate, communicate, and grow.',
      date: 'March 15, 2024',
      readTime: '5 min read',
      category: 'Our Promise',
      pdfUrl: 'https://digidaksha.com/static/media/Dblog2.7d0bc36e2e2f85368f56.pdf#toolbar=0',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
    },
    {
      id: '2',
      title: '7 Reasons Why Digital Marketing is Important for Your Business',
      excerpt: 'Welcome to the wild world of digital marketing, where algorithms are your bestfriends, data is your crystal ball, and your target audience is just a click away.',
      date: 'February 28, 2024',
      readTime: '7 min read',
      category: 'Market Strategy',
      pdfUrl: 'https://digidaksha.com/static/media/Dblog1.3d7d9e9c51542da49a4c.pdf#toolbar=0',
      image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
    },
    {
      id: '3',
      title: 'Digital Marketing Fairy Tales vs Real Deals?',
      excerpt: 'Digital marketing—that magical unicorn you thought would solve all your business woes.',
      date: 'February 15, 2024',
      readTime: '6 min read',
      category: 'Market Strategy',
      pdfUrl: 'https://digidaksha.com/static/media/Blog3.d81063646594d4dade49.pdf#toolbar=0',
      image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
    }
  ];

  const categories = [
    'All', 'Brand Strategy', 'Brand Value', 'Market Strategy'
  ];

  return (
    <>
      <HeroSection 
        title="Insights & Perspectives"
        subtitle="Expert guidance and thought leadership to help you build a brand that stands the test of time"
        ctaText="Latest Articles"
        ctaLink="#blog-posts"
        backgroundImage="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80"
      />
      
      <section id="blog-posts" className="section bg-white">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between mb-12">
            <h2 className="text-4xl font-bebas mb-6 md:mb-0">Latest Articles</h2>
            
            <div className="flex overflow-x-auto pb-2 scrollbar-none">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 mr-2 whitespace-nowrap rounded-full transition-colors ${
                    index === 0 
                      ? 'bg-power text-white' 
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-clean rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-action font-semibold">{post.category}</span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={14} className="mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock size={14} className="mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <h3 className="text-3xl font-bebas mb-4 text-power">{post.title}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">{post.excerpt}</p>
                    <a 
                      href={post.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="inline-flex items-center text-action hover:text-power transition-colors font-semibold"
                    >
                      Read Full Article <ChevronRight size={16} className="ml-1" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      
      

      <ContactButton />
    </>
  );
};

export default Blog;
