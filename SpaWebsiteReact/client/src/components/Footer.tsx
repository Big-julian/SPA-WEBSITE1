import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { SiInstagram, SiFacebook } from 'react-icons/si';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-spa-brown text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-spa-gold mb-4">Serenity Spa</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Experience the perfect blend of traditional Nigerian wellness and modern spa luxury. Your journey to complete relaxation starts here.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
                className="p-2 rounded-md bg-white/10 hover:bg-spa-gold transition-colors hover-elevate"
                aria-label="Instagram"
              >
                <SiInstagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-facebook"
                className="p-2 rounded-md bg-white/10 hover:bg-spa-gold transition-colors hover-elevate"
                aria-label="Facebook"
              >
                <SiFacebook size={24} />
              </a>
              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp"
                className="p-2 rounded-md bg-white/10 hover:bg-spa-gold transition-colors hover-elevate"
                aria-label="WhatsApp"
              >
                <Phone size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-spa-gold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Us' },
                { path: '/services', label: 'Services' },
                { path: '/gallery', label: 'Gallery' },
                { path: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <span
                      data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                      className="text-white/80 hover:text-spa-gold transition-colors hover-elevate inline-block rounded px-2 py-1 -ml-2 cursor-pointer"
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-spa-gold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-spa-gold mt-1 flex-shrink-0" size={20} />
                <span className="text-white/80">
                  123 Victoria Island, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-spa-gold mt-1 flex-shrink-0" size={20} />
                <span className="text-white/80">+234 801 234 5678</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-spa-gold mt-1 flex-shrink-0" size={20} />
                <span className="text-white/80">hello@serenityspa.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/60">
            © {currentYear} Serenity Spa Lagos. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
