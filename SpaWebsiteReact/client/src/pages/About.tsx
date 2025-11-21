import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import PageTransition from '@/components/PageTransition';
import './About.css';

export default function About() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Our Mission',
      description: 'To provide world-class wellness services that honor Nigerian beauty traditions while embracing modern spa innovations, creating a sanctuary of peace and rejuvenation.',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Our Vision',
      description: 'To be Lagos premier destination for holistic wellness, setting the standard for excellence in spa treatments and customer care across Nigeria.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Our Values',
      description: 'Excellence, authenticity, care, and respect guide everything we do. We believe in the healing power of touch and the importance of self-care.',
    },
  ];

  const therapists = [
    {
      name: 'Amina Okafor',
      specialty: 'Senior Massage Therapist',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop',
      bio: 'With over 10 years of experience, Amina specializes in deep tissue and aromatherapy massage techniques.',
    },
    {
      name: 'Chioma Adeyemi',
      specialty: 'Beauty & Skincare Expert',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop',
      bio: 'Chioma brings 8 years of expertise in facial treatments and skincare, helping clients achieve radiant, healthy skin.',
    },
    {
      name: 'Folake Ibrahim',
      specialty: 'Wellness Coordinator',
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&auto=format&fit=crop',
      bio: 'Folake creates personalized wellness programs combining traditional healing with modern spa therapies.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const rightSlideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <PageTransition>
      <div className="about-page">
        <section className="about-hero" data-testid="section-about-hero">
          <div className="about-hero-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="about-hero-content"
          >
            <h1 className="about-hero-title" data-testid="text-about-title">About Serenity Spa</h1>
            <p className="about-hero-subtitle" data-testid="text-about-subtitle">
              Where tradition meets tranquility
            </p>
          </motion.div>
        </section>

        <section className="story-section">
          <div className="container">
            <div className="story-grid">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="story-image-container"
              >
                <img
                  src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&auto=format&fit=crop"
                  alt="Spa interior"
                  className="story-image"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="story-content"
              >
                <h2 className="story-title" data-testid="text-story-title">Our Story</h2>
                <p className="story-text" data-testid="text-story-paragraph-1">
                  Founded in 2015, Serenity Spa was born from a vision to create a haven of peace in the heart of Lagos. Our founders, inspired by traditional Nigerian wellness practices and world-class spa experiences, set out to build something truly special.
                </p>
                <p className="story-text">
                  Today, we are proud to serve thousands of satisfied clients who trust us with their wellness journey. Our state-of-the-art facility combines modern luxury with warm Nigerian hospitality, creating an atmosphere where you can truly let go and relax.
                </p>
                <p className="story-text">
                  Every treatment is thoughtfully designed to honor your body, mind, and spirit. We use only premium organic products, many sourced from local Nigerian producers, ensuring authenticity and quality in every service we provide.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="values-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="section-title">Our Mission, Vision & Values</h2>
              <p className="section-subtitle">
                Guiding principles that shape our commitment to excellence
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="values-grid"
            >
              {values.map((value, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="value-card hover-elevate" data-testid={`card-value-${index}`}>
                    <div className="value-icon">{value.icon}</div>
                    <h3 className="value-title">{value.title}</h3>
                    <p className="value-description">{value.description}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="team-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Users className="team-icon" />
              <h2 className="section-title">Meet Our Wellness Experts</h2>
              <p className="section-subtitle">
                Certified professionals dedicated to your well-being
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="therapists-grid"
            >
              {therapists.map((therapist, index) => (
                <motion.div
                  key={index}
                  variants={index % 2 === 0 ? itemVariants : rightSlideVariants}
                >
                  <Card className="therapist-card hover-elevate" data-testid={`card-therapist-${index}`}>
                    <div className="therapist-image-container">
                      <img
                        src={therapist.image}
                        alt={therapist.name}
                        className="therapist-image"
                      />
                    </div>
                    <div className="therapist-content">
                      <h3 className="therapist-name">{therapist.name}</h3>
                      <p className="therapist-specialty">{therapist.specialty}</p>
                      <p className="therapist-bio">{therapist.bio}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
