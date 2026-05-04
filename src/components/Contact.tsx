import { motion } from 'motion/react';
import { contacts } from '../data';
import { MapPin, Phone, Mail, Globe, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-accent uppercase mb-3">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6">Let's Work Together</h3>
          <p className="text-lg text-gray-600">Have questions about our products or want to discuss export opportunities? Our team is ready to assist you.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 h-full">
              <h4 className="text-2xl font-bold font-heading text-brand-dark mb-8">Contact Information</h4>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Headquarters</h5>
                    <p className="text-gray-600">{contacts.address}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Email & Web</h5>
                    <a href={`mailto:${contacts.email}`} className="block text-brand-accent hover:underline mb-1">{contacts.email}</a>
                    <a href={`https://${contacts.website}`} target="_blank" rel="noopener noreferrer" className="block text-brand-accent hover:underline">{contacts.website}</a>
                  </div>
                </div>
              </div>

              <hr className="my-8 border-gray-200" />

              <h4 className="text-xl font-bold font-heading text-brand-dark mb-6">Leadership Team</h4>
              <div className="space-y-6">
                {contacts.founders.map((founder, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-xl border border-gray-100">
                    <div>
                      <p className="font-bold text-gray-900">{founder.name}</p>
                      <p className="text-sm font-medium text-brand-accent">{founder.role}</p>
                    </div>
                    <div className="mt-2 sm:mt-0 text-right">
                      <a href={`tel:${founder.phone.replace(/\s+/g, '')}`} className="block text-gray-600 hover:text-brand-accent text-sm pb-1 flex justify-end gap-2 items-center"><Phone size={14}/>{founder.phone}</a>
                      <a href={`mailto:${founder.email}`} className="block text-gray-600 hover:text-brand-accent text-sm flex justify-end gap-2 items-center"><Mail size={14}/>{founder.email}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
              <h4 className="text-2xl font-bold font-heading text-brand-dark mb-6">Send us a Message</h4>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all" placeholder="john@company.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all text-gray-700">
                    <option>Product Inquiry</option>
                    <option>Export Services</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>

                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold transition-colors">
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
