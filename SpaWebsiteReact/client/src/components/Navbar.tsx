import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/">
            <span data-testid="link-home-logo" className="flex items-center space-x-2 hover-elevate rounded-md px-3 py-2 -ml-3 cursor-pointer">
              <span className="text-2xl font-bold text-spa-brown">Serenity Spa</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                <span
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                  className={`px-4 py-2 rounded-md text-base font-medium transition-colors hover-elevate cursor-pointer ${
                    location.pathname === link.path
                      ? 'text-spa-green font-semibold'
                      : 'text-spa-brown/80'
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link to="/contact">
              <Button
                data-testid="button-book-now-nav"
                className="ml-4 bg-spa-gold hover:bg-spa-gold/90 text-white"
              >
                Book Now
              </Button>
            </Link>
          </div>

          <button
            data-testid="button-mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-spa-brown hover-elevate active-elevate-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-spa-beige/30 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={link.path}>
                    <span
                      data-testid={`link-mobile-${link.label.toLowerCase()}`}
                      className={`block px-4 py-3 rounded-md text-base font-medium hover-elevate cursor-pointer ${
                        location.pathname === link.path
                          ? 'bg-spa-green/10 text-spa-green font-semibold'
                          : 'text-spa-brown'
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <Link to="/contact">
                  <Button
                    data-testid="button-book-now-mobile"
                    className="w-full bg-spa-gold hover:bg-spa-gold/90 text-white"
                  >
                    Book Now
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
