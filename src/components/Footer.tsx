import { Page } from '../types';

interface FooterProps {
  onPageChange: (page: Page) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  return (
    <footer className="bg-brand-offwhite border-t border-brand-charcoal/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold tracking-tighter mb-4 font-display">DRIP</h2>
            <p className="text-brand-charcoal/60 max-w-xs mb-6">
              Minimalist clothing for the modern individual. 
              Make Your Mark with Drip.
            </p>
            <div className="flex gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-charcoal/40">EST. 2025</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Shop</h3>
            <ul className="space-y-4 text-brand-charcoal/60">
              <li><button onClick={() => onPageChange('shop')} className="hover:text-brand-charcoal transition-colors">New Arrivals</button></li>
              <li><button onClick={() => onPageChange('shop')} className="hover:text-brand-charcoal transition-colors">Best Sellers</button></li>
              <li><button onClick={() => onPageChange('shop')} className="hover:text-brand-charcoal transition-colors">Collection</button></li>
              <li><button onClick={() => onPageChange('shop')} className="hover:text-brand-charcoal transition-colors">Sale</button></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Company</h3>
            <ul className="space-y-4 text-brand-charcoal/60">
              <li><button onClick={() => onPageChange('about')} className="hover:text-brand-charcoal transition-colors">About Us</button></li>
              <li><button onClick={() => onPageChange('reviews')} className="hover:text-brand-charcoal transition-colors">Reviews</button></li>
              <li><button onClick={() => onPageChange('contact')} className="hover:text-brand-charcoal transition-colors">Contact</button></li>
              <li><button className="hover:text-brand-charcoal transition-colors">Privacy Policy</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-brand-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-brand-charcoal/40">
            &copy; 2025 Drip. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-brand-charcoal/40">
            <a href="#" className="hover:text-brand-charcoal transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">TikTok</a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
