'use client';

import React, { useState } from 'react';
import { TrendingUp, Mail, Phone, MessageCircle, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    modules: [
      { name: 'Foundations of Technical Analysis', href: '#modules' },
      { name: 'Chart Patterns & Setups', href: '#modules' },
      { name: 'F&O Strategies & Their Applications', href: '#modules' },
      { name: 'Advanced Wave Analysis', href: '#modules' }
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Mission', href: '#about' },
      { name: 'Teaching Approach', href: '#about' },
    ],
    support: [
      { name: 'Contact', href: '#contact' },
      { name: 'FAQ', href: '#contact' },
      { name: 'Support', href: '#contact' }
    ]
  };

  return (
    <footer className="slate-bg text-white dark:text-luxury-white border-t-2 border-dynamic-orange/30 dark:border dark:border-luxury-gold/20">
      <div className="container-responsive">
        <div className="pt-12 dark:pt-16 pb-6 dark:pb-8">
          {/* Top Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            {/* Brand & Description */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-3 mb-8">
                                  <TrendingUp className="h-10 w-10 text-dynamic-orange dark:text-luxury-gold" />
                <span className="text-3xl font-bold dark:font-serif dark:font-medium text-gradient">
                  Master Markets
                </span>
              </div>
              <p className="text-dynamic-steel-light dark:text-luxury-champagne mb-8 leading-relaxed dark:font-light">
                Transforming trading education through structured learning and proven methodologies for sustainable market success.
              </p>
              <div className="flex space-x-3 dark:space-x-4">
                <a 
                  href="https://wa.me/919896999778" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-dynamic-orange dark:bg-green-600 hover:bg-dynamic-orange-light dark:hover:bg-green-700 p-2 dark:w-10 dark:h-10 rounded-lg dark:rounded-full dark:flex dark:items-center dark:justify-center transition-colors duration-300 dark:duration-200 snap-interaction"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5 text-white" />
                </a>
                <a 
                  href="mailto:hello@master-markets.in"
                  className="bg-dynamic-orange dark:bg-primary-600 hover:bg-dynamic-orange-light dark:hover:bg-primary-700 p-2 dark:w-10 dark:h-10 rounded-lg dark:rounded-full dark:flex dark:items-center dark:justify-center transition-colors duration-300 dark:duration-200 snap-interaction"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5 text-white" />
                </a>
                <a 
                  href="tel:+919896999778"
                  className="bg-dynamic-orange dark:bg-purple-600 hover:bg-dynamic-orange-light dark:hover:bg-purple-700 p-2 dark:w-10 dark:h-10 rounded-lg dark:rounded-full dark:flex dark:items-center dark:justify-center transition-colors duration-300 dark:duration-200 snap-interaction"
                  aria-label="Phone"
                >
                  <Phone className="h-5 w-5 text-white" />
                </a>
              </div>
            </div>

            {/* Modules */}
            <div>
              <h4 className="text-lg font-bold dark:font-semibold text-dynamic-orange dark:text-luxury-gold mb-6">
                Trading Modules
              </h4>
              <ul className="space-y-3">
                {footerLinks.modules.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-dynamic-steel-light dark:text-gray-300 hover:text-dynamic-orange dark:hover:text-accent-400 transition-colors duration-300 dark:duration-200 snap-interaction dark:text-left"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-lg font-bold dark:font-semibold text-dynamic-orange dark:text-luxury-gold mb-6">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-dynamic-steel-light dark:text-gray-300 hover:text-dynamic-orange dark:hover:text-accent-400 transition-colors duration-300 dark:duration-200 snap-interaction dark:text-left"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>



          {/* Bottom Section */}
          <div className="pt-6 dark:pt-8 border-t border-dynamic-orange/20 dark:border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-dynamic-steel-light dark:text-gray-300 text-sm dark:flex dark:flex-col md:dark:flex-row dark:items-center dark:space-y-2 md:dark:space-y-0 md:dark:space-x-6">
                <p>© {currentYear} Master Markets. All rights reserved.</p>
                <div className="hidden dark:block text-gray-400 text-sm">
                  Made with ❤️ for traders in India
                </div>
              </div>
              
              {/* Legal Links */}
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-dynamic-steel-light dark:text-gray-300 hover:text-dynamic-orange dark:hover:text-white transition-colors duration-300 dark:duration-200 snap-interaction">
                  Privacy Policy
                </a>
                <a href="#" className="text-dynamic-steel-light dark:text-gray-300 hover:text-dynamic-orange dark:hover:text-white transition-colors duration-300 dark:duration-200 snap-interaction">
                  Terms of Service
                </a>
                <a href="#" className="text-dynamic-steel-light dark:text-gray-300 hover:text-dynamic-orange dark:hover:text-white transition-colors duration-300 dark:duration-200 snap-interaction">
                  Cookie Policy
                </a>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 pt-6 border-t border-dynamic-orange/10 dark:border-gray-800">
              <p className="text-dynamic-steel-light dark:text-gray-400 text-xs leading-relaxed max-w-4xl mx-auto text-center">
                <strong>Disclaimer:</strong> Trading and investing involves substantial risk and may not be suitable for all investors. 
                Past performance does not guarantee future results. 
                Educational content provided is for informational purposes only and should not be considered as financial advice. Please consult with qualified financial advisors before making investment decisions. Master Markets is not responsible for any financial losses incurred from trading activities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 