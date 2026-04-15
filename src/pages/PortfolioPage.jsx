import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/fd008527b58e49e1476aa68935a12fe5.jpg',
      title: 'Residential Housing Development',
      description: 'Construction of low-cost housing units with precision brickwork.',
      year: '2022',
      category: 'Residential'
    },
    {
      id: 2,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/b61bf0b117070ccd92c32166d5ff5e12.jpg',
      title: 'Wall Construction Phase',
      description: 'Skilled laborers working on brick wall structures for community housing.',
      year: '2024',
      category: 'Residential'
    },
    {
      id: 3,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/c4be128f09b72aabc27b13cbf6da54d4.jpg',
      title: 'Infrastructure Drainage',
      description: 'Construction of brick reinforced manhole and drainage systems.',
      year: '2023',
      category: 'Infrastructure'
    },
    {
      id: 4,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/e68c2ca5360e42af97b888deb96e0b18.jpg',
      title: 'Road & Curb Works',
      description: 'Infrastructure development including curbing and paving preparation.',
      year: '2023',
      category: 'Infrastructure'
    },
    {
      id: 5,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/44fb868c5b7a552c1acaf1166fb312ce.jpg',
      title: 'Curb Laying Project',
      description: 'Precision curb laying for new municipal road infrastructure.',
      year: '2023',
      category: 'Infrastructure'
    },
    {
      id: 6,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/83aa7c0e1316b62cd35a067230586ff9.jpg',
      title: 'Trench Excavation',
      description: 'Deep trench excavation for pipeline and utility installation.',
      year: '2023',
      category: 'Commercial'
    },
    {
      id: 7,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/7591847276c18757c7c6f97213daa26e.jpg',
      title: 'Pipeline Installation',
      description: 'Large scale pipe lifting and installation for water infrastructure.',
      year: '2023',
      category: 'Infrastructure'
    },
    {
      id: 8,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/43cd9b8bfaf34ba35c3e1935f579d9b2.jpg',
      title: 'Site Clearing & Mixing',
      description: 'On-site concrete mixing and preparation by skilled workforce.',
      year: '2022',
      category: 'Commercial'
    },
    {
      id: 9,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/88d631a0426f08a71c20b703c54d0bd8.jpg',
      title: 'Material Delivery',
      description: 'Loading and transport of building blocks to construction sites.',
      year: '2024',
      category: 'Supply'
    },
    {
      id: 10,
      image: 'https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/31c687a5bc0781b32e29b6d4011bc982.jpg',
      title: 'Block Supply',
      description: 'Quality building blocks ready for distribution and supply.',
      year: '2024',
      category: 'Supply'
    }
  ];

  const filters = ['All', 'Residential', 'Commercial', 'Infrastructure', 'Supply'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Portfolio - H&C Trading Enterprise</title>
        <meta name="description" content="View our completed construction projects in KZN. RDP housing, commercial builds, and infrastructure development." />
      </Helmet>

      <PageHeader 
        title="Our Portfolio"
        subtitle="A showcase of our commitment to excellence and community development"
        image="https://images.unsplash.com/photo-1521650775848-620150d73160"
      />

      <div className="bg-[#F4F6F7] min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 text-sm md:text-base ${
                  activeFilter === filter
                    ? 'bg-[#d4a574] text-[#1a2332] shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#1a2332]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                      <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="inline-block px-3 py-1 bg-[#d4a574] rounded-full text-xs font-bold mb-3 text-[#1a2332]">
                          {project.year}
                        </span>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-[#1a2332] group-hover:text-[#d4a574] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PortfolioPage;