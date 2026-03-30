import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ChevronLeft, User, Tag, Share2, Linkedin, Twitter } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { getBlogPostBySlug, getRelatedPosts, BlogPost } from '@/data/blogData';
import ContactButton from '@/components/ContactButton';

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const relatedPosts = slug ? getRelatedPosts(slug, 2) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-clean">
        <div className="text-center">
          <h1 className="text-4xl font-bebas mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Generate structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.metaDescription,
    "image": post.image,
    "datePublished": post.date,
    "dateModified": post.date,
    "author": {
      "@type": "Organization",
      "name": post.author.name
    },
    "publisher": {
      "@type": "Organization",
      "name": "DigiDaksha",
      "logo": {
        "@type": "ImageObject",
        "url": "https://digidaksha.com/lovable-uploads/d80c8165-2817-4c5f-89e4-a77be28d1507.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://digidaksha.com/blog/${post.slug}`
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = encodeURIComponent(post.title);

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <meta name="keywords" content={post.keywords.join(', ')} />
        
        {/* Open Graph */}
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://digidaksha.com/blog/${post.slug}`} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.metaTitle} />
        <meta name="twitter:description" content={post.metaDescription} />
        <meta name="twitter:image" content={post.image} />
        
        {/* Article specific */}
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author.name} />
        <meta property="article:section" content={post.category} />
        {post.keywords.map((keyword, i) => (
          <meta key={i} property="article:tag" content={keyword} />
        ))}
        
        {/* Canonical URL */}
        <link rel="canonical" href={`https://digidaksha.com/blog/${post.slug}`} />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-power text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <div className="container-wide relative z-10">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            data-testid="back-to-blog"
          >
            <ChevronLeft size={20} className="mr-1" />
            Back to Blog
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-action text-white px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bebas mb-6" data-testid="blog-title">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center">
                <User size={16} className="mr-2" />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            {/* Featured Image */}
            <div className="mb-12 -mt-24 relative z-20">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>

            {/* Article Body */}
            <div 
              className="prose prose-lg max-w-none prose-headings:font-bebas prose-headings:text-power prose-p:text-gray-700 prose-a:text-action prose-strong:text-power prose-li:text-gray-700"
              data-testid="blog-content"
            >
              {post.content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={index} className="text-3xl mt-12 mb-6">{paragraph.replace('## ', '')}</h2>;
                } else if (paragraph.startsWith('### ')) {
                  return <h3 key={index} className="text-2xl mt-8 mb-4">{paragraph.replace('### ', '')}</h3>;
                } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return <p key={index} className="font-semibold text-lg text-power my-4">{paragraph.replace(/\*\*/g, '')}</p>;
                } else if (paragraph.startsWith('- ')) {
                  return <li key={index} className="ml-6">{paragraph.replace('- ', '')}</li>;
                } else if (paragraph.match(/^\d+\.\s/)) {
                  return <li key={index} className="ml-6 list-decimal">{paragraph.replace(/^\d+\.\s/, '')}</li>;
                } else if (paragraph.startsWith('---')) {
                  return <hr key={index} className="my-12 border-gray-200" />;
                } else if (paragraph.startsWith('*') && paragraph.endsWith('*') && !paragraph.startsWith('**')) {
                  return <p key={index} className="italic text-gray-600 my-4">{paragraph.replace(/\*/g, '')}</p>;
                } else if (paragraph.trim()) {
                  return <p key={index} className="my-4">{paragraph}</p>;
                }
                return null;
              })}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center flex-wrap gap-2">
                <Tag size={18} className="text-gray-500 mr-2" />
                {post.keywords.map((keyword, index) => (
                  <span 
                    key={index}
                    className="bg-clean text-power px-3 py-1 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Share2 size={18} className="text-gray-500" />
                  <span className="text-gray-600 font-medium">Share this article:</span>
                </div>
                <div className="flex gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#1DA1F2] text-white rounded-full hover:opacity-90 transition-opacity"
                    data-testid="share-twitter"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#0077B5] text-white rounded-full hover:opacity-90 transition-opacity"
                    data-testid="share-linkedin"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-clean">
          <div className="container-wide">
            <h2 className="text-4xl font-bebas mb-8 text-center">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.slug}`}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  data-testid={`related-post-${relatedPost.id}`}
                >
                  <img
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <span className="text-action text-sm font-medium">{relatedPost.category}</span>
                    <h3 className="text-xl font-bebas mt-2 mb-3 text-power">{relatedPost.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{relatedPost.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-power text-white">
        <div className="container-wide text-center">
          <h2 className="text-4xl font-bebas mb-4">Ready to Transform Your Brand?</h2>
          <p className="text-xl mb-8 opacity-90">Let's discuss how we can help you achieve your branding goals.</p>
          <Link to="/brand-audit" className="btn-secondary" data-testid="cta-brand-audit">
            Book Your Brand Audit
          </Link>
        </div>
      </section>

      <ContactButton />
    </>
  );
};

export default BlogArticle;
