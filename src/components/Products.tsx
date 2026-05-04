import { motion } from 'motion/react';
import { products } from '../data';
import { Fish, Waves } from 'lucide-react';

export default function Products() {
  const categories = [products.fish, products.fillets, products.ceph, products.shrimp];

  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-3 flex items-center justify-center gap-2">
            <Fish size={18} /> Our Catalog
          </h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6">Premium Seafood Collection</h3>
          <p className="text-lg text-gray-600">Explore our diverse range of sustainably sourced seafood, processed and packed to meet international standards.</p>
        </div>

        <div className="space-y-20">
          {categories.map((category, catIdx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <h4 className="text-3xl font-heading font-bold text-brand-dark">{category.title}</h4>
                <div className="flex-1 h-px bg-gray-200"></div>
                {category.forms && (
                  <span className="text-sm font-medium text-brand-accent bg-brand-accent/10 px-4 py-1.5 rounded-full hidden md:inline-block">
                    {category.forms.join(' • ')}
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative overflow-hidden">
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-bl-[100px] -z-10 group-hover:bg-brand-accent/10 transition-colors"></div>
                    
                    <h5 className="font-bold text-lg text-brand-dark mb-1">{item.name}</h5>
                    <p className="text-sm text-gray-500 italic font-serif mb-4">{item.scientific}</p>
                    
                    {item.details && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {item.details.map((detail, dIdx) => (
                          <span key={dIdx} className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {detail}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
