import { motion } from 'motion/react';

export default function About() {
  return (
    <section className="py-24 bg-brand-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-8 font-display">Our Story</h2>
            <div className="space-y-6 text-lg text-brand-charcoal/80 leading-relaxed">
              <p>
                Founded in 2025, Drip was born out of a desire for simplicity in an 
                overcomplicated world. We believe that what you wear should be an 
                extension of your identity—clean, intentional, and bold.
              </p>
              <p>
                Our journey started in a small studio with a single goal: to create 
                the perfect neutral palette that complements every individual. We 
                obsess over every detail, from the weight of our cotton to the 
                subtlety of our branding.
              </p>
              <p>
                Today, Drip is more than just a clothing brand. It's a community of 
                creatives, dreamers, and doers who aren't afraid to make their mark.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/about/800/1000" 
                alt="About Drip" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Mission Statement Pull Quote */}
            <div className="absolute -bottom-10 -left-10 bg-brand-beige p-8 rounded-2xl shadow-xl max-w-xs hidden lg:block">
              <p className="text-2xl font-display font-bold italic leading-tight">
                "We don't just make clothes; we craft the canvas for your self-expression."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission Statement Block */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center bg-brand-tan/10 py-20 px-4 rounded-[3rem]"
        >
          <h3 className="text-sm uppercase tracking-[0.3em] mb-6 text-brand-charcoal/40 font-semibold">Our Mission</h3>
          <blockquote className="text-3xl md:text-5xl font-display font-medium max-w-4xl mx-auto leading-tight">
            To empower the next generation of creators through <span className="text-brand-tan">minimalist design</span> and <span className="text-brand-tan">uncompromising quality</span>.
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
