import { motion } from 'motion/react';
import { brandInfo } from '../data';
import { Target, Compass, ShieldCheck } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Compass className="w-8 h-8 text-brand-accent" />,
      title: "Our Mission",
      description: "To constantly provide best quality products and services to our customers while operating with Trust & Honesty, Quality & Integrity, and Care & Unity."
    },
    {
      icon: <Target className="w-8 h-8 text-brand-accent" />,
      title: "Our Vision",
      description: "To become the leading provider of high-quality seafood products, known for our commitment to sustainability, innovation and customer service."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-accent" />,
      title: "Our Team",
      description: "A highly skilled team of experts in procurement, processing, packaging, inspection, and shipping, committed to delivering exceptional quality."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-3">About Us</h2>
            <h3 className="text-4xl font-heading font-bold text-brand-dark mb-6">Our Brand Story</h3>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {brandInfo.story.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "font-medium text-gray-800 text-lg" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex gap-6 p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center">
                  {value.icon}
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold text-brand-dark mb-2">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
