import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Truck, ShieldCheck, Route } from 'lucide-react';
import logoWhiteImg from '../assets/logo/logo-white.png';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BUSINESS_INFO } from '../seoConfig';
import { CONTACT_CONFIG } from '../config/contactConfig';

export default function Footer() {
  const [footerRef, isVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <footer ref={footerRef} className="bg-[#111827] text-white border-t-4 border-[#2567A8]">
      {/* Upper Operational Info Band */}
      <div className="border-b border-gray-800 bg-[#0b101b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-6 text-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <div className="flex items-center space-x-3 text-gray-300">
              <div className="p-2 bg-gray-800/80 text-[#F6DE50] border border-gray-700">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-white uppercase text-xs tracking-wider">Vehicle Specialization</p>
                <p className="text-gray-400">Dedicated Full Truck Loads (FTL) Only</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-gray-300">
              <div className="p-2 bg-gray-800/80 text-[#2567A8] border border-gray-700">
                <Route className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-white uppercase text-xs tracking-wider">Primary Daily Network</p>
                <p className="text-gray-400">Hyderabad ↔ Eastern & Northeastern Cities</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-gray-300">
              <div className="p-2 bg-gray-800/80 text-[#F6DE50] border border-gray-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-white uppercase text-xs tracking-wider">Coverage Area</p>
                <p className="text-gray-400">Pan-India Freight Logistics Movement</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Logo & Info */}
          <div
            className={`space-y-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '60ms' }}
          >
            <Link to="/" className="inline-block">
              <img
                src={logoWhiteImg}
                alt="roltaLogistics - Full Truck Load Freight Logistics Across India"
                loading="lazy"
                decoding="async"
                width="160"
                height="40"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-normal">
              Full Load Truck Transportation Across India. Dependable FTL services connecting major commercial hubs with precision and reliability.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center px-3 py-1 bg-gray-800 text-[#F6DE50] text-xs font-semibold border border-gray-700">
                Pan-India Operations
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div
            className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '120ms' }}
          >
            <h3 className="text-sm font-bold tracking-wider text-[#F6DE50] uppercase mb-4 pb-2 border-b border-gray-800">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-[#2567A8] mr-2"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-[#2567A8] mr-2"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-[#2567A8] mr-2"></span>
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/routes"
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-[#2567A8] mr-2"></span>
                  Route Network
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-[#2567A8] mr-2"></span>
                  Contact & Quotes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Logistics Services */}
          <div
            className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '180ms' }}
          >
            <h3 className="text-sm font-bold tracking-wider text-[#F6DE50] uppercase mb-4 pb-2 border-b border-gray-800">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#F6DE50] mr-2 mt-2"></span>
                <span>Full Truck Load (FTL)</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#F6DE50] mr-2 mt-2"></span>
                <span>Interstate Transportation</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#F6DE50] mr-2 mt-2"></span>
                <span>Pan-India Truck Movement</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#F6DE50] mr-2 mt-2"></span>
                <span>Dedicated Commercial Consignments</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div
            className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '240ms' }}
          >
            <h3 className="text-sm font-bold tracking-wider text-[#F6DE50] uppercase mb-4 pb-2 border-b border-gray-800">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <p className="text-xs font-extrabold text-white tracking-wide">
                {CONTACT_CONFIG.legalName}
              </p>

              <p className="text-xs text-gray-400 leading-relaxed">
                Regd. Office: {CONTACT_CONFIG.registeredOffice}
              </p>

              <div className="space-y-1.5 pt-0.5">
                <a
                  href={CONTACT_CONFIG.phoneTel}
                  className="flex items-center text-gray-300 hover:text-[#F6DE50] transition-colors group"
                >
                  <Phone className="w-3.5 h-3.5 mr-2.5 text-[#F6DE50] shrink-0" />
                  <span className="font-semibold text-xs sm:text-sm">{CONTACT_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_CONFIG.secondaryPhoneTel}
                  className="flex items-center text-gray-300 hover:text-[#F6DE50] transition-colors group"
                >
                  <Phone className="w-3.5 h-3.5 mr-2.5 text-[#F6DE50] shrink-0" />
                  <span className="font-semibold text-xs sm:text-sm">{CONTACT_CONFIG.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="flex items-center text-gray-300 hover:text-[#F6DE50] transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5 mr-2.5 text-[#F6DE50] shrink-0" />
                  <span className="font-medium text-xs sm:text-sm break-all">{CONTACT_CONFIG.email}</span>
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 hover:text-white border border-gray-700 transition-all duration-200 hover:-translate-y-0.5 text-xs font-semibold"
                >
                  <MapPin className="w-3.5 h-3.5 mr-2 text-[#F6DE50]" />
                  <span>Google Maps Location</span>
                  <ExternalLink className="w-3 h-3 ml-2 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800 bg-[#090d15] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 space-y-3 sm:space-y-0 text-center sm:text-left">
          <p>© 2026 {CONTACT_CONFIG.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-gray-400">
            <span>Reliable Logistics</span>
            <span>•</span>
            <span>On-Time Delivery Across India</span>
            <span>•</span>
            <span>Subject to Standard Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
