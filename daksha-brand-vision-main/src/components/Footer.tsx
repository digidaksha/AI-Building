import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-power text-white pt-16 pb-8">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          <div className="col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="flex items-center">
                <img 
                  src="/lovable-uploads/d80c8165-2817-4c5f-89e4-a77be28d1507.png" 
                  alt="Digi Daksha Logo Symbol" 
                  className="h-10 mr-2"
                />
                <div className="flex flex-col">
                  <h2 className="font-bebas text-2xl tracking-wider leading-none text-white">
                    DIGIDAKSHA
                  </h2>
                  <p className="text-sm font-bold text-[#1EAEDB]">Bold Brands Start Here</p>
                </div>
              </div>
            </Link>
            <div className="flex space-x-4">
              <a href="https://instagram.com" className="text-white hover:text-innovation transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/company/99114608/admin/dashboard/" className="text-white hover:text-innovation transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://x.com/DigiDaksha" className="text-white hover:text-innovation transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          
          <div className="col-span-1">
            <h3 className="text-xl font-bebas tracking-wide mb-6">Navigation</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/scholarship" className="text-gray-300 hover:text-white transition-colors">Scholarship</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-xl font-bebas tracking-wide mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Strategy & Identity</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Founder-Led Storytelling</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Content Ops</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Legal & IP</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">GTM Systems</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-xl font-bebas tracking-wide mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a href="mailto:info@digidaksha.com" className="text-gray-300 hover:text-white transition-colors">info@digidaksha.com</a>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-2" />
                <a href="tel:+918019612797" className="text-gray-300 hover:text-white transition-colors">+91-8019612797</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">&copy; {currentYear} Digi Daksha. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy-policy" className="text-gray-400 text-sm hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-gray-400 text-sm hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
