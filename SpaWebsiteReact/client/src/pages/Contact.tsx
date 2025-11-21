import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SiInstagram, SiFacebook } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertBookingSchema } from '@shared/schema';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import PageTransition from '@/components/PageTransition';
import './Contact.css';

const bookingFormSchema = insertBookingSchema.extend({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  serviceType: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a date'),
  preferredTime: z.string().min(1, 'Please select a time'),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      serviceType: '',
      preferredDate: '',
      preferredTime: '',
      message: '',
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      return await apiRequest('POST', '/api/bookings', data);
    },
    onSuccess: () => {
      toast({
        title: 'Booking Request Submitted!',
        description: 'We will contact you shortly to confirm your appointment.',
      });
      reset();
    },
    onError: () => {
      toast({
        title: 'Booking Failed',
        description: 'Please try again or call us directly.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '+234 801 234 5678',
      link: 'tel:+2348012345678',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'hello@serenityspa.ng',
      link: 'mailto:hello@serenityspa.ng',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      details: '123 Victoria Island, Lagos',
      link: 'https://maps.google.com',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Hours',
      details: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
      link: null,
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <PageTransition>
      <div className="contact-page">
        <section className="contact-hero" data-testid="section-contact-hero">
          <div className="contact-hero-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="contact-hero-content"
          >
            <h1 className="contact-hero-title" data-testid="text-contact-title">Contact & Booking</h1>
            <p className="contact-hero-subtitle" data-testid="text-contact-subtitle">
              Schedule your wellness appointment today
            </p>
          </motion.div>
        </section>

        <section className="contact-content">
          <div className="container">
            <div className="contact-grid">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="booking-section"
              >
                <h2 className="booking-title" data-testid="text-booking-title">Book Your Treatment</h2>
                <p className="booking-subtitle" data-testid="text-booking-subtitle">
                  Fill out the form below and we'll confirm your appointment
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="booking-form" data-testid="form-booking">
                  <motion.div variants={itemVariants} className="form-group">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      data-testid="input-fullname"
                      {...register('fullName')}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="error-message">{errors.fullName.message}</p>
                    )}
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-row">
                    <div className="form-group">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        data-testid="input-phone"
                        {...register('phone')}
                        placeholder="+234 800 000 0000"
                      />
                      {errors.phone && (
                        <p className="error-message">{errors.phone.message}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        data-testid="input-email"
                        type="email"
                        {...register('email')}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="error-message">{errors.email.message}</p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-group">
                    <Label htmlFor="serviceType">Service Type *</Label>
                    <Controller
                      name="serviceType"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id="serviceType" data-testid="select-service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full-body-massage">Full Body Massage - ₦20,000</SelectItem>
                            <SelectItem value="deep-tissue">Deep Tissue Massage - ₦25,000</SelectItem>
                            <SelectItem value="manicure-pedicure">Manicure & Pedicure - ₦8,000</SelectItem>
                            <SelectItem value="aromatherapy">Aromatherapy Treatment - ₦18,000</SelectItem>
                            <SelectItem value="facial">Facial Treatment - ₦15,000</SelectItem>
                            <SelectItem value="hot-stone">Hot Stone Therapy - ₦22,000</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.serviceType && (
                      <p className="error-message" data-testid="error-servicetype">{errors.serviceType.message}</p>
                    )}
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-row">
                    <div className="form-group">
                      <Label htmlFor="preferredDate">Preferred Date *</Label>
                      <Input
                        id="preferredDate"
                        data-testid="input-date"
                        type="date"
                        {...register('preferredDate')}
                      />
                      {errors.preferredDate && (
                        <p className="error-message">{errors.preferredDate.message}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <Label htmlFor="preferredTime">Preferred Time *</Label>
                      <Input
                        id="preferredTime"
                        data-testid="input-time"
                        type="time"
                        {...register('preferredTime')}
                      />
                      {errors.preferredTime && (
                        <p className="error-message">{errors.preferredTime.message}</p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="form-group">
                    <Label htmlFor="message">Additional Message (Optional)</Label>
                    <Textarea
                      id="message"
                      data-testid="textarea-message"
                      {...register('message')}
                      placeholder="Any special requests or questions?"
                      rows={4}
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Button
                      type="submit"
                      data-testid="button-submit-booking"
                      className="w-full bg-spa-gold hover:bg-spa-gold/90 text-white"
                      disabled={bookingMutation.isPending}
                    >
                      {bookingMutation.isPending ? 'Submitting...' : 'Submit Booking Request'}
                    </Button>
                  </motion.div>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="info-section"
              >
                <div className="contact-info">
                  <h3 className="info-title">Contact Information</h3>
                  <div className="info-grid">
                    {contactInfo.map((item, index) => (
                      <Card key={index} className="info-card hover-elevate" data-testid={`card-contact-${index}`}>
                        <div className="info-icon">{item.icon}</div>
                        <div className="info-content">
                          <h4 className="info-label">{item.title}</h4>
                          {item.link ? (
                            <a
                              href={item.link}
                              className="info-value hover-elevate rounded px-2 py-1 -ml-2"
                              target={item.link.startsWith('http') ? '_blank' : undefined}
                              rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            >
                              {item.details}
                            </a>
                          ) : (
                            <p className="info-value">{item.details}</p>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>

                  <div className="social-section">
                    <h4 className="social-title">Follow Us</h4>
                    <div className="social-links">
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-social-instagram"
                        className="social-link hover-elevate"
                        aria-label="Instagram"
                      >
                        <SiInstagram size={24} />
                      </a>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-social-facebook"
                        className="social-link hover-elevate"
                        aria-label="Facebook"
                      >
                        <SiFacebook size={24} />
                      </a>
                      <a
                        href="https://wa.me/2348012345678"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-social-whatsapp"
                        className="social-link hover-elevate"
                        aria-label="WhatsApp"
                      >
                        <Phone size={24} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="map-section">
                  <h3 className="map-title">Visit Us</h3>
                  <div className="map-container">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7347446784586!2d3.42138031477482!3d6.428055995357771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1234567890"
                      width="100%"
                      height="300"
                      style={{ border: 0, borderRadius: '12px' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Serenity Spa Location"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
