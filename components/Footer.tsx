'use client';

import React from 'react';
import { ArrowRight, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-300">Copora</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Driving business growth through expert strategy and tailored consulting solutions worldwide.
            </p>
            <div className="space-y-3">
              <p className="text-white/90 font-semibold">Say hello to us</p>
              <a href="mailto:hello@copora.com" className="block text-gray-300 hover:text-gray-100 transition-colors duration-300">hello@copora.com</a>
              <a href="tel:+1234567890" className="block text-gray-300 hover:text-gray-100 transition-colors duration-300">+123 456 7890</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <div className="space-y-3">
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Home</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">About Us</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Services</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Case Studies</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Contact</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Services</h4>
            <div className="space-y-3">
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Business Strategy</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Process Optimization</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Financial Advisory</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Market Research</a>
              <a href="#" className="block text-white/70 hover:text-gray-300 transition-all duration-300 hover:translate-x-2">Digital Transformation</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Stay Informed</h4>
            <p className="text-white/70 mb-4">Subscribe to our newsletter for insights and updates</p>
            <div className="flex lg:flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-full bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-gray-400 backdrop-blur-sm"
              />
              <div className="flex gap-2 font-semibold items-center justify-center cursor-pointer bg-white text-black px-6 py-3 rounded-full hover:bg-white/10 hover:text-white transition-all duration-300">
                <h1>Send</h1> <ArrowRight className="w-5 h-5" />
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gray-600 transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gray-600 transition-all duration-300 hover:scale-110">
                <Youtube className="w-5 h-5 text-white" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gray-600 transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">© 2025 Copora. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-gray-300 transition-colors duration-300 text-sm">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-gray-300 transition-colors duration-300 text-sm">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-gray-300 transition-colors duration-300 text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
