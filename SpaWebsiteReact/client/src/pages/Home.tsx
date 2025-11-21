import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Sparkles, Heart, Award, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';
import './Home.css';

export default function Home() {
  const highlights = [
    {
      icon: <Sparkles className="w-8 h-8 text-spa-gold" />,
      title: 'Premium Treatments',
      description: 'Experience world-class spa services tailored to Nigerian beauty and wellness traditions.',
    },
    {
      icon: <Heart className="w-8 h-8 text-spa-gold" />,
      title: 'Expert Therapists',
      description: 'Our certified wellness professionals bring years of experience and genuine care.',
    },
    {
      icon: <Award className="w-8 h-8 text-spa-gold" />,
      title: 'Quality Guarantee',
      description: 'We use only premium organic products and maintain the highest hygiene standards.',
    },
  ];

  const featuredTreatments = [
    {
      name: 'Full Body Massage',
      price: '₦20,000',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&auto=format&fit=crop',
      description: 'Relieve tension and stress with our signature full body massage therapy.',
    },
    {
      name: 'Aromatherapy',
      price: '₦18,000',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&auto=format&fit=crop',
      description: 'Restore balance and harmony through the power of essential oils and therapeutic touch.',
    },
    {
      name: 'Facial Treatment',
      price: '₦15,000',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop',
      description: 'Rejuvenate your skin with our customized facial treatments for glowing results.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <PageTransition>
      <div className="home-page">
        <section className="hero-section" data-testid="section-hero">
          <div className="hero-overlay" />
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-text"
            >
              <h1 className="hero-title" data-testid="text-hero-title">
                Your Journey to Wellness Begins Here
              </h1>
              <p className="hero-subtitle" data-testid="text-hero-subtitle">
                Experience the finest spa and wellness treatments in Lagos. Relax, rejuvenate, and rediscover your inner peace.
              </p>
              <div className="hero-buttons">
                <Link href="/contact">
                  <Button
                    data-testid="button-book-treatment"
                    size="lg"
                    className="bg-spa-gold hover:bg-spa-gold/90 text-white text-lg px-8 py-6"
                  >
                    Book Treatment
                  </Button>
                </Link>
                <Link href="/services">
                  <Button
                    data-testid="button-view-services"
                    size="lg"
                    variant="outline"
                    className="text-white border-white/80 hover:bg-white/10 text-lg px-8 py-6 backdrop-blur-sm bg-white/5"
                  >
                    View Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="highlights-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="section-title">Why Choose Serenity Spa</h2>
              <p className="section-subtitle">
                We combine traditional Nigerian wellness wisdom with modern spa luxury
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="highlights-grid"
            >
              {highlights.map((highlight, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="highlight-card hover-elevate" data-testid={`card-highlight-${index}`}>
                    <div className="highlight-icon">{highlight.icon}</div>
                    <h3 className="highlight-title">{highlight.title}</h3>
                    <p className="highlight-description">{highlight.description}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="featured-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="section-title">Featured Treatments</h2>
              <p className="section-subtitle">
                Discover our most popular wellness services
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="treatments-grid"
            >
              {featuredTreatments.map((treatment, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="treatment-card hover-elevate overflow-hidden" data-testid={`card-treatment-${index}`}>
                    <div className="treatment-image-container">
                      <img
                        src={treatment.image}
                        alt={treatment.name}
                        className="treatment-image"
                      />
                    </div>
                    <div className="treatment-content">
                      <h3 className="treatment-name">{treatment.name}</h3>
                      <p className="treatment-price">{treatment.price}</p>
                      <p className="treatment-description">{treatment.description}</p>
                      <Link href="/contact">
                        <Button
                          data-testid={`button-book-${index}`}
                          className="w-full mt-4 bg-spa-green hover:bg-spa-green/90 text-white"
                        >
                          Book Now <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="guarantee-section" data-testid="section-guarantee">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="guarantee-content"
          >
            <Award className="guarantee-icon" data-testid="icon-guarantee" />
            <h2 className="guarantee-title" data-testid="text-guarantee-title">Our Wellness Guarantee</h2>
            <p className="guarantee-text" data-testid="text-guarantee-description">
              We are committed to providing you with an exceptional spa experience. Every treatment is performed by certified professionals using premium organic products. Your satisfaction and well-being are our top priorities.
            </p>
            <Link href="/about">
              <Button
                data-testid="button-learn-more"
                size="lg"
                className="bg-spa-gold hover:bg-spa-gold/90 text-white"
              >
                Learn More About Us
              </Button>
            </Link>
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
}
