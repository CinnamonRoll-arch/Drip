import { motion } from 'motion/react';

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative min-height-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-brand-offwhite py-20">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] bg-brand-beige/20 rounded-[40%] blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, -5, 0],
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -bottom-1/2 -right-1/4 w-[150%] h-[150%] bg-brand-tan/10 rounded-[40%] blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-8xl md:text-[12rem] font-bold tracking-tighter leading-none mb-6 font-display">
            DRIP
          </h1>
          <p className="text-xl md:text-3xl font-light tracking-widest uppercase mb-12 text-brand-charcoal/60">
            Make Your Mark
          </p>
          <button 
            onClick={onShopNow}
            className="pill-button pill-button-primary text-lg px-12 py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
          >
            Shop Now
          </button>
        </motion.div>

        {/* Featured Image Grid Preview */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-brand-beige shadow-lg">
            <img src="https://media.istockphoto.com/id/1284839442/photo/street-style-shoot-woman-on-pink-wall-swag-girl-wearing-jeans-jacket-grey-dress-sunglass.jpg?s=612x612&w=0&k=20&c=TC_BXO4OCjtpI7dPsMbhue0LmSwDCEsWZzhSJrnvK_Y=" alt="Fashion 1" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-brand-cream shadow-lg mt-8">
            <img src="https://www.mode.co.nz/var/files/exim/backup/home/mens-clothing-nz-12-25.jpg" alt="Fashion 2" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-brand-tan shadow-lg">
            <img src="https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/2025/DECEMBER/9/haFWD4ZP_dd2f3312b271438cbc1a098caa03d18f.jpg" alt="Fashion 3" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-brand-beige shadow-lg mt-8">
            <img src="https://www.shutterstock.com/shutterstock/photos/1390367717/display_1500/stock-photo-handsome-male-model-in-fashionable-clothes-1390367717.jpg" alt="Fashion 4" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
