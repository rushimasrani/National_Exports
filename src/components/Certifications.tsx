import { motion } from 'motion/react';
import { certifications } from '../data';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 brand-gradient relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-brand-accent mb-6">
              <ShieldCheck size={18} />
              <span className="text-sm font-medium tracking-wide uppercase">Quality Assurance</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Global Standards, Guaranteed.</h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We proudly partner with suppliers holding international food safety certifications, ensuring that every product meets the highest global standards for quality and safety.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl flex items-center gap-4 hover:bg-white/20 transition-colors">
                <CheckCircle2 className="text-brand-accent flex-shrink-0" size={28} />
                <span className="text-white font-semibold text-lg">{cert}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
