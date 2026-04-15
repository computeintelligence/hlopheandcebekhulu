import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Calendar, Clock, User, Facebook, Linkedin, Twitter, 
  Share2, ArrowRight, CheckCircle2, Star, HardHat, 
  Building, Truck, Ruler
} from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/components/ui/use-toast';

const BlogPostPage = () => {
  const { toast } = useToast();

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = "Check out this article about Hlophe and Cebekhulu Trading Enterprise!";
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast({
        title: "Link Copied",
        description: "Article link copied to clipboard.",
      });
      return;
    }
    
    // Mock share functionality
    toast({
      title: "Shared!",
      description: `Shared to ${platform} (Mock functionality)`,
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Structured Data (JSON-LD) for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Leading Construction Company in South Africa: Hlophe and Cebekhulu Trading Enterprise",
    "image": [
      "https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/8ab73ba5a779e23fc15a6e633ec833c4.jpg"
    ],
    "datePublished": "2026-02-13T08:00:00+02:00",
    "dateModified": "2026-02-13T08:00:00+02:00",
    "author": [{
      "@type": "Organization",
      "name": "Hlophe and Cebekhulu Trading Enterprise",
      "url": "https://hlopheandcebekhulu.co.za"
    }],
    "publisher": {
      "@type": "Organization",
      "name": "Hlophe and Cebekhulu Trading Enterprise",
      "logo": {
        "@type": "ImageObject",
        "url": "https://hlopheandcebekhulu.co.za/logo.png"
      }
    },
    "description": "Discover 12+ years of professional construction and trading services in South Africa with Hlophe and Cebekhulu Trading Enterprise. Expert site preparation, excavation, foundation work, and infrastructure development."
  };

  return (
    <>
      <Helmet>
        <title>Leading Construction Company in South Africa | Hlophe and Cebekhulu Trading Enterprise</title>
        <meta name="description" content="12+ years of professional construction and trading services in South Africa. Expert site preparation, excavation, foundation work, brickwork, and infrastructure development." />
        <meta property="og:title" content="Leading Construction Company in South Africa: Hlophe and Cebekhulu Trading Enterprise" />
        <meta property="og:description" content="Explore our 12+ years of excellence in construction, site preparation, and infrastructure development across South Africa." />
        <meta property="og:image" content="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/8ab73ba5a779e23fc15a6e633ec833c4.jpg" />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url(https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/8ab73ba5a779e23fc15a6e633ec833c4.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-[#1a2332]/80 to-[#1a2332]/40"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 bg-[#d4a574] text-[#1a2332] rounded-full text-xs font-bold mb-6 tracking-widest uppercase">
              Industry Insights
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Leading Construction Company in South Africa: Hlophe and Cebekhulu Trading Enterprise
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light mb-8">
              12+ Years of Professional Construction and Trading Excellence
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-[#d4a574]" />
                <span>February 13, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-[#d4a574]" />
                <span>By Hlophe & Cebekhulu</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#d4a574]" />
                <span>8 min read</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <article className="lg:col-span-8 space-y-12">
              
              {/* Introduction */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="prose prose-lg max-w-none text-gray-600"
              >
                <p className="lead text-xl md:text-2xl text-[#1a2332] font-medium leading-relaxed mb-6">
                  Since establishing our roots in 2012, <strong className="text-[#d4a574]">Hlophe and Cebekhulu Trading Enterprise</strong> has grown into a cornerstone of the construction industry. With over 12 years of hands-on experience, we have dedicated ourselves to building the future of South Africa through excellence, precision, and unwavering commitment.
                </p>
                <p>
                  As a leading <strong>construction company in South Africa</strong>, we specialize in a comprehensive range of services that cater to both residential and commercial needs. From the initial stages of <strong>site preparation</strong> and <strong>excavation services</strong> to the meticulous details of <strong>foundation work</strong>, <strong>professional brickwork</strong>, and large-scale <strong>infrastructure development</strong>, our team of <strong>professional builders</strong> ensures every project stands the test of time. We are proud to serve the community, delivering <strong>construction services in SA</strong> that prioritize quality, safety, and client satisfaction.
                </p>
              </motion.section>

              {/* Company Overview */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-3xl font-bold text-[#1a2332] mb-6 flex items-center gap-3">
                  <span className="w-10 h-1 bg-[#d4a574]"></span>
                  Company Overview & History
                </h2>
                <div className="bg-[#F4F6F7] rounded-xl overflow-hidden shadow-lg mb-8">
                  <img 
                    src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/8ab73ba5a779e23fc15a6e633ec833c4.jpg" 
                    alt="Professional construction workers in orange safety gear discussing project plans" 
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="p-8">
                    <p className="mb-4">
                      Founded in 2012, Hlophe and Cebekhulu Trading Enterprise began with a vision to provide reliable and high-quality construction solutions. Over the past 12+ years, we have evolved from a small trading enterprise into a multifaceted construction powerhouse. Our journey is defined by a relentless pursuit of excellence and a deep understanding of the unique challenges and opportunities within the South African construction landscape.
                    </p>
                    <p>
                      Our growth is a testament to our expertise. We don't just build structures; we build relationships founded on trust and integrity. Whether it's a small residential renovation or a major civil engineering project, our commitment remains the same: to deliver superior results that exceed expectations.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Construction Services */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-3xl font-bold text-[#1a2332] mb-8 flex items-center gap-3">
                  <span className="w-10 h-1 bg-[#d4a574]"></span>
                  Comprehensive Construction Services
                </h2>
                
                <div className="space-y-12">
                  {/* Site Prep */}
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-[#1a2332] mb-4">Site Preparation & Excavation Services</h3>
                      <p className="text-gray-600 mb-4">
                        A solid project starts with a solid base. Our expert <strong>site preparation</strong> teams handle everything from land clearing to grading. We utilize advanced machinery for precise <strong>excavation services</strong>, ensuring your site is perfectly prepped for development. Serving as a trusted name in <strong>Gauteng construction</strong> and beyond, we lay the groundwork for success.
                      </p>
                    </div>
                    <img 
                      src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/2a45993060c44719d9351972ed40ff72.jpg" 
                      alt="Construction team laying gravel and preparing site for building" 
                      className="rounded-xl shadow-md w-full h-64 object-cover"
                    />
                  </div>

                  {/* Foundation */}
                  <div className="grid md:grid-cols-2 gap-8 items-center md:flex-row-reverse">
                    <img 
                      src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/104743a08b9fc57dc74bf59555046db6.jpg" 
                      alt="Construction workers in safety vests working on foundation" 
                      className="rounded-xl shadow-md w-full h-64 object-cover order-2 md:order-1"
                    />
                    <div className="order-1 md:order-2">
                      <h3 className="text-2xl font-bold text-[#1a2332] mb-4">Foundation Work</h3>
                      <p className="text-gray-600 mb-4">
                        The integrity of any structure relies on its foundation. We specialize in robust <strong>foundation work</strong> and meticulous <strong>ground preparation</strong>. Our engineers and builders follow strict protocols to ensure structural stability, handling various soil conditions and load requirements with professional expertise.
                      </p>
                    </div>
                  </div>

                  {/* Brickwork */}
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-[#1a2332] mb-4">Professional Brickwork</h3>
                      <p className="text-gray-600 mb-4">
                        From residential homes to commercial complexes, our <strong>professional brickwork</strong> stands out for its precision and durability. We construct resilient <strong>brick structures</strong> that combine aesthetic appeal with structural soundness. Our skilled masons bring years of craftsmanship to every wall, ensuring flawless execution.
                      </p>
                    </div>
                    <img 
                      src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/1a15ddeb54d37732ae76b6ae1b688eee.jpg" 
                      alt="Completed brick foundation showcasing professional brickwork" 
                      className="rounded-xl shadow-md w-full h-64 object-cover"
                    />
                  </div>

                  {/* Infrastructure */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-[#1a2332]">Infrastructure Development</h3>
                    <p className="text-gray-600">
                      We are key players in <strong>infrastructure development</strong>, contributing to the modernization of communities. Our capabilities extend to complex civil works, including road construction and <strong>pipe installation</strong> for water and sanitation systems.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <img 
                        src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/11427f5aea1d4127152eac2de55f2a60.jpg" 
                        alt="Heavy machinery performing excavation for infrastructure project" 
                        className="rounded-xl shadow-md w-full h-56 object-cover"
                      />
                      <img 
                        src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/13de13c4c78fe2a88f49f090ae914f58.jpg" 
                        alt="Workers installing underground pipes for water infrastructure" 
                        className="rounded-xl shadow-md w-full h-56 object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Trading Services */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-[#1a2332] text-white p-8 md:p-10 rounded-xl"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4 text-[#d4a574]">Trading Services</h2>
                    <p className="text-gray-300 mb-6">
                      Beyond construction, Hlophe and Cebekhulu Trading Enterprise is a reliable partner for trading services. We supply high-quality construction materials and resources essential for project success. Our trading division ensures that you have access to the best supplies, delivered on time and within budget, guaranteeing the smooth progression of your projects.
                    </p>
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#d4a574]"/> Reliable Material Supply</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#d4a574]"/> Quality Assurance</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#d4a574]"/> Competitive Pricing</li>
                    </ul>
                  </div>
                  <img 
                    src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/c06a0b5c7fcd0f0926172dfa5e4e547f.jpg" 
                    alt="Construction site materials and brick structures" 
                    className="rounded-xl shadow-lg border-2 border-[#d4a574]/20 w-full h-64 object-cover"
                  />
                </div>
              </motion.section>

              {/* Safety & Professionalism */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-3xl font-bold text-[#1a2332] mb-6 flex items-center gap-3">
                  <span className="w-10 h-1 bg-[#d4a574]"></span>
                  Safety & Professionalism Standards
                </h2>
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/2">
                    <img 
                      src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/1091ea6c4c270f3baa86598e783d7158.jpg" 
                      alt="Construction team performing road site construction with safety gear" 
                      className="rounded-xl shadow-lg w-full h-full object-cover min-h-[300px]"
                    />
                  </div>
                  <div className="md:w-1/2 space-y-4">
                    <p className="text-gray-600">
                      Safety is not just a policy; it's our culture. We adhere to rigorous safety protocols to protect our team, clients, and the public. Our workforce undergoes regular training to stay updated with the latest industry compliance standards.
                    </p>
                    <p className="text-gray-600">
                      Our commitment to professionalism is evident in our project management, transparent communication, and quality assurance processes. Every project is executed with precision, ensuring that we maintain our reputation as a trusted <strong>reliable construction contractor</strong>.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-[#F4F6F7] p-4 rounded-lg text-center">
                        <HardHat className="mx-auto text-[#d4a574] mb-2" size={24} />
                        <span className="font-bold text-[#1a2332] block">Safety First</span>
                      </div>
                      <div className="bg-[#F4F6F7] p-4 rounded-lg text-center">
                        <CheckCircle2 className="mx-auto text-[#d4a574] mb-2" size={24} />
                        <span className="font-bold text-[#1a2332] block">Quality Assured</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Why Choose Us */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-[#d4a574]/10 p-8 rounded-xl"
              >
                 <h2 className="text-3xl font-bold text-[#1a2332] mb-6 text-center">Why Choose Hlophe and Cebekhulu?</h2>
                 <div className="grid md:grid-cols-2 gap-8">
                    <ul className="space-y-4">
                      {[
                        "12+ years of proven industry experience",
                        "Professional, skilled, and reliable team",
                        "Superior quality workmanship on every project",
                        "Competitive pricing without compromising quality",
                        "Commitment to client satisfaction and deadlines"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg shadow-sm">
                          <CheckCircle2 className="text-[#d4a574] min-w-[20px] mt-1" size={20} />
                          <span className="text-gray-700 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <img 
                      src="https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/37398cc06fe738227d73514fcf8ba8e3.jpg" 
                      alt="Workers constructing brick structures with precision" 
                      className="rounded-xl shadow-md w-full h-full object-cover min-h-[200px]"
                    />
                 </div>
              </motion.section>

              {/* Share */}
              <div className="border-t border-b border-gray-200 py-8">
                <p className="text-center text-gray-500 font-semibold mb-4">Share this article</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => handleShare('Facebook')} className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"><Facebook size={20} /></button>
                  <button onClick={() => handleShare('Twitter')} className="p-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors"><Twitter size={20} /></button>
                  <button onClick={() => handleShare('LinkedIn')} className="p-3 bg-blue-800 text-white rounded-full hover:bg-blue-900 transition-colors"><Linkedin size={20} /></button>
                  <button onClick={() => handleShare('copy')} className="p-3 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition-colors"><Share2 size={20} /></button>
                </div>
              </div>
            </article>

            {/* Sidebar / Author Box */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Author Card */}
              <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-[#d4a574] sticky top-24">
                <h3 className="text-lg font-bold text-[#1a2332] mb-4">About the Author</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-[#1a2332] rounded-full flex items-center justify-center text-white font-bold text-xl">
                    H&C
                  </div>
                  <div>
                    <p className="font-bold text-[#1a2332]">Hlophe & Cebekhulu</p>
                    <p className="text-xs text-gray-500">Trading Enterprise</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  A 100% Black Owned construction company delivering excellence in building, civil engineering, and plant hire services across KwaZulu-Natal since 2012.
                </p>
                
                <h4 className="font-bold text-sm text-[#1a2332] mb-3 uppercase tracking-wider">Related Services</h4>
                <ul className="space-y-2 mb-6">
                  <li>
                    <Link to="/services" className="flex items-center gap-2 text-gray-600 hover:text-[#d4a574] transition-colors text-sm">
                      <Building size={16} /> Building Construction
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="flex items-center gap-2 text-gray-600 hover:text-[#d4a574] transition-colors text-sm">
                      <Ruler size={16} /> Civil Engineering
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="flex items-center gap-2 text-gray-600 hover:text-[#d4a574] transition-colors text-sm">
                      <Truck size={16} /> Plant Hire
                    </Link>
                  </li>
                </ul>

                <Link to="/contact" className="block">
                  <Button variant="primary" className="w-full text-center py-3 text-sm">
                    Contact Us Today
                  </Button>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-[#1a2332] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://horizons-cdn.hostinger.com/8fbb7cf8-a36b-4e2d-8a36-659a2eed8f42/a926178cf57c81baa3be042fd8e4607c.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your construction project?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Partner with a team that brings 12+ years of experience and professionalism to every job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/contact">
               <Button variant="primary" className="w-full sm:w-auto px-8 py-4 text-lg">
                 Contact Us Today
               </Button>
             </Link>
             <Link to="/services">
               <Button variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-[#1a2332]">
                 View Our Services
               </Button>
             </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPostPage;