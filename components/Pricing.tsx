'use client';

import React from 'react';
import { Check, Star } from 'lucide-react';

const modules = [
  {
    id: 1,
    title: "Foundations of Technical Analysis",
    description: "Master market basics for strong, consistent trading success.",
    features: [
      "Candlestick patterns & price action",
      "Support & resistance analysis", 
      "Trend identification methods",
      "Risk management principles"
    ]
  },
  {
    id: 2, 
    title: "Chart Patterns & Setups",
    description: "Master chart patterns for precise trading decisions.",
    features: [
      "Reversal & Continuation",
      "Entry & Exit",
      "Indicator Confirmation",
      "Multi-Timeframe Analysis"
    ]
  },
  {
    id: 3,
    title: "F&O Strategies & Their Applications", 
    description: "Leverage F&O strategies for smarter trading profits.",
    features: [
      "Futures & Options",
      "Options Greeks",
      "Income vs. Speculation",
      "Volatility Analysis"
    ]
  },
  {
    id: 4,
    title: "Advanced Wave Analysis",
    description: "Master market cycles for professional forecasting.",
    features: [
      "Elliott Wave fundamentals", 
      "Wave counting methods",
      "Market cycle analysis",
      "Advanced forecasting skills"
    ]
  }
];

export default function Pricing() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="section-padding slate-bg relative overflow-hidden">
      {/* Theme-aware Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 left-20 w-72 h-72 bg-dynamic-orange/8 dark:bg-luxury-gold/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-32 w-48 h-48 bg-dynamic-soft-yellow/6 dark:bg-luxury-champagne/3 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
                  <h2 className="text-5xl md:text-6xl font-bold dark:font-serif dark:font-medium text-white mb-12 theme-text-shadow">
          Invest in Your
          <span className="text-gradient block mt-4">Trading Future</span>
        </h2>
          
                {/* Theme-aware Separator */}
      <div className="flex items-center justify-center mb-8">
        <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
                  <div className="mx-8 w-4 h-4 bg-dynamic-soft-yellow dark:bg-luxury-gold dark:border dark:border-luxury-gold dark:rotate-45"></div>
        <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
      </div>
          
                  <p className="text-xl text-dynamic-steel-light dark:text-luxury-champagne max-w-4xl mx-auto leading-relaxed dark:font-light">
          Premium trading education designed for serious learners. Each module builds systematically, creating comprehensive market mastery.
        </p>
        </div>

        {/* Enhanced Special Launch Offer */}
        <div className="bg-gradient-to-r from-dynamic-slate to-dynamic-steel-grey dark:bg-gradient-to-br dark:from-luxury-champagne dark:to-luxury-gold text-white dark:text-luxury-black rounded-none p-12 text-center mb-20 relative overflow-hidden shadow-2xl dark:shadow-luxury-gold/20">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] dark:opacity-[0.03]">
              <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="successPattern" patternUnits="userSpaceOnUse" width="40" height="40">
                    <path d="M20,10 L30,20 L20,30 L10,20 Z" fill="currentColor" fillOpacity="0.1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#successPattern)" className="text-white dark:text-luxury-black"/>
              </svg>
            </div>
            
            <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 dark:bg-luxury-black/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/5 dark:bg-luxury-black/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center mb-8">
              <h3 className="text-3xl md:text-4xl font-bold dark:font-serif dark:font-medium text-white dark:text-luxury-black">
                Special Launch Offer
              </h3>
              <Star className="h-6 w-6 text-white dark:text-luxury-black ml-2" />
            </div>
            
            <div className="flex items-center justify-center space-x-6 mb-6">
              <p className="text-xl text-white dark:text-luxury-black mb-0">
                Originally <span className="line-through text-white/70 dark:text-luxury-black/60">₹20,000</span> per module — Now available for 
                <span className="font-bold text-dynamic-slate dark:text-luxury-black bg-white dark:bg-luxury-gold px-3 py-1 rounded-none ml-2">₹5,999 each</span>
              </p>
            </div>
            
            <p className="text-white/90 dark:text-luxury-black/80 text-xl font-light tracking-wide">
              Limited time pricing for early adopters. Lock in this exclusive rate today.
            </p>
          </div>
        </div>

        {/* Enhanced Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          {modules.map((module, index) => (
            <div
              key={module.id}
              className="bg-white dark:bg-gradient-to-br dark:from-luxury-black-light dark:to-luxury-black p-8 animate-fade-in-up relative energy-card group overflow-hidden shadow-xl dark:shadow-luxury-gold/20 border border-white/20 dark:border-luxury-gold/20 rounded-none"
              style={{ 
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Enhanced Visual Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-dynamic-orange/5 to-transparent dark:from-luxury-gold/8 dark:to-transparent blur-2xl group-hover:from-dynamic-orange/8 dark:group-hover:from-luxury-gold/12 transition-all duration-500"></div>
              
              {/* Module Badge */}
              <div className="bg-dynamic-orange dark:bg-luxury-gold text-white dark:text-luxury-black px-6 py-2 rounded-none text-sm font-medium uppercase tracking-wider absolute top-4 left-4 shadow-lg dark:shadow-luxury-gold/20 z-10">
                Module {module.id}
              </div>



              {/* Module Info */}
              <div className="pt-12 px-2">
                  <h3 className="text-2xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-4 leading-tight dark:group-hover:text-luxury-gold dark:transition-colors dark:duration-500">
                    {module.title}
                  </h3>
                  <p className="text-dynamic-steel-grey dark:text-luxury-champagne mb-6 dark:font-light">
                    {module.description}
                  </p>

                {/* Pricing */}
                <div className="mb-8">
                  <div className="mb-3">
                    <div className="text-4xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-2">₹5,999</div>
                    <div className="text-lg text-dynamic-steel-grey dark:text-luxury-champagne/60 line-through dark:font-light">₹20,000</div>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {module.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-dynamic-orange dark:text-luxury-gold mr-4 mt-1 flex-shrink-0" />
                      <span className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm dark:font-light">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button 
                  onClick={scrollToContact}
                  className="btn-primary w-full snap-interaction text-lg py-4 group-hover:scale-105"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>




      </div>
    </section>
  );
} 