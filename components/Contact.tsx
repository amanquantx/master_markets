'use client';

import React from 'react';
import { Phone, Mail, MessageSquare, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-gray-50 to-white dark:from-luxury-black dark:to-luxury-black-light relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle Connection Pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.01]">
          <svg className="w-full h-full" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="connectionPattern" patternUnits="userSpaceOnUse" width="60" height="60">
                <circle cx="30" cy="30" r="1" fill="currentColor" fillOpacity="0.2"/>
                <line x1="30" y1="0" x2="30" y2="15" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5"/>
                <line x1="0" y1="30" x2="15" y2="30" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5"/>
                <line x1="45" y1="30" x2="60" y2="30" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5"/>
                <line x1="30" y1="45" x2="30" y2="60" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#connectionPattern)" className="text-dynamic-orange dark:text-luxury-gold"/>
          </svg>
        </div>
        
        {/* Communication Waves */}
        <div className="absolute top-1/4 left-10 w-32 h-32 opacity-[0.04] dark:opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-dynamic-orange dark:text-luxury-gold">
            <circle cx="50" cy="50" r="10" fill="currentColor" fillOpacity="0.2"/>
            <circle cx="50" cy="50" r="20" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" fill="none">
              <animate attributeName="r" values="20;35;20" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="stroke-opacity" values="0.1;0;0.1" dur="3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" fill="none">
              <animate attributeName="r" values="30;45;30" dur="4s" repeatCount="indefinite"/>
              <animate attributeName="stroke-opacity" values="0.05;0;0.05" dur="4s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
        
        <div className="absolute top-40 right-20 w-96 h-96 bg-dynamic-orange/6 dark:bg-gradient-to-br dark:from-luxury-gold/5 dark:to-luxury-champagne/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-dynamic-steel-grey/8 dark:bg-gradient-to-tl dark:from-luxury-gold/6 dark:to-luxury-gold/2 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-12 theme-text-shadow">
            Ready to Start
            <span className="text-gradient block mt-4">Your Journey?</span>
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-dynamic-steel-grey dark:text-luxury-champagne leading-relaxed dark:font-light dark:tracking-wide mb-4">
              Connect with our expert to discuss your trading goals and find the perfect module to begin your transformation.
            </p>
            <p className="text-lg text-dynamic-orange dark:text-luxury-gold font-semibold dark:font-medium">
              📍 Live Classes Available in Rohtak, Haryana
            </p>
          </div>
        </div>

        {/* Enhanced Contact Cards */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {/* WhatsApp Card */}
          <div className="card-theme p-10 text-center animate-fade-in-up energy-card group relative overflow-hidden" style={{ 
            animationDelay: '0.1s',
            background: 'radial-gradient(circle at 30% 30%, rgba(34, 197, 94, 0.05) 0%, transparent 70%), var(--card-bg)'
          }}>
            {/* Enhanced Background */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-[0.05] dark:group-hover:opacity-[0.03] transition-opacity duration-500">
              <MessageSquare className="w-full h-full text-green-500 dark:text-luxury-gold scale-125 translate-x-6 -translate-y-6 rotate-12" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex p-5 bg-green-500/15 dark:bg-luxury-gold/20 text-green-600 dark:text-luxury-gold rounded-none mb-6 group-hover:bg-green-500/25 dark:group-hover:bg-luxury-gold/30 transition-all duration-500 shadow-lg dark:shadow-luxury-gold/10">
                <MessageSquare className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-4 group-hover:text-green-600 dark:group-hover:text-luxury-gold transition-colors duration-500">
                WhatsApp
              </h3>
              
              <p className="text-dynamic-steel-grey dark:text-luxury-champagne mb-6 dark:font-light">
                Quick questions & instant responses
              </p>
              
              <a
                href="https://wa.me/919896999778"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-green-600 dark:text-luxury-gold font-semibold hover:text-green-700 dark:hover:text-luxury-gold-light transition-colors duration-300 group-hover:translate-x-1 transform"
              >
                Chat Now <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="card-theme p-10 text-center animate-fade-in-up energy-card group relative overflow-hidden" style={{ 
            animationDelay: '0.2s',
            background: 'radial-gradient(circle at 50% 30%, rgba(59, 130, 246, 0.05) 0%, transparent 70%), var(--card-bg)'
          }}>
            {/* Enhanced Background */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-[0.05] dark:group-hover:opacity-[0.03] transition-opacity duration-500">
              <Phone className="w-full h-full text-blue-500 dark:text-luxury-gold scale-125 translate-x-6 -translate-y-6 rotate-12" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex p-5 bg-blue-500/15 dark:bg-luxury-gold/20 text-blue-600 dark:text-luxury-gold rounded-none mb-6 group-hover:bg-blue-500/25 dark:group-hover:bg-luxury-gold/30 transition-all duration-500 shadow-lg dark:shadow-luxury-gold/10">
                <Phone className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-4 group-hover:text-blue-600 dark:group-hover:text-luxury-gold transition-colors duration-500">
                Call Direct
              </h3>
              
              <p className="text-dynamic-steel-grey dark:text-luxury-champagne mb-6 dark:font-light">
                Speak with our expert
              </p>
              
              <a
                href="tel:+919896999778"
                className="inline-flex items-center text-blue-600 dark:text-luxury-gold font-semibold hover:text-blue-700 dark:hover:text-luxury-gold-light transition-colors duration-300 group-hover:translate-x-1 transform"
              >
                +91-9896999778 <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="card-theme p-10 text-center animate-fade-in-up energy-card group relative overflow-hidden" style={{ 
            animationDelay: '0.3s',
            background: 'radial-gradient(circle at 70% 30%, rgba(168, 85, 247, 0.05) 0%, transparent 70%), var(--card-bg)'
          }}>
            {/* Enhanced Background */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-[0.05] dark:group-hover:opacity-[0.03] transition-opacity duration-500">
              <Mail className="w-full h-full text-purple-500 dark:text-luxury-gold scale-125 translate-x-6 -translate-y-6 rotate-12" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex p-5 bg-purple-500/15 dark:bg-luxury-gold/20 text-purple-600 dark:text-luxury-gold rounded-none mb-6 group-hover:bg-purple-500/25 dark:group-hover:bg-luxury-gold/30 transition-all duration-500 shadow-lg dark:shadow-luxury-gold/10">
                <Mail className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-4 group-hover:text-purple-600 dark:group-hover:text-luxury-gold transition-colors duration-500">
                Email Us
              </h3>
              
              <p className="text-dynamic-steel-grey dark:text-luxury-champagne mb-6 dark:font-light">
                Detailed questions & documentation
              </p>
              
              <a
                href="mailto:hello@mastermarkets.in"
                className="inline-flex items-center text-purple-600 dark:text-luxury-gold font-semibold hover:text-purple-700 dark:hover:text-luxury-gold-light transition-colors duration-300 group-hover:translate-x-1 transform"
              >
                Send Email <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center bg-gradient-to-r from-dynamic-orange to-dynamic-orange-light dark:bg-gradient-to-br dark:from-luxury-gold dark:to-luxury-gold-light p-16 rounded-none relative overflow-hidden shadow-2xl dark:shadow-luxury-gold/30">
          {/* Subtle Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.1] dark:opacity-[0.05]">
            <div className="w-full h-full" style={{
              backgroundImage: `repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg 60deg, rgba(255,255,255,0.1) 60deg 120deg)`
            }}></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white dark:text-luxury-black dark:font-serif dark:font-medium mb-8">
              Start Your Trading Transformation Today
            </h3>
            
            <p className="text-xl text-white/90 dark:text-luxury-black/80 mb-10 max-w-3xl mx-auto dark:font-light dark:tracking-wide">
              Join hundreds of successful traders who've transformed their financial future through our proven methodology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://wa.me/919896999778"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white dark:bg-luxury-black text-dynamic-orange dark:text-luxury-gold px-10 py-5 rounded-none font-bold dark:font-semibold text-xl hover:bg-gray-100 dark:hover:bg-luxury-black-light transition-all duration-300 flex items-center shadow-lg dark:shadow-luxury-gold/20"
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Contact our expert
              </a>
              
              <a
                href="tel:+919896999778"
                className="text-white dark:text-luxury-black font-semibold dark:font-medium text-xl hover:text-white/80 dark:hover:text-luxury-black/80 transition-colors duration-300 flex items-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                +91-9896999778
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 