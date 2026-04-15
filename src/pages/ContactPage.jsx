import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us - H&C Trading Enterprise</title>
        <meta name="description" content="Get in touch with H&C Trading Enterprise in Osizweni, KZN. Phone: +27 67 608 3942, Email: admin@hlopheandcebekhulu.co.za" />
      </Helmet>

      <PageHeader 
        title="Get In Touch"
        subtitle="We're here to answer your questions and discuss your construction needs"
        image="https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2"
      />

      <div className="bg-[#F4F6F7] min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-[#d4a574]"
              >
                <h3 className="text-xl font-bold text-[#1a2332] mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#d4a574]/10 p-3 rounded-lg text-[#d4a574]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Call Us</p>
                      <p className="text-[#1a2332] font-semibold text-lg">+27 67 608 3942</p>
                      <p className="text-[#1a2332] font-semibold text-lg">+27 72 376 8792</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#d4a574]/10 p-3 rounded-lg text-[#d4a574]">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Email Us</p>
                      <a href="mailto:admin@hlopheandcebekhulu.co.za" className="text-[#1a2332] font-semibold hover:text-[#d4a574] transition-colors break-all">
                        admin@hlopheandcebekhulu.co.za
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#d4a574]/10 p-3 rounded-lg text-[#d4a574]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Visit Us</p>
                      <p className="text-[#1a2332] font-semibold">
                        1778 Ward 30<br />Osizweni, KZN<br />Amajuba District
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-[#1a2332] p-8 rounded-xl shadow-lg text-white"
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Clock size={20} className="text-[#d4a574]" /> Business Hours
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-[#d4a574]">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Saturday</span>
                    <span className="font-semibold text-[#d4a574]">09:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="opacity-70">Closed</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form Component */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;