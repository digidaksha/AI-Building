
import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ContactButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div 
      className={`fixed bottom-8 right-8 z-40 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl p-6 mb-4 max-w-xs"
          >
            <h4 className="font-bebas text-xl mb-2">Ready to transform your brand?</h4>
            <p className="text-sm text-gray-600 mb-4">Let's discuss how we can help you build your founder legacy.</p>
            <div className="space-y-2">
              <Link 
                to="/contact" 
                className="btn-primary w-full text-center block"
              >
                Contact Us
              </Link>
              <Link 
                to="/brand-audit" 
                className="btn-outline w-full text-center block"
              >
                Book Brand Audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button
        onClick={toggleOpen}
        whileTap={{ scale: 0.95 }}
        className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 ${
          isOpen ? 'bg-power text-white' : 'bg-action text-white'
        }`}
        aria-label={isOpen ? 'Close contact menu' : 'Open contact menu'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
};

export default ContactButton;
