import { motion } from 'motion/react';
import { REVIEWS } from '../constants';
import { Star } from 'lucide-react';

export default function Reviews() {
  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Community Voice</h2>
          
          {/* Summary Rating Bar */}
          <div className="inline-flex items-center gap-4 bg-brand-charcoal/5 px-8 py-4 rounded-full mb-8">
            <div className="flex text-brand-tan">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-xl font-bold font-display">4.8/5</span>
            <span className="text-brand-charcoal/40 text-sm">Based on 1,200+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-brand-charcoal/5"
            >
              <div className="flex text-brand-tan mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-brand-charcoal/80 mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-beige flex items-center justify-center font-bold text-brand-charcoal/40">
                  {review.name.charAt(0)}
                </div>
                <span className="font-medium">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
