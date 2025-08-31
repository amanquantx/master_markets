'use client';

import React from 'react';
import { ArrowRight, BarChart3, LineChart, TrendingUp } from 'lucide-react';

export default function Hero() {
  const scrollToModules = () => {
    document.querySelector('#modules')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center gradient-bg relative overflow-hidden pt-16 dark:pt-20">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]" 
             style={{
               backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}>
        </div>
        
        {/* Trading Chart Pattern */}
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]">
          <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.1"/>
                <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path 
              d="M0,400 Q200,300 400,250 T800,200" 
              stroke="url(#chartGradient)" 
              strokeWidth="2" 
              fill="none"
              className="text-dynamic-orange dark:text-luxury-gold"
            />
            <path 
              d="M0,450 Q150,380 350,320 T800,280" 
              stroke="url(#chartGradient)" 
              strokeWidth="1.5" 
              fill="none"
              className="text-dynamic-steel-grey dark:text-luxury-gold"
            />
          </svg>
        </div>

        <div className="absolute top-20 left-10 animate-float">
          <BarChart3 className="h-12 w-12 text-dynamic-orange/25 dark:text-luxury-gold/20" />
        </div>
        <div className="absolute top-40 right-20 animate-float animate-bounce-slow" style={{ animationDelay: '2s' }}>
          <LineChart className="h-14 w-14 dark:h-16 dark:w-16 text-dynamic-steel-grey/20 dark:text-luxury-gold/15" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-float" style={{ animationDelay: '4s' }}>
          <TrendingUp className="h-10 w-10 text-dynamic-orange/30 dark:text-luxury-gold/25" />
        </div>
        
        {/* Enhanced Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-dynamic-orange/8 to-dynamic-soft-yellow/5 dark:from-luxury-gold/5 dark:to-luxury-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-dynamic-steel-grey/10 to-dynamic-orange/6 dark:from-luxury-gold/8 dark:to-luxury-champagne/5 rounded-full blur-3xl"></div>
        
        {/* Enhanced Lines */}
        <div className="absolute top-1/3 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-dynamic-orange/30 dark:via-luxury-gold/30 to-transparent"></div>
        <div className="absolute bottom-1/3 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-dynamic-steel-grey/20 dark:via-luxury-gold/20 to-transparent"></div>
      </div>

      <div className="container-responsive relative z-10">
        <div className="w-full text-center pt-20">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold dark:font-serif dark:font-medium mb-16 animate-fade-in-up leading-tight text-dynamic-slate dark:text-luxury-white theme-text-shadow">
            From Basics to Waves
            <span className="block text-gradient mt-6 animate-glow">
              Your Path to Trading Success
            </span>
          </h1>

          {/* Theme-aware Separator */}
          <div className="flex items-center justify-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
            <div className="mx-10 w-4 h-4 bg-dynamic-soft-yellow dark:bg-luxury-gold dark:border dark:border-luxury-gold dark:rotate-45"></div>
            <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
          </div>

          {/* Subtext */}
          <p className="text-xl md:text-2xl mb-20 animate-fade-in-up text-dynamic-steel-grey dark:text-luxury-champagne max-w-4xl mx-auto leading-relaxed dark:font-light dark:tracking-wide" style={{ animationDelay: '0.3s' }}>
            Master the markets through structured education with <strong>live classes in Rohtak</strong> and comprehensive online modules. Build lasting financial success with proven strategies and disciplined approaches.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-10 justify-center mb-24 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <button 
          onClick={scrollToModules}
          className="group btn-primary flex items-center justify-center text-lg px-12 py-5"
        >
          Explore Modules
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
        </button>
        
        <button 
          onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-secondary flex items-center justify-center text-lg px-12 py-5"
        >
          View Pricing
        </button>
          </div>

                {/* Theme-aware Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-28 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div className="text-center theme-border p-6 bg-white/70 dark:bg-luxury-black-light/30 backdrop-blur-sm rounded-none energy-card">
                             <div className="text-4xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-2">
                 4
               </div>
               <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm uppercase tracking-wider font-semibold dark:font-normal">
                 Core Modules
               </div>
            </div>
                    <div className="text-center theme-border p-6 bg-white/70 dark:bg-luxury-black-light/30 backdrop-blur-sm rounded-none energy-card">
          <div className="text-4xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-3">₹5,999</div>
          <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm uppercase tracking-wider font-semibold dark:font-normal">
            Per Module
          </div>
        </div>
        <div className="text-center theme-border p-6 bg-white/70 dark:bg-luxury-black-light/30 backdrop-blur-sm rounded-none energy-card">
          <div className="text-4xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-2">100%</div>
          <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm uppercase tracking-wider font-semibold dark:font-normal">Practical</div>
        </div>
        <div className="text-center theme-border p-6 bg-white/70 dark:bg-luxury-black-light/30 backdrop-blur-sm rounded-none energy-card">
          <div className="text-4xl font-bold dark:font-serif dark:font-medium text-dynamic-orange dark:text-luxury-gold mb-2">15+</div>
          <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm uppercase tracking-wider font-semibold dark:font-normal">Years Proven</div>
        </div>
          </div>
        </div>
      </div>


    </section>
  );
} 