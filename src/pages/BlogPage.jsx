import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';

const BlogPage = () => {
  const posts = [
    {
      id: 1,
      title: "Leading Construction Company in South Africa: Hlophe and Cebekhulu Trading Enterprise",
      excerpt: "Discover our 12+ years of professional construction excellence. We specialize in site preparation, excavation, foundation work, and infrastructure development across South Africa.",
      date: "February 13, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1697052353856-dbc9b913fd18",
      category: "Company News",
      slug: "/blog/leading-construction-company-south-africa"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Blog & Insights - H&C Trading Enterprise</title>
        <meta name="description" content="Latest news, construction insights, and updates from Hlophe and Cebekhulu Trading Enterprise." />
      </Helmet>

      <PageHeader 
        title="News & Insights" 
        subtitle="Staying ahead with the latest trends in construction and engineering"
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070"
      />

      <div className="bg-[#F4F6F7] min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Latest Updates" 
            subtitle="Explore our featured articles and industry announcements" 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full group"
              >
                <Link to={post.slug} className="relative h-64 overflow-hidden block">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-[#d4a574] text-[#1a2332] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium uppercase tracking-wide">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} className="text-[#d4a574]" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} className="text-[#d4a574]" />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#1a2332] mb-3 line-clamp-2 leading-tight group-hover:text-[#d4a574] transition-colors">
                    <Link to={post.slug}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <Link to={post.slug}>
                      <Button variant="outline" className="w-full justify-between group-hover:bg-[#1a2332] group-hover:text-white group-hover:border-[#1a2332] transition-all">
                        <span>Read Article</span>
                        <ArrowRight size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;