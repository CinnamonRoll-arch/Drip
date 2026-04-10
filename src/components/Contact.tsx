import { motion } from 'motion/react';
import { Instagram, Twitter, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-bold font-display">Get in Touch</h2>
          <div className="w-20 h-1 bg-brand-tan mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT SIDE: Google Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-8 rounded-[12px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-brand-charcoal/5"
          >
            <div className="overflow-hidden rounded-lg">
              <iframe 
                src="https://docs.google.com/forms/d/e/1FAIpQLScXNbjA3GBXjNN-t3OdeFZ6u1fRNU2x_6RvLeCvlPwFyBGx9A/viewform?embedded=true" 
                width="100%" 
                height="700" 
                className="w-full"
                style={{ border: 0 }}
                title="Contact Form"
              >
                Loading…
              </iframe>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Premium Newsletter & Socials */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-brand-beige to-brand-cream p-10 md:p-14 rounded-[16px] shadow-sm border border-brand-charcoal/5 relative overflow-hidden group"
            >
              {/* Decorative background element */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-tan/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4 font-display">Join the Drip</h3>
                <p className="text-brand-charcoal/70 mb-10 text-lg leading-relaxed">
                  Subscribe to our newsletter for exclusive drops, 
                  style guides, and early access to sales. Be part of the movement.
                </p>
                <div className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full bg-white border border-brand-charcoal/10 rounded-full px-8 py-4 focus:ring-2 focus:ring-brand-charcoal/20 transition-all outline-none shadow-sm"
                  />
                  <button className="pill-button pill-button-primary w-full flex items-center justify-center gap-3 py-5 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all">
                    <Send className="w-5 h-5" />
                    Subscribe Now
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Social Links Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left px-4"
            >
              <h4 className="text-xs uppercase tracking-[0.3em] mb-8 text-brand-charcoal/40 font-bold">Follow Our Journey</h4>
              <div className="flex justify-center lg:justify-start gap-8">
                <a href="#" className="group flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-charcoal group-hover:text-brand-offwhite transition-all duration-300 border border-brand-charcoal/5">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-charcoal/40 group-hover:text-brand-charcoal transition-colors">Instagram</span>
                </a>
                <a href="#" className="group flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-charcoal group-hover:text-brand-offwhite transition-all duration-300 border border-brand-charcoal/5">
                    <Twitter className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-charcoal/40 group-hover:text-brand-charcoal transition-colors">Twitter</span>
                </a>
                <a href="#" className="group flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-charcoal group-hover:text-brand-offwhite transition-all duration-300 border border-brand-charcoal/5">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                    </svg>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-charcoal/40 group-hover:text-brand-charcoal transition-colors">TikTok</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
