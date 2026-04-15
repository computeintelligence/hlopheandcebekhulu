import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import PageHeader from '@/components/PageHeader';
import { Target, Eye, Award, Lightbulb } from 'lucide-react';

const AboutPage = () => {
  const milestones = [
    { year: '2012', event: 'Company Established', description: 'H&C Trading Enterprise (PTY) LTD founded by Nkosinathi Cyril Thwala and Thato Tebogo Tabudi.' },
    { year: '2015', event: 'CIDB Accreditation', description: 'Achieved official CIDB grading, opening doors to larger public sector projects.' },
    { year: '2022', event: '50 RDP Houses', description: 'Successfully completed major housing project in Dannhauser Municipality.' },
    { year: '2024', event: 'Expansion', description: 'Completed another 50 RDP houses and expanded fleet with new plant equipment.' }
  ];

  const values = [
    { icon: Target, title: 'Mission', description: 'To deliver exceptional construction services with integrity, professionalism, and commitment to community development.' },
    { icon: Eye, title: 'Vision', description: 'To be the leading 100% black-owned construction enterprise in KwaZulu-Natal, known for quality and reliability.' },
    { icon: Award, title: 'Quality', description: 'Uncompromising commitment to excellence in every brick laid and every project delivered.' },
    { icon: Lightbulb, title: 'Innovation', description: 'Embracing modern construction techniques and sustainable practices for better efficiency.' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - H&C Trading Enterprise</title>
        <meta name="description" content="Learn about H&C Trading Enterprise's history, mission, and leadership. 100% Black Owned construction company in KZN." />
      </Helmet>

      <PageHeader 
        title="About Our Company"
        subtitle="Building trust through quality construction since 2012"
        image="https://images.unsplash.com/photo-1612396970400-2f359e5c5bb3"
      />

      <div className="bg-[#F4F6F7] min-h-screen">
        {/* Company Overview */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-[#1a2332] mb-6">Who We Are</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  H&C Trading Enterprise (PTY) LTD is a premier construction company established in 2012. We are a 100% Black Owned enterprise dedicated to providing exceptional construction goods and services at reasonable rates.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Based in Osizweni, KwaZulu-Natal, we specialize in the construction of buildings, civil engineering, and the supply of building materials. Our success is built on a foundation of integrity, safety, and quality workmanship.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-[#d4a574]/20 rounded-xl transform rotate-3"></div>
                <img 
                  src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/img-20260131-wa0038-KvCN3.jpg" 
                  alt="Construction Site" 
                  className="relative rounded-xl shadow-2xl w-full object-cover h-[500px]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Cards */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader title="Our Core Values" subtitle="The principles that guide our operations" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-[#F4F6F7] p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[#d4a574] group"
                >
                  <div className="mb-6 inline-block p-4 bg-white rounded-full shadow-sm group-hover:bg-[#d4a574] transition-colors duration-300">
                    <value.icon size={32} className="text-[#d4a574] group-hover:text-[#1a2332]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a2332] mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials / Compliance */}
        <section className="py-20 bg-[#1a2332] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Compliance & Accreditation</h2>
              <div className="w-24 h-1 bg-[#d4a574] mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="bg-white/10 backdrop-blur p-8 rounded-xl border border-white/20"
               >
                 <h3 className="text-xl font-bold text-[#d4a574] mb-2">CIDB Grading</h3>
                 <p className="text-2xl font-bold">3CE & 3GB</p>
                 <p className="text-sm text-gray-300 mt-2">Registration: 10023547</p>
               </motion.div>
               
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="bg-white/10 backdrop-blur p-8 rounded-xl border border-white/20"
               >
                 <h3 className="text-xl font-bold text-[#d4a574] mb-2">BEE Status</h3>
                 <p className="text-2xl font-bold">Level 1</p>
                 <p className="text-sm text-gray-300 mt-2">100% Black Owned</p>
               </motion.div>
               
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="bg-white/10 backdrop-blur p-8 rounded-xl border border-white/20"
               >
                 <h3 className="text-xl font-bold text-[#d4a574] mb-2">Company Reg</h3>
                 <p className="text-2xl font-bold">2012/189614/07</p>
                 <p className="text-sm text-gray-300 mt-2">VAT: 4740268968</p>
               </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader title="Our Journey" subtitle="Key milestones in our growth" />
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200"></div>
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`mb-12 flex items-center justify-between w-full ${
                    index % 2 === 0 ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div className="w-5/12"></div>
                  <div className="z-10 bg-[#d4a574] w-8 h-8 rounded-full border-4 border-white shadow-lg flex-shrink-0"></div>
                  <div className="w-5/12 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all border-l-4 border-[#1a2332]">
                    <span className="text-[#d4a574] font-bold text-lg mb-2 block">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-[#1a2332] mb-2">{milestone.event}</h3>
                    <p className="text-gray-600 text-sm">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;