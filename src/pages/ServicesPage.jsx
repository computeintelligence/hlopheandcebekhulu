import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '@/components/Button';
import { Building, Truck, Ruler, Layers, CheckCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const ServicesPage = () => {
  const services = [
    {
      id: 'construction',
      icon: Building,
      title: 'Building Construction',
      description: 'We deliver comprehensive building solutions for residential, commercial, and industrial projects. From foundation to roofing, we ensure quality workmanship.',
      features: ['Residential Housing (RDP & Private)', 'Commercial Buildings', 'Renovations & Alterations', 'Project Management'],
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/fd008527b58e49e1476aa68935a12fe5.jpg'
    },
    {
      id: 'civil',
      icon: Ruler,
      title: 'Civil Engineering',
      description: 'Our civil engineering division handles infrastructure development with precision. We specialize in site preparation, earthworks, and maintenance.',
      features: ['Road Construction & Maintenance', 'Drainage Systems', 'Earthworks & Excavation', 'Site Clearing'],
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/e68c2ca5360e42af97b888deb96e0b18.jpg'
    },
    {
      id: 'plant',
      icon: Truck,
      title: 'Plant & Truck Hire',
      description: 'We provide reliable plant hire services for construction and logistics. Our fleet is well-maintained and operated by skilled professionals.',
      features: ['Tipper Trucks', 'TLBs & Excavators', 'Water Tankers', 'Lowbed Services'],
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/88d631a0426f08a71c20b703c54d0bd8.jpg'
    },
    {
      id: 'materials',
      icon: Layers,
      title: 'Material Supply',
      description: 'Source high-quality building materials directly from us. We supply and deliver essential aggregates for all construction needs.',
      features: ['Sand (River, Plaster, Building)', 'Stone & Concrete Mix', 'G5/G7 Filling', 'Cement Supply'],
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/31c687a5bc0781b32e29b6d4011bc982.jpg'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - H&C Trading Enterprise</title>
        <meta name="description" content="Explore our services: Building Construction, Civil Engineering, Plant Hire, and Material Supply. Professional solutions in KZN." />
      </Helmet>

      <PageHeader 
        title="Our Services"
        subtitle="Comprehensive construction solutions tailored to your specific needs"
        image="https://images.unsplash.com/photo-1680524149532-938412e743ff"
      />

      <div className="bg-[#F4F6F7] min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative group rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                    <div className="absolute inset-0 bg-[#1a2332]/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-[#d4a574] p-3 rounded-lg text-[#1a2332]">
                      <service.icon size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]">{service.title}</h2>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={18} className="text-[#d4a574]" />
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact">
                    <Button variant="secondary" className="group">
                      Request Quote for {service.title}
                      <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#1a2332] rounded-2xl p-12 text-center text-white shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-[#d4a574] opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-[#d4a574] opacity-10 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Have a Specific Project in Mind?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
              Our team is ready to discuss your requirements and provide a detailed proposal.
            </p>
            <Link to="/contact" className="relative z-10">
              <Button variant="primary" className="px-10 py-4 text-lg">
                Talk to an Expert
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ServicesPage;