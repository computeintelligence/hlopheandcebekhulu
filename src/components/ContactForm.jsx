import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/components/ui/use-toast';

const ContactForm = ({ className = '' }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Invalid email address";
    if (!formData.message.trim()) return "Message is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      toast({
        title: 'Validation Error',
        description: validationError,
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Using FormSubmit AJAX endpoint with the requested email
      const response = await fetch("https://formsubmit.co/ajax/latterglorypublishers.office@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not provided",
          subject: formData.subject || "General Inquiry",
          message: formData.message,
          _captcha: "false",
          _template: "table",
          _subject: `New Contact Form Submission: ${formData.subject || 'General Inquiry'}`
        })
      });

      if (response.ok) {
        toast({
          title: 'Message Sent Successfully!',
          description: 'Thank you for contacting us. We will get back to you shortly.',
          variant: 'default',
          className: 'bg-green-600 text-white border-green-700' 
        });
        // Clear form fields
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }

    } catch (error) {
      console.error('Submission Error:', error);
      toast({
        title: 'Failed to send message',
        description: 'Something went wrong. Please try again later or contact us directly via phone.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-xl shadow-xl p-8 md:p-10 border-t-4 border-[#d4a574] ${className}`}
    >
      <h3 className="text-2xl font-bold text-[#1a2332] mb-2">Send Us a Message</h3>
      <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F4F6F7] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all"
              placeholder="John Doe"
              disabled={isSubmitting}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F4F6F7] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all"
              placeholder="+27..."
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F4F6F7] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all"
              placeholder="john@example.com"
              disabled={isSubmitting}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="subject" className="block text-sm font-semibold text-gray-700">Subject</label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F4F6F7] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all"
              disabled={isSubmitting}
            >
              <option value="">Select a topic</option>
              <option value="Quote">Request a Quote</option>
              <option value="Inquiry">General Inquiry</option>
              <option value="Career">Careers</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className="w-full px-4 py-3 bg-[#F4F6F7] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all resize-none"
            placeholder="Tell us about your project..."
            disabled={isSubmitting}
            required
          ></textarea>
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full md:w-auto px-8 py-4 flex items-center justify-center space-x-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={20} />
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
};

export default ContactForm;