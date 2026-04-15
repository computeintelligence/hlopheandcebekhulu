import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import ContactForm from '@/components/ContactForm';
import { 
  Building, Users, Award, ShieldCheck, 
  Truck, Ruler, HardHat, CheckCircle2 
} from 'lucide-react';

const HomePage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stats = [
    { label: 'Years Experience', value: '15+', icon: Award },
    { label: 'Projects Completed', value: '100+', icon: CheckCircle2 },
    { label: 'RDP Houses Built', value: '100+', icon: Building },
    { label: 'BEE Level', value: '1', icon: ShieldCheck },
  ];

  const services = [
    { title: 'Construction', icon: Building, desc: 'Complete residential & commercial building solutions' },
    { title: 'Civil Engineering', icon: Ruler, desc: 'Infrastructure development and site preparation' },
    { title: 'Plant Hire', icon: Truck, desc: 'Reliable construction vehicle and equipment rental' },
    { title: 'Material Supply', icon: HardHat, desc: 'Quality sand, stone, and aggregate supply' },
  ];

  return (
    <>
      <Helmet>
        <title>H&C Trading Enterprise - Building Excellence</title>
        <meta name="description" content="Leading construction company in KZN specializing in building, civil engineering, and plant hire. BEE Level 1 Contributor." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center fixed-bg"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1611897910665-0c75b6952545)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2332]/95 via-[#1a2332]/85 to-[#1a2332]/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block py-1 px-3 border border-[#d4a574] text-[#d4a574] rounded-full text-sm font-semibold mb-6 tracking-wider">
              ESTABLISHED 2012
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Building The Future With <span className="text-[#d4a574]">Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-2xl font-light leading-relaxed">
              Your trusted partner for comprehensive construction services, civil engineering, and plant hire solutions in KwaZulu-Natal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-4">
                  Request a Quote
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[#1a2332]">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#F4F6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Why Choose H&C Trading" subtitle="Setting the standard in construction excellence" />
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { title: 'Expert Team', desc: 'Highly skilled professionals dedicated to quality.', icon: Users },
              { title: 'Quality Assured', desc: 'Adhering to strict safety and quality standards.', icon: CheckCircle2 },
              { title: 'On-Time Delivery', desc: 'Proven track record of meeting project deadlines.', icon: Award },
              { title: 'Accredited', desc: 'CIDB Graded 3CE, 3GB & Level 1 BEE Contributor.', icon: ShieldCheck },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 bg-white rounded-xl hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-[#d4a574]"
              >
                <div className="w-14 h-14 bg-[#1a2332] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#d4a574] transition-colors duration-300">
                  <item.icon className="text-white group-hover:text-[#1a2332] transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#1a2332] mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-20 bg-white text-[#1a2332]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a2332]">Our Core Services</h2>
            <div className="w-24 h-1 bg-[#d4a574] mx-auto"></div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-[#F4F6F7] p-8 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-[#4a7c7e]"
              >
                <service.icon className="text-[#4a7c7e] mb-6" size={40} />
                <h3 className="text-2xl font-bold mb-4 text-[#1a2332]">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <Link to="/services" className="text-[#d4a574] font-semibold hover:text-[#1a2332] transition-colors flex items-center gap-2">
                  Learn more <span className="text-lg">→</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="primary" className="px-10 py-4 text-lg">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#4a7c7e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <div className="flex justify-center mb-4">
                  <stat.icon size={40} className="opacity-90 text-[#d4a574]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base font-medium opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact Form Section */}
      <section className="py-20 bg-[#F4F6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Request A Quote" subtitle="Ready to start your project? Send us a message today." />
          <div className="max-w-3xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1599119926041-375a202d8df339)' }}
        >
          <div className="absolute inset-0 bg-[#1a2332]/90"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Immediate Assistance?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Our team is ready to help you with your construction requirements. Call us directly for urgent inquiries.
          </p>
          <a href="tel:+27676083942">
            <Button variant="primary" className="text-lg px-10 py-5 shadow-2xl">
              Call Us Now
            </Button>
          </a>
        </div>
      </section>
    </>
  );
};

export default HomePage;