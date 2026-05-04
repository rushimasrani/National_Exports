import { contacts } from '../data';
import { Anchor } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Anchor className="text-brand-accent h-8 w-8" />
              <span className="text-white font-heading font-bold text-2xl tracking-wide">
                National<span className="font-light">Exports</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Your seafood adventure starts here. Premium quality seafood, sustainably sourced and globally delivered.
            </p>
            <div className="flex gap-4">
              {contacts.socials.map((social, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-accent transition-colors">
                  {/* Just using initial letter for simplicity instead of loading all icons */}
                  <span className="text-sm font-bold">{social.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold font-heading mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Products', 'Certifications', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-brand-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-heading mb-6 tracking-wide">Products</h4>
            <ul className="space-y-3">
              {['Premium Fish', 'Fillets & Steaks', 'Cephalopods', 'Shrimp & Crustaceans'].map((link) => (
                <li key={link}>
                  <a href="#products" className="text-gray-400 hover:text-brand-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} National Exports. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
