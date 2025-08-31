'use client'

import React from 'react';
import { TrendingUp, Target, Users, Brain, ArrowRight } from 'lucide-react';

const modules = [
  {
    id: 1,
    title: "Foundations of Technical Analysis",
    punchline: "Strong roots grow steady profits",
    icon: Brain,
    
    features: ["Reading candlestick patterns and price action like a pro", "Identifying key support & resistance zones with confidence", "Spotting and following market trends effectively", "Applying practical risk management to protect capital"],
    bgPattern: "radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)"
  },
  {
    id: 2,
    title: "Chart Patterns & Setups",
    punchline: "Spot the patterns, unlock the profits",
    icon: TrendingUp,
    features: ["Identifying key reversal and continuation chart patterns", "Optimizing trade entries and exits for better risk-reward", "Using technical indicators effectively for confirmation", "Enhancing accuracy with multi-timeframe analysis"],
    bgPattern: "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)"
  },
  {
    id: 3,
    title: "F&O Strategies & Their Applications",
    punchline: "A strategy today, a passive income tomorrow",
    icon: Target,
    features: ["Core Futures & Options trading strategies", "Options Greeks and their role in decision-making", "Using derivatives for income generation vs. speculation", "Incorporating volatility analysis into trading setups"],
    bgPattern: "radial-gradient(circle at 20% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)"
  },
  {
    id: 4,
    title: "Advanced Wave Analysis",
    punchline: "Ride the waves, reap the rewards",
    icon: Users,
    features: ["Understanding wave theory fundamentals and their market relevance", "Applying wave counting methods for precise trade setups", "Using Fibonacci retracements and extensions for high-probability targets", "Developing advanced forecasting skills for trend continuation and reversals"],
    bgPattern: "radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)"
  }
];

export default function Modules() {
  const scrollToPricing = () => {
    document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="modules" className="section-padding bg-gradient-to-br from-gray-50 to-white dark:from-luxury-black dark:to-luxury-black-light relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.01]" 
             style={{
               backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
               backgroundSize: '30px 30px'
             }}>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-32 left-16 w-2 h-2 bg-dynamic-orange/30 dark:bg-luxury-gold/30 rounded-full animate-pulse"></div>
        <div className="absolute top-64 right-32 w-3 h-3 bg-dynamic-steel-grey/20 dark:bg-luxury-gold/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-48 left-1/3 w-1.5 h-1.5 bg-dynamic-orange/40 dark:bg-luxury-gold/40 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-50/50 to-transparent dark:from-luxury-black/50"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50/50 to-transparent dark:from-luxury-black/50"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-12 theme-text-shadow">
            Your Trading
            <span className="text-gradient block mt-4">Mastery Journey</span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-dynamic-steel-grey dark:text-luxury-champagne leading-relaxed dark:font-light dark:tracking-wide mb-4">
              Four comprehensive modules designed to transform you from beginner to expert trader. 
              Each module builds upon the last, creating a complete mastery system.
            </p>
            <p className="text-lg text-dynamic-orange dark:text-luxury-gold font-semibold dark:font-medium text-center">
              Available as Live Classes in Rohtak + Online Self-Paced Learning
            </p>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 gap-20 mb-24">
          {modules.map((module, index) => {
            const IconComponent = module.icon;
            return (
              <div
                key={module.id}
                className="card-theme p-12 animate-fade-in-up relative overflow-hidden energy-card group"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  background: `${module.bgPattern}, var(--card-bg)`
                }}
              >
                {/* Enhanced Visual Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-dynamic-orange/5 to-transparent dark:from-luxury-gold/8 dark:to-transparent blur-2xl group-hover:from-dynamic-orange/8 dark:group-hover:from-luxury-gold/12 transition-all duration-500"></div>
                
                {/* Module Number */}
                <div className="absolute top-6 right-6 text-4xl font-bold text-dynamic-orange/20 dark:text-luxury-gold/30 group-hover:text-dynamic-orange/40 dark:group-hover:text-luxury-gold/50 transition-colors duration-500">
                  {module.id}
                </div>

                {/* Icon with Enhanced Styling */}
                <div className="inline-flex p-4 bg-dynamic-orange/10 dark:bg-luxury-gold/15 text-dynamic-orange dark:text-luxury-gold rounded-none mb-8 group-hover:bg-dynamic-orange/20 dark:group-hover:bg-luxury-gold/25 transition-all duration-500 shadow-lg dark:shadow-luxury-gold/10">
                  <IconComponent className="h-10 w-10" />
                </div>

                {/* Theme-aware Content */}
                <h3 className="text-3xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-4 theme-text-shadow dark:group-hover:text-luxury-gold dark:transition-colors dark:duration-500">
                  {module.title}
                </h3>
                
                <p className="text-xl font-semibold dark:font-light text-dynamic-orange dark:text-luxury-gold mb-8 italic dark:tracking-wide">
                  {module.punchline}
                </p>

                {/* Theme-aware Features */}
                <div className="mb-0">
                  <h4 className="text-lg font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-4">
                    You'll Master:
                  </h4>
                  <ul className="space-y-3">
                    {module.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-1 h-1 bg-dynamic-soft-yellow dark:bg-luxury-gold dark:border dark:border-luxury-gold dark:rotate-45 mr-4 mt-1 flex-shrink-0"></div>
                        <span className="text-dynamic-steel-grey dark:text-luxury-champagne dark:font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Theme-aware Hover Enhancement */}
                <div className="absolute inset-0 rounded-none border-2 border-transparent group-hover:border-dynamic-orange/20 dark:group-hover:border-luxury-gold/50 transition-all duration-500 pointer-events-none"></div>
                
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-luxury-gold/30 dark:border-luxury-gold/30 group-hover:border-luxury-gold/60 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-luxury-gold/30 dark:border-luxury-gold/30 group-hover:border-luxury-gold/60 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Theme-aware Bottom CTA */}
        <div className="p-16 text-center bg-gradient-to-r from-dynamic-slate to-dynamic-steel-grey dark:bg-gradient-to-r dark:from-luxury-gold dark:to-luxury-gold-light relative overflow-hidden shadow-2xl dark:shadow-luxury-gold/20">
          <div className="relative z-10">
            <h3 className="text-4xl font-bold dark:font-serif dark:font-medium text-white dark:text-luxury-black mb-8 theme-text-shadow">
              Ready to Transform Your Trading?
            </h3>
            
            {/* Theme-aware Separator */}
            <div className="flex items-center justify-center mb-8">
              <div className="h-px bg-white/30 dark:bg-luxury-black/30 w-32 rounded-none"></div>
              <div className="mx-8 w-4 h-4 bg-white/50 dark:bg-luxury-black/30 dark:border dark:border-luxury-black/30 dark:rotate-45"></div>
              <div className="h-px bg-white/30 dark:bg-luxury-black/30 w-32 rounded-none"></div>
            </div>
            
            <p className="text-xl text-white/90 dark:text-luxury-black/80 mb-8 max-w-4xl mx-auto dark:font-light leading-relaxed">
              Join our comprehensive program and gain the knowledge, skills, and confidence needed to succeed in today's dynamic markets.
            </p>
            
            <button
              onClick={scrollToPricing}
              className="bg-white dark:bg-luxury-black text-dynamic-orange dark:text-luxury-gold px-12 py-5 rounded-none font-bold dark:font-semibold text-lg hover:bg-gray-100 dark:hover:bg-luxury-black-light transition-all duration-300 shadow-lg dark:shadow-luxury-gold/20"
            >
              View Pricing & Start Learning
            </button>
          </div>
        </div>
      </div>
    </section>
  );
} 