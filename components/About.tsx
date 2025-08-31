'use client'

import React from 'react';
import { Target, TrendingUp, Shield, Users } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: "Precision-Driven",
    description: "Every strategy is built on data, tested through rigorous analysis, and proven in real market conditions.",
    bgAccent: "from-blue-500/10 to-blue-600/5 dark:from-luxury-gold/8 dark:to-luxury-gold/3"
  },
  {
    icon: TrendingUp,
    title: "Performance-Focused",
    description: "We measure success through consistent profitability, not flashy promises. Real results for real traders.",
    bgAccent: "from-green-500/10 to-green-600/5 dark:from-luxury-gold/8 dark:to-luxury-gold/3"
  },
  {
    icon: Users,
    title: "Community-Powered",
    description: "Join a network of serious traders sharing insights, strategies, and supporting each other's growth journey.",
    bgAccent: "from-purple-500/10 to-purple-600/5 dark:from-luxury-gold/8 dark:to-luxury-gold/3"
  }
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-luxury-black relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 dark:overflow-hidden">
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.01]" 
             style={{
               backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)`
             }}>
        </div>
        
        {/* Success Metrics Visualization */}
        <div className="absolute top-20 right-10 w-40 h-40 opacity-[0.05] dark:opacity-[0.03]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-dynamic-orange dark:text-luxury-gold">
            <defs>
              <radialGradient id="successGradient">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="30" fill="url(#successGradient)"/>
            <path d="M30,50 L45,65 L75,35" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        
        <div className="absolute top-20 left-32 w-80 h-80 dark:w-96 dark:h-96 bg-dynamic-orange/8 dark:bg-gradient-to-br dark:from-luxury-gold/5 dark:to-luxury-champagne/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-64 h-64 dark:w-80 dark:h-80 bg-dynamic-steel-grey/6 dark:bg-gradient-to-tl dark:from-luxury-gold/8 dark:to-luxury-gold/3 rounded-full blur-2xl dark:blur-3xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-12 theme-text-shadow">
            Built on Excellence,
            <span className="text-gradient block mt-4">Driven by Results</span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-dynamic-steel-grey dark:text-luxury-champagne leading-relaxed dark:font-light dark:tracking-wide mb-6">
              Our trading education isn't just about theory—it's about building real skills that generate real profits. 
              Every lesson is battle-tested in live markets.
            </p>
            <p className="text-lg text-dynamic-orange dark:text-luxury-gold font-semibold dark:font-medium">
              🎯 Live Classes in Rohtak, Haryana + Comprehensive Online Modules
            </p>
          </div>
        </div>

        {/* Enhanced Values Grid */}
        <div className="grid md:grid-cols-3 gap-16 mb-24">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div
                key={index}
                className="text-center p-10 animate-fade-in-up energy-card group relative overflow-hidden"
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  background: `linear-gradient(135deg, ${value.bgAccent}), var(--card-bg)`
                }}
              >
                {/* Floating Icon Background */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-[0.05] dark:group-hover:opacity-[0.04] transition-opacity duration-500">
                  <IconComponent className="w-full h-full text-dynamic-orange dark:text-luxury-gold scale-150 translate-x-8 -translate-y-8 rotate-12" />
                </div>
                
                <div className="relative z-10">
                  <div className="inline-flex p-5 bg-dynamic-orange/15 dark:bg-luxury-gold/20 text-dynamic-orange dark:text-luxury-gold rounded-none mb-8 group-hover:bg-dynamic-orange/25 dark:group-hover:bg-luxury-gold/30 transition-all duration-500 shadow-lg dark:shadow-luxury-gold/10">
                    <IconComponent className="h-10 w-10" />
                  </div>
                  
                  <h3 className="text-2xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-6 group-hover:text-dynamic-orange dark:group-hover:text-luxury-gold transition-colors duration-500">
                    {value.title}
                  </h3>
                  
                  <p className="text-dynamic-steel-grey dark:text-luxury-champagne leading-relaxed dark:font-light dark:tracking-wide">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="card-theme p-10 mb-16">
          <h3 className="text-2xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-6 text-center">
            Our Mission
          </h3>
          <blockquote className="text-xl text-dynamic-steel-grey dark:text-luxury-champagne text-center italic leading-relaxed dark:font-light">
            "To democratize professional-level trading education, making advanced market knowledge accessible to dedicated learners who seek genuine financial independence through disciplined, systematic trading approaches."
          </blockquote>
        </div>





        {/* Final Quote Banner */}
        <div className="slate-bg dark:bg-gradient-to-r dark:from-luxury-gold dark:to-luxury-gold-light p-16 rounded-none text-center dark:text-luxury-black relative overflow-hidden theme-border dark:border-luxury-gold">
          <div className="hidden dark:block absolute inset-0 bg-luxury-black/5"></div>
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-bold dark:font-serif dark:font-medium text-white dark:text-luxury-black mb-8">
              Knowledge Today, Success Forever
            </h3>
            
            {/* Theme-aware Separator */}
            <div className="flex items-center justify-center mb-6">
              <div className="h-px bg-dynamic-orange dark:bg-luxury-black/30 w-24 rounded-none"></div>
              <div className="mx-6 w-3 h-3 bg-dynamic-soft-yellow dark:bg-luxury-black/30 dark:border dark:border-luxury-black/30 dark:rotate-45"></div>
              <div className="h-px bg-dynamic-orange dark:bg-luxury-black/30 w-24 rounded-none"></div>
            </div>
            
            <p className="text-xl text-dynamic-steel-light dark:font-light max-w-3xl mx-auto leading-relaxed">
              Every expert trader started as a beginner. The difference is taking that first step toward structured learning and staying committed to continuous growth. Your trading transformation starts here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 