import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';
import './Gallery.css';

export default function Gallery() {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&auto=format&fit=crop',
      title: 'Relaxing Massage Room',
      category: 'Treatment Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&auto=format&fit=crop',
      title: 'Aromatherapy Oils',
      category: 'Products',
    },
    {
      url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&auto=format&fit=crop',
      title: 'Pedicure Station',
      category: 'Beauty Services',
    },
    {
      url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&auto=format&fit=crop',
      title: 'Spa Ambience',
      category: 'Atmosphere',
    },
    {
      url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop',
      title: 'Tranquil Environment',
      category: 'Atmosphere',
    },
    {
      url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop',
      title: 'Facial Treatment',
      category: 'Skincare',
    },
    {
      url: 'https://images.unsplash.com/photo-1598678962621-eae9c9e6e44e?w=800&auto=format&fit=crop',
      title: 'Hot Stone Therapy',
      category: 'Specialty Treatments',
    },
    {
      url: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&auto=format&fit=crop',
      title: 'Wellness Lounge',
      category: 'Facilities',
    },
    {
      url: 'https://images.unsplash.com/photo-1596178060810-e5a1d7f0b2e4?w=800&auto=format&fit=crop',
      title: 'Herbal Treatments',
      category: 'Products',
    },
    {
      url: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800&auto=format&fit=crop',
      title: 'Reception Area',
      category: 'Facilities',
    },
    {
      url: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&auto=format&fit=crop',
      title: 'Relaxation Corner',
      category: 'Atmosphere',
    },
    {
      url: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&auto=format&fit=crop',
      title: 'Premium Products',
      category: 'Products',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <PageTransition>
      <div className="gallery-page">
        <section className="gallery-hero" data-testid="section-gallery-hero">
          <div className="gallery-hero-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="gallery-hero-content"
          >
            <h1 className="gallery-hero-title" data-testid="text-gallery-title">Gallery</h1>
            <p className="gallery-hero-subtitle" data-testid="text-gallery-subtitle">
              Take a visual tour of our serene spa sanctuary
            </p>
          </motion.div>
        </section>

        <section className="gallery-content">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="section-title">Experience Serenity</h2>
              <p className="section-subtitle">
                Explore our peaceful environment and premium facilities
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="gallery-grid"
            >
              {galleryImages.map((image, index) => (
                <motion.div key={index} variants={imageVariants}>
                  <Card className="gallery-item hover-elevate" data-testid={`card-gallery-${index}`}>
                    <div className="gallery-image-container">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="gallery-image"
                        loading="lazy"
                      />
                      <div className="gallery-overlay">
                        <div className="gallery-info">
                          <p className="gallery-category">{image.category}</p>
                          <h3 className="gallery-title">{image.title}</h3>
                        </div>
                      </div>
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
              className="gallery-cta"
            >
              <h3 className="cta-title">Ready to Experience It Yourself?</h3>
              <p className="cta-text">
                Visit us today and discover why Serenity Spa is Lagos' premier wellness destination.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
