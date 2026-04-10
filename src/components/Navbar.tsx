import { useState } from 'react';
import { Search, Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Shop', value: 'shop' },
    { label: 'About', value: 'about' },
    { label: 'Reviews', value: 'reviews' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-offwhite/80 backdrop-blur-md border-b border-brand-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 cursor-pointer"
            onClick={() => onPageChange('home')}
          >
            <span className="text-3xl font-bold tracking-tighter font-display">DRIP</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onPageChange(link.value)}
                className={`text-sm font-medium transition-colors hover:text-brand-tan ${
                  currentPage === link.value ? 'text-brand-charcoal border-b-2 border-brand-charcoal' : 'text-brand-charcoal/60'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Search Bar & Cart */}
          <div className="hidden md:flex items-center space-x-6">
            <div className={`relative transition-all duration-300 ${isSearchFocused ? 'w-64' : 'w-48'}`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
              <input
                type="text"
                placeholder="Search..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className={`w-full bg-brand-charcoal/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none transition-all duration-300 ${
                  isSearchFocused ? 'ring-2 ring-brand-charcoal/10 shadow-lg' : ''
                }`}
              />
            </div>
            <button className="relative p-2 hover:bg-brand-charcoal/5 rounded-full transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-0 right-0 bg-brand-charcoal text-brand-offwhite text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="p-2 hover:bg-brand-charcoal/5 rounded-full">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-brand-charcoal/5 rounded-full"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-offwhite border-b border-brand-charcoal/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <div className="py-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full bg-brand-charcoal/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none"
                  />
                </div>
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => {
                    onPageChange(link.value);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-3 rounded-lg text-base font-medium ${
                    currentPage === link.value ? 'bg-brand-charcoal/5 text-brand-charcoal' : 'text-brand-charcoal/60'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
