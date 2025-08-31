'use client';

import React from 'react';
import { Award, TrendingUp, BookOpen, Target } from 'lucide-react';

export default function Instructor() {
  return (
    <section id="instructor" className="section-padding bg-white dark:bg-luxury-black relative overflow-hidden">
      {/* Theme-aware Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-72 h-72 bg-dynamic-orange/6 dark:bg-luxury-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-32 w-56 h-56 bg-dynamic-steel-grey/8 dark:bg-luxury-champagne/5 rounded-full blur-2xl"></div>
      </div>

      <div className="container-responsive relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-12 theme-text-shadow">
            Meet Your Instructor
          </h2>
          
                  {/* Theme-aware Separator */}
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
          <div className="mx-8 w-4 h-4 bg-dynamic-soft-yellow dark:bg-luxury-gold dark:border dark:border-luxury-gold dark:rotate-45"></div>
          <div className="h-px bg-dynamic-orange dark:bg-luxury-gold/50 w-32 rounded-none"></div>
        </div>
        </div>

              {/* Instructor Profile */}
      <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Photo & Quote Column */}
          <div className="text-center space-y-8">
            <div className="relative inline-block">
              <div className="w-64 h-80 dark:w-72 dark:h-90 mx-auto rounded-none overflow-hidden shadow-2xl dark:shadow-luxury-gold/20 theme-border">
                <img 
                  src="/instructor.jpg" 
                  alt="Babita - Trading Instructor and NISM Certified Professional"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Floating Achievement Badge */}
              <div className="absolute -bottom-4 -right-4 bg-dynamic-orange dark:bg-luxury-gold text-white dark:text-luxury-black px-4 py-3 rounded-none shadow-lg dark:shadow-luxury-gold/30 animate-float">
                <div className="text-center">
                  <Award className="h-6 w-6 mx-auto mb-1" />
                  <div className="text-xs font-bold dark:font-semibold">NISM Certified</div>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="card-theme p-8">
              <blockquote className="text-lg dark:text-xl text-dynamic-steel-grey dark:text-luxury-champagne italic text-center leading-relaxed dark:font-light">
                "Trading success comes from understanding market psychology, respecting risk management, and having the patience to let proven strategies work. I'm here to guide you through that journey."
              </blockquote>
              <div className="text-center mt-6">
                <div className="text-dynamic-orange dark:text-luxury-gold font-bold dark:font-semibold">— Babita</div>
                <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm dark:font-light">
                  NISM Certified Professional
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10">
            <div>
              <h3 className="text-5xl font-bold dark:font-serif dark:font-medium text-dynamic-slate dark:text-luxury-white mb-6 theme-text-shadow">
                Babita
              </h3>
              <p className="text-2xl text-dynamic-orange dark:text-luxury-gold font-semibold dark:font-light mb-8">
                Trading Educator & Market Analyst
              </p>
              
              <p className="text-lg text-dynamic-steel-grey dark:text-luxury-champagne leading-relaxed dark:font-light dark:tracking-wide mb-10">
                With over 15 years in the trading industry and NISM certifications, Babita brings real market expertise to every lesson. Her systematic approach to technical analysis and risk management has helped countless traders develop sustainable strategies.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-2 gap-10">
              <div className="card-theme p-6 text-center energy-card">
                <TrendingUp className="h-12 w-12 text-dynamic-orange dark:text-luxury-gold mx-auto mb-3" />
                <div className="text-2xl font-bold dark:font-serif text-dynamic-slate dark:text-luxury-white mb-1">15+</div>
                <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm font-semibold dark:font-normal">Years Proven</div>
              </div>
              
              <div className="card-theme p-6 text-center energy-card">
                <Award className="h-12 w-12 text-dynamic-orange dark:text-luxury-gold mx-auto mb-3" />
                <div className="text-2xl font-bold dark:font-serif text-dynamic-slate dark:text-luxury-white mb-1">NISM</div>
                <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm font-semibold dark:font-normal">Certified</div>
              </div>
              
              <div className="card-theme p-6 text-center energy-card">
                <BookOpen className="h-12 w-12 text-dynamic-orange dark:text-luxury-gold mx-auto mb-3" />
                <div className="text-2xl font-bold dark:font-serif text-dynamic-slate dark:text-luxury-white mb-1">Expert</div>
                <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm font-semibold dark:font-normal">Technical Analysis</div>
              </div>
              
              <div className="card-theme p-6 text-center energy-card">
                <Target className="h-12 w-12 text-dynamic-orange dark:text-luxury-gold mx-auto mb-3" />
                <div className="text-2xl font-bold dark:font-serif text-dynamic-slate dark:text-luxury-white mb-1">Proven</div>
                <div className="text-dynamic-steel-grey dark:text-luxury-champagne text-sm font-semibold dark:font-normal">Results</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 