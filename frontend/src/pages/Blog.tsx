import React, { useState } from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/HeroSection';
import ContactButton from '@/components/ContactButton';
import { blogPosts } from '@/data/blogData';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(blogPosts.map(post => post.category)))];

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  // Structured data for blog listing
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "DigiDaksha Blog",
    "description": "Expert guidance and thought leadership on brand strategy, digital marketing, and business growth.",
    "url": "https://digidaksha.com/blog",
    "publisher": {
      "@type": "Organization",
      "name": "DigiDaksha",
      "logo": {
        "@type": "ImageObject",
        "url": "https://digidaksha.com/lovable-uploads/d80c8165-2817-4c5f-89e4-a77be28d1507.png"
      }
    },
    "blogPost": blogPosts.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "url": `https://digidaksha.com/blog/${post.slug}`,
      "datePublished": post.date,
      "image": post.image
    }))
  };

  return (
    <>
      <Helmet>
        <title>Blog - Digital Marketing & Brand Strategy Insights | DigiDaksha</title>
        <meta name="description" content="Expert insights on digital marketing, brand strategy, and business growth. Read our latest articles and stay ahead of industry trends." />
        <meta name="keywords" content="digital marketing blog, brand strategy insights, marketing tips, business growth, branding articles" />
        
        <meta property="og:title" content="DigiDaksha Blog - Digital Marketing & Brand Strategy Insights" />
        <meta property="og:description" content="Expert insights on digital marketing, brand strategy, and business growth." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://digidaksha.com/blog" />
        
        <link rel="canonical" href="https://digidaksha.com/blog" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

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
            
            <div className="flex overflow-x-auto pb-2 scrollbar-none gap-2">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 whitespace-nowrap rounded-full transition-colors ${
                    activeCategory === category 
                      ? 'bg-power text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                  data-testid={`category-${category.toLowerCase().replace(' ', '-')}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            {filteredPosts.map((post) => (
              <article 
                key={post.id} 
                className="bg-clean rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg"
                data-testid={`blog-post-${post.id}`}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <Link to={`/blog/${post.slug}`}>
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 md:h-full object-cover hover:opacity-90 transition-opacity"
                      />
                    </Link>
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
                    <Link to={`/blog/${post.slug}`}>
                      <h3 className="text-3xl font-bebas mb-4 text-power hover:text-action transition-colors">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 mb-6 line-clamp-3">{post.excerpt}</p>
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center text-action hover:text-power transition-colors font-semibold"
                      data-testid={`read-more-${post.id}`}
                    >
                      Read Full Article <ChevronRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default Blog;
