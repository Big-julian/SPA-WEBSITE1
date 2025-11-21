import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PageTransition from '@/components/PageTransition';
import './Services.css';

export default function Services() {
  const services = [
    {
      name: 'Full Body Massage',
      price: '₦20,000',
      duration: '60 minutes',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&auto=format&fit=crop',
      description: 'Experience total relaxation with our signature full body massage. Our expert therapists use techniques to relieve muscle tension, improve circulation, and restore balance to your body.',
    },
    {
      name: 'Deep Tissue Massage',
      price: '₦25,000',
      duration: '75 minutes',
      image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&auto=format&fit=crop',
      description: 'Target chronic pain and muscle knots with our therapeutic deep tissue massage. Perfect for athletes and those with persistent muscle tension.',
    },
    {
      name: 'Manicure & Pedicure',
      price: '₦8,000',
      duration: '45 minutes',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&auto=format&fit=crop',
      description: 'Pamper your hands and feet with our luxurious manicure and pedicure service. Includes nail shaping, cuticle care, exfoliation, and polish.',
    },
    {
      name: 'Aromatherapy Treatment',
      price: '₦18,000',
      duration: '60 minutes',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&auto=format&fit=crop',
      description: 'Harmonize your mind and body with our aromatherapy massage using premium essential oils. Each blend is customized to your wellness needs.',
    },
    {
      name: 'Facial Treatment',
      price: '₦15,000',
      duration: '60 minutes',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop',
      description: 'Rejuvenate your skin with our customized facial treatments. Deep cleansing, exfoliation, and nourishment for a radiant, healthy glow.',
    },
    {
      name: 'Hot Stone Therapy',
      price: '₦22,000',
      duration: '75 minutes',
      image: 'https://images.unsplash.com/photo-1598678962621-eae9c9e6e44e?w=800&auto=format&fit=crop',
      description: 'Melt away stress with heated volcanic stones placed on key points of your body. Promotes deep muscle relaxation and improved energy flow.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <PageTransition>
      <div className="services-page">
        <section className="services-hero" data-testid="section-services-hero">
          <div className="services-hero-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="services-hero-content"
          >
            <h1 className="services-hero-title" data-testid="text-services-title">Our Services</h1>
            <p className="services-hero-subtitle" data-testid="text-services-subtitle">
              Discover our range of premium wellness treatments
            </p>
          </motion.div>
        </section>

        <section className="services-content">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="section-title">Choose Your Perfect Treatment</h2>
              <p className="section-subtitle">
                All treatments include complimentary herbal tea and access to our relaxation lounge
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="services-grid"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="service-card hover-elevate" data-testid={`card-service-${index}`}>
                    <div className="service-image-container">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="service-image"
                      />
                      <div className="service-duration">{service.duration}</div>
                    </div>
                    <div className="service-content">
                      <h3 className="service-name">{service.name}</h3>
                      <p className="service-price">{service.price}</p>
                      <p className="service-description">{service.description}</p>
                      <Link href="/contact">
                        <Button
                          data-testid={`button-book-service-${index}`}
                          className="w-full mt-4 bg-spa-green hover:bg-spa-green/90 text-white"
                        >
                          Book This Service <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="services-note"
            >
              <p className="note-text">
                Not sure which treatment is right for you? Our wellness consultants are happy to help you choose. Call us at +234 801 234 5678 or visit our spa for a personalized consultation.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
