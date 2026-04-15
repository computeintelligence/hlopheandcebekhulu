import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Linkedin } from 'lucide-react';
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <footer className="bg-[#1a2332] text-white pt-16 pb-8 border-t border-[#4a7c7e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">H&C TRADING</h3>
              <p className="text-sm font-bold text-[#d4a574] tracking-widest">ENTERPRISE (PTY)LTD</p>
            </div>
            <p className="text-gray-400 leading-relaxed">
              A 100% Black Owned construction company delivering excellence in building, civil engineering, and plant hire services across KwaZulu-Natal since 2012.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-[#2c3b52] p-2 rounded-lg hover:bg-[#d4a574] hover:text-[#1a2332] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-[#2c3b52] p-2 rounded-lg hover:bg-[#d4a574] hover:text-[#1a2332] transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b-2 border-[#d4a574] inline-block pb-2">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(item => <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-gray-400 hover:text-[#d4a574] transition-colors flex items-center group" onClick={scrollToTop}>
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 inline-block mr-0 group-hover:mr-2 text-[#d4a574]">→</span>
                    {item}
                  </Link>
                </li>)}
              <li>
                <Link to="/jobs" className="text-gray-400 hover:text-[#d4a574] transition-colors flex items-center group" onClick={scrollToTop}>
                  <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 inline-block mr-0 group-hover:mr-2 text-[#d4a574]">→</span>
                  Careers / Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b-2 border-[#d4a574] inline-block pb-2">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Building Construction</li>
              <li className="text-gray-400">Civil Engineering</li>
              <li className="text-gray-400">Plant & Truck Hire</li>
              <li className="text-gray-400">Material Supply</li>
              <li className="text-gray-400">Project Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b-2 border-[#d4a574] inline-block pb-2">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <Phone size={20} className="text-[#d4a574] mt-1 group-hover:text-white transition-colors" />
                <div>
                  <span className="block text-gray-400">+27 67 608 3942</span>
                  <span className="block text-gray-400">+27 81 544 6264</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <Mail size={20} className="text-[#d4a574] mt-1 group-hover:text-white transition-colors" />
                <span className="text-gray-400 break-words">admin@hlopheandcebekhulu.co.za</span>
              </li>
              <li className="flex items-start space-x-3 group">
                <MapPin size={20} className="text-[#d4a574] mt-1 group-hover:text-white transition-colors" />
                <span className="text-gray-400">1778 Ward 30, Osizweni, KZN</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#4a7c7e] pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} H&C Trading Enterprise (PTY) LTD. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <span className="mr-4">Reg: 2012/189614/07</span>
             <span>VAT: 4740268968</span>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;