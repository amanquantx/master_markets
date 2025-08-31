'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Instructor', href: '#instructor' },
    { name: 'Modules', href: '#modules' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'nav-scrolled' : 'bg-transparent'
    }`}>
      <div className="container-responsive">
        <div className="flex items-center justify-between h-16 dark:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-10 w-10 text-dynamic-orange dark:text-luxury-gold" />
            <span className="text-2xl font-bold dark:font-serif dark:font-medium text-gradient theme-text-shadow">
              Master Markets
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-6 dark:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-dynamic-slate dark:text-luxury-champagne hover:text-dynamic-orange dark:hover:text-luxury-gold font-semibold dark:font-medium transition-all duration-300 hover:theme-text-shadow relative group snap-interaction"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-dynamic-orange dark:bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
                      <button
            onClick={() => scrollToSection('#contact')}
            className="btn-primary snap-interaction"
          >
            Get Started
          </button>
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dynamic-orange dark:text-luxury-gold hover:text-dynamic-orange-light dark:hover:text-luxury-gold-light p-2 snap-interaction"
            >
              {isOpen ? <X className="h-6 w-6 dark:h-7 dark:w-7" /> : <Menu className="h-6 w-6 dark:h-7 dark:w-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-6 space-y-3 bg-white/95 dark:bg-luxury-black-light/95 backdrop-blur-md shadow-xl dark:shadow-2xl border border-dynamic-orange/10 dark:border-luxury-gold/20 rounded-none mt-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-4 py-3 text-dynamic-slate dark:text-luxury-champagne hover:text-dynamic-orange dark:hover:text-luxury-gold font-semibold dark:font-medium transition-colors duration-300 snap-interaction"
                >
                  {item.name}
                </button>
              ))}
                        <button
            onClick={() => scrollToSection('#contact')}
            className="w-full btn-primary mt-4"
          >
            Get Started
          </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
} 