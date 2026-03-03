import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import IndustriesPage from './IndustriesPage';
import Logo from './components/Logo';
import ServicesPage from './ServicesPage';
import TransactionsPage from './TransactionsPage';
import TeamPage from './TeamPage';
import ContactPage from './ContactPage';
import CurrentProjectPage from './CurrentProjectPage.tsx';
import {
  TrendingUp,
  Users,
  Briefcase,
  BarChart3,
  Truck,
  Ship,
  Box,
  ChevronRight,
  Menu,
  X,
  Mail,
  Phone,
  Linkedin,
  Award,
  ArrowUpRight,
  Shield,
  Target,
  Handshake,
  Twitter
} from 'lucide-react';

import heroVideo from './assets/videos/NYC_Skyline_Video_Generation.mp4';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'Transactions', href: '/transactions' },
    { name: 'Team', href: '/team' },
    { name: 'Contact', href: '/contact' },
    { name: 'Current Project', href: '/current' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <Logo
            variant="white"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium text-white/80 hover:text-gold transition-colors uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 text-sm font-bold uppercase tracking-widest"
          >
            Inquire
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-navy border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-lg font-medium text-white hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background — Maximum Visibility */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src={heroVideo}
            type="video/mp4"
          />
        </video>
        {/* Minimal Overlay — Video Clearly Visible */}
        <div className="absolute inset-0 bg-navy/25"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/15 to-navy/70"></div>
      </motion.div>

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 lg:px-16 relative z-10 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Tagline */}
          <div className="flex items-center space-x-5 mb-10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 50 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-[1px] bg-gold"
            ></motion.div>
            <span className="text-gold uppercase tracking-[0.5em] text-[11px] font-semibold" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Premier M&A Advisory</span>
          </div>

          {/* Main Title — Properly Sized */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif leading-[0.9] mb-8 tracking-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.6)' }}>
            Investing in the <br />
            <span className="italic text-gold font-light block mt-3">Global Supply Chain</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 max-w-xl mb-10 font-light leading-relaxed border-l-2 border-gold/50 pl-6" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            Clarke Advisors is a top-tier Transportation and Logistics investment banking firm,
            providing strategic M&A, capital raising, and valuation services to middle-market leaders.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <motion.a
              whileHover={{ scale: 1.04, boxShadow: '0 25px 60px rgba(197,160,89,0.4)' }}
              whileTap={{ scale: 0.97 }}
              href="#services"
              className="px-10 py-4 bg-gold text-navy font-bold uppercase tracking-[0.15em] text-sm transition-all text-center shadow-lg shadow-gold/20 rounded-[3px] hover:bg-gold-light"
            >
              Our Services
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04, borderColor: 'rgba(197,160,89,0.6)' }}
              whileTap={{ scale: 0.97 }}
              href="#transactions"
              className="px-10 py-4 border border-white/25 text-white font-bold uppercase tracking-[0.15em] text-sm transition-all text-center backdrop-blur-sm rounded-[3px] hover:bg-white/10 hover:border-white/40"
            >
              Recent Transactions
            </motion.a>
          </div>

          {/* Achievement Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-wrap gap-10 items-center"
          >
            <div className="flex items-center space-x-3 group">
              <div className="w-11 h-11 flex items-center justify-center border border-gold/40 rounded-full group-hover:border-gold group-hover:bg-gold/10 transition-all text-gold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>Top 20</p>
                <p className="text-white/50 text-[9px] uppercase tracking-[0.15em] font-medium">IB Firms Globally</p>
              </div>
            </div>

            <div className="w-[1px] h-7 bg-white/15 hidden md:block"></div>

            <div className="flex items-center space-x-3 group">
              <div className="w-11 h-11 flex items-center justify-center border border-gold/40 rounded-full group-hover:border-gold group-hover:bg-gold/10 transition-all text-gold">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>#7 Ranked</p>
                <p className="text-white/50 text-[9px] uppercase tracking-[0.15em] font-medium">Industrial M&A</p>
              </div>
            </div>

            <div className="w-[1px] h-7 bg-white/15 hidden md:block"></div>

            <div className="flex items-center space-x-3 group">
              <div className="w-11 h-11 flex items-center justify-center border border-gold/40 rounded-full group-hover:border-gold group-hover:bg-gold/10 transition-all text-gold">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>30+ Years</p>
                <p className="text-white/50 text-[9px] uppercase tracking-[0.15em] font-medium">Core Experience</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-3"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-semibold" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.5)' }}>Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </motion.div>

    </section>
  );
};

const TrustBanner = () => {
  return (
    <section className="relative bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-4"
          >
            <div className="w-[1px] h-12 bg-gold"></div>
            <div>
              <p className="text-navy font-serif text-xl md:text-2xl italic">"Trusted by founders & operators</p>
              <p className="text-navy font-serif text-xl md:text-2xl italic">across the supply chain ecosystem."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-8 md:gap-12"
          >
            <div className="text-center">
              <p className="text-gold font-serif text-3xl">FINRA</p>
              <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Registered</p>
            </div>
            <div className="w-[1px] h-10 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-gold font-serif text-3xl">SIPC</p>
              <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Member</p>
            </div>
            <div className="w-[1px] h-10 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-gold font-serif text-3xl">SEC</p>
              <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Compliant</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const Services = () => {
  const services = [
    {
      title: 'Mergers & Acquisitions',
      description: 'Strategic sale, buy-side and sell-side advisory for closely-held private companies.',
      icon: <Users className="w-8 h-8" />,
      features: ['Strategic Sale', 'Buy-side Advisory', 'Sell-side Mandates', 'Exit Strategies']
    },
    {
      title: 'Capital Market Placements',
      description: 'Institutional equity placements for emerging growth companies including venture capital and private equity.',
      icon: <TrendingUp className="w-8 h-8" />,
      features: ['Venture Capital', 'Private Equity', 'Recapitalizations', 'Growth Capital']
    },
    {
      title: 'Business Valuations',
      description: 'Comprehensive valuation and CFO services for management, boards, and litigation support.',
      icon: <BarChart3 className="w-8 h-8" />,
      features: ['Fairness Opinions', 'Litigation Support', 'Tax Planning', 'ESOP Valuations']
    },
    {
      title: 'Merchant Banking',
      description: 'Principal transactions in profitable lower middle market entities through our Merchant Group.',
      icon: <Briefcase className="w-8 h-8" />,
      features: ['Principal Investments', 'Equity Participation', 'Strategic Partnerships', 'Direct Investing']
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Core Advisory Services</h2>
          <div className="h-1 w-20 bg-gold"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.12, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative bg-white p-8 border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-2xl transition-all duration-500 group rounded-lg overflow-hidden cursor-default"
            >
              {/* Top gold line on hover */}
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[3px] bg-gradient-to-r from-gold to-gold-light transition-all duration-500"></div>

              {/* Number index */}
              <span className="absolute top-4 right-5 text-gray-100 text-5xl font-serif font-bold group-hover:text-gold/15 transition-colors duration-500">0{idx + 1}</span>

              {/* Icon with glow */}
              <div className="relative mb-7">
                <div className="absolute -inset-2 bg-gold/0 group-hover:bg-gold/10 rounded-full transition-all duration-500 blur-lg"></div>
                <div className="relative text-gold group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif text-navy mb-3 group-hover:text-gold transition-colors duration-300">{service.title}</h3>

              {/* Description */}
              <p className="text-charcoal/60 text-sm leading-relaxed mb-6 font-light">
                {service.description}
              </p>

              {/* Feature List */}
              <ul className="space-y-2.5 mb-6">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center text-[11px] uppercase tracking-wider text-charcoal/40 group-hover:text-charcoal/60 font-semibold transition-colors duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold mr-3 transition-colors duration-300"></div>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Explore CTA — appears on hover */}
              <div className="flex items-center text-gold/0 group-hover:text-gold text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Icons Placement V8 (Bottom of Services) */}
        <div className="mt-24 pt-16 border-t border-gray-200/60 flex flex-col items-center">
          <p className="text-charcoal/40 uppercase tracking-[0.2em] text-[10px] font-bold mb-8">Registered & Compliant</p>
          <img
            src="/assets/images/trust-icons-hq-removebg-preview.png"
            alt="Industry Trust Designations - FINRA, SIPC, SEC"
            className="w-full max-w-[450px] lg:max-w-[500px] h-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-500 hover:saturate-100 drop-shadow-sm"
          />
        </div>
      </div>
    </section>
  );
};

const Industries = () => {
  const industries = [
    { name: 'Trucking', icon: <Truck className="w-10 h-10" />, desc: 'TL, LTL, and specialized carriers.' },
    { name: '3PL & Logistics', icon: <Box className="w-10 h-10" />, desc: 'Freight brokerage and intermodal.' },
    { name: 'Warehousing', icon: <Ship className="w-10 h-10" />, desc: 'Public and contract warehousing.' },
    { name: 'Supply Chain Tech', icon: <TrendingUp className="w-10 h-10" />, desc: 'TMS, visibility, and fleet tech.' },
  ];

  return (
    <section id="industries" className="section-padding bg-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 mb-4"
            >
              <div className="w-10 h-[1px] bg-gold"></div>
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Sector Focus</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif mb-8 leading-tight"
            >
              Deep Specialization in <br />
              <span className="italic text-gold">Transportation & Logistics</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-white/70 text-lg font-light leading-relaxed mb-10"
            >
              Clarke helps our clients find alternative sources of funding or develop and execute on exit strategies. We focus on the supply chain where rapid growth, technology and change of ownership is at an ever-increasing pace.
            </motion.p>

            <div className="grid grid-cols-2 gap-5">
              {industries.map((ind, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12, duration: 0.5 }}
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                  className="relative group p-7 border border-white/10 hover:border-gold/40 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-400 rounded-lg overflow-hidden cursor-default"
                >
                  <span className="absolute top-3 right-4 text-white/[0.06] text-5xl font-serif font-bold group-hover:text-gold/15 transition-colors duration-500">0{idx + 1}</span>
                  <div className="text-gold mb-5 group-hover:scale-110 transition-transform duration-300">{ind.icon}</div>
                  <h4 className="text-lg font-serif mb-2 text-white group-hover:text-gold transition-colors duration-300">{ind.name}</h4>
                  <p className="text-white/45 text-xs leading-relaxed mb-4 font-light">{ind.desc}</p>
                  <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-600"></div>
                </motion.div>
              ))}
            </div>

            {/* Link to full page */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10"
            >
              <a href="/industries" className="inline-flex items-center space-x-2 text-gold text-xs uppercase tracking-[0.2em] font-bold hover:text-gold-light transition-colors group">
                <span>Explore All Industries</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000"
                alt="Logistics"
                className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-80 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-gold p-8 max-w-xs hidden md:block rounded-sm shadow-xl">
              <p className="text-navy font-serif text-xl italic mb-2">"A clean transaction closed without promissory notes or resets."</p>
              <span className="text-navy/60 text-[10px] uppercase font-bold tracking-widest">— Our Strategic Preference</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Transactions = () => {
  const transactionImages = [
    { src: '/assets/images/tx-hm-transport.png', name: 'H&M Transport', type: 'Sell Side Services', value: '$5,000,000' },
    { src: '/assets/images/tx-landes-trucking.png', name: 'Landes Trucking', type: 'Sell Side Services', value: '$16,000,000' },
    { src: '/assets/images/tx-fallbrook.png', name: 'Fallbrook Technologies', type: 'Capital Raise Services', value: '$26,000,000' },
    { src: '/assets/images/tx-je-williams.png', name: 'JE Williams Trucking', type: 'Sell Side Services', value: '$7,000,000' },
    { src: '/assets/images/tx-midstate.png', name: 'Midstate Mechanical', type: 'Sell Side Services', value: '$21,000,000' },
    { src: '/assets/images/tx-lessors.png', name: 'Lessors, Inc.', type: 'Sell Side Services', value: '$7,500,000' },
    { src: '/assets/images/tx-off-spec.png', name: 'Off Spec Solutions', type: 'Sell Side Services', value: '$6,000,000' },
    { src: '/assets/images/tx-ag-express.png', name: 'AG Express Line Inc', type: 'Sell Side Services', value: '$6,000,000' },
    { src: '/assets/images/tx-patriot-transit.png', name: 'Patriot Transit LLC', type: 'Sell Side Services', value: '$6,000,000' },
    { src: '/assets/images/tx-action-heavy-haul.png', name: 'Action Heavy Haul', type: 'Sell Side Services', value: '$5,000,000' },
    { src: '/assets/images/tx-ugl-roadone.png', name: 'UGL / RoadOne', type: 'Sell Side Services', value: '$13,000,000' },
    { src: '/assets/images/tx-thaul-kenan.png', name: 'T-Haul / Kenan Advantage', type: 'Sell Side Services', value: 'Value Disclosed' },
    { src: '/assets/images/tx-branch-goggin.png', name: 'Branch / Goggin', type: 'Sell Side Services', value: 'Value Disclosed' },
    { src: '/assets/images/tx-leonard-vedorium.png', name: 'Leonard Logistics / Vedorium', type: 'Sell Side Services', value: '$20,000,000' },
    { src: '/assets/images/tx-xlr8-cargomatic.png', name: 'XLR8 Truck Lines / Cargomatic', type: 'Sell Side Services', value: 'Value Disclosed' },
    { src: '/assets/images/tx-cliffside-tab.png', name: 'Cliffside Transportation / TAB Bank', type: 'Debt Placement', value: '$2,500,000' },
    { src: '/assets/images/tx-future-kl.png', name: 'Future Logistics / K&L Freight', type: 'Sell Side Services', value: 'Value Disclosed' },
    { src: '/assets/images/tx-van-brunt-broadrange.png', name: 'Van Brunt / Broadrange Logistics', type: 'Sell Side Services', value: 'Value Disclosed' },
    { src: '/assets/images/tx-entech.png', name: 'Entech', type: 'Reverse Takeover / Equity Raise', value: '$19,500,000' },
    { src: '/assets/images/tx-idaho-milk-kag.png', name: 'Idaho Milk Transport / KAG', type: 'Sell Side Services', value: 'Value Disclosed' },
  ];

  // Double the array for seamless infinite loop
  const marqueeItems = [...transactionImages, ...transactionImages];

  return (
    <section id="transactions" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block"
            >Proven Track Record</motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif text-navy mb-6"
            >Execution Excellence</motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-charcoal/50 text-lg font-light leading-relaxed"
            >
              A history of successful mandates across the logistics and transportation sector,
              delivering value through precise positioning and strategic access.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="marquee-track flex gap-8 py-4">
          {marqueeItems.map((tx, idx) => (
            <div
              key={idx}
              className="marquee-card flex-shrink-0 w-[260px] md:w-[300px] group"
            >
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/40 transition-all duration-500 hover:-translate-y-2">
                {/* Transaction Image */}
                <div className="w-full aspect-[4/5] overflow-hidden bg-gray-50">
                  <img
                    src={tx.src}
                    alt={tx.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 text-center">
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href="#contact"
          className="inline-flex items-center space-x-3 px-10 py-4 bg-navy text-white font-bold uppercase tracking-[0.15em] text-sm rounded-[3px] hover:bg-navy/90 transition-all shadow-lg"
        >
          <span>View More Transactions</span>
          <ChevronRight className="w-4 h-4 text-gold" />
        </motion.a>
      </div>
    </section>
  );
};

const Team = () => {
  const members = [
    {
      name: 'Norman E. Clarke',
      role: 'Managing Partner',
      image: '/assets/images/norman-clarke.jpg',
      bio: 'Distinguished investment banker and venture capital expert. Founded Clarke Advisors after leading Windstone Capital Partners. Michigan State & Wayne State graduate. FINRA Series 7, 79, 63 licensed.',
    },
    {
      name: 'Bob Peach',
      role: 'Senior Managing Director',
      image: '/assets/images/bob-peach.png',
      bio: 'Seasoned technology expert with 30+ years launching companies. Former Managing Director at Windstone Capital Partners, founder of Saguaro Venture Partners. U.S. Air Force Intelligence veteran. FINRA 7, 63, 79 licensed.',
    },
    {
      name: 'Juri Varangu',
      role: 'Senior Advisor',
      image: '/assets/images/juri-varangu.jpg',
      bio: 'Over 40 years of business and management experience across insurance, technology, and media. Founder of Capdata Inc. Ryerson Polytechnic & University of Akron alumnus.',
    },
    {
      name: 'Catherine Synan',
      role: 'Senior Analyst',
      image: '/assets/images/catherine-synan.jpg',
      bio: 'Experienced entrepreneur, marketer, and data expert. Skilled in evaluating market dynamics and building complex databases. BS in Marketing from Arizona State University.',
    },
  ];

  return (
    <section id="team" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[1px] bg-gold"
            ></motion.div>
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Leadership</span>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[1px] bg-gold"
            ></motion.div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-navy"
          >Distinguished Expertise</motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
              className="group cursor-default"
            >
              {/* Photo */}
              <div className="aspect-[3/4] mb-6 relative overflow-hidden rounded-lg shadow-md">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                  <p className="text-white/80 text-xs leading-relaxed font-light">{m.bio}</p>
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-serif text-navy mb-1 group-hover:text-gold transition-colors duration-300">{m.name}</h3>
              <p className="text-gold text-[10px] uppercase tracking-[0.2em] font-bold">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};




const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      {/* CTA Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-gold/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-serif text-white mb-2">Ready to Explore Your Options?</h3>
            <p className="text-white/50 text-sm font-light">Schedule a confidential consultation with our team.</p>
          </div>
          <a href="#" className="px-8 py-3.5 bg-gold text-navy text-xs uppercase tracking-[0.2em] font-bold hover:bg-gold-light transition-colors duration-300 rounded-sm whitespace-nowrap">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-14">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center mb-6">
              <Logo
                variant="white"
                className="mb-6"
              />
            </Link>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed mb-8 font-light">
              Based in the Phoenix Metropolitan area, Clarke Advisors provides high-quality
              investment banking services to lower middle market companies nationwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <a href="mailto:info@clarkeadvisors.net" className="flex items-center space-x-3 text-white/40 hover:text-gold transition-colors text-sm group">
                <Mail className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" />
                <span>info@clarkeadvisors.net</span>
              </a>
              <a href="tel:+16024840101" className="flex items-center space-x-3 text-white/40 hover:text-gold transition-colors text-sm group">
                <Phone className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" />
                <span>(602) 484-0101</span>
              </a>
            </div>

            {/* Social */}
            <div className="flex space-x-3 mb-8">
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/10 hover:border-gold/50 hover:text-gold transition-all duration-300 group">
                <Twitter className="w-4 h-4 text-white/40 group-hover:text-gold transition-colors" />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/10 hover:border-gold/50 hover:text-gold transition-all duration-300 group">
                <Linkedin className="w-4 h-4 text-white/40 group-hover:text-gold transition-colors" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-bold mb-6 relative">
              Services
              <span className="absolute -bottom-2 left-0 w-6 h-[1px] bg-gold"></span>
            </h4>
            <ul className="space-y-3 text-sm text-white/40 mt-4">
              <li><a href="#services" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">M&A Advisory</a></li>
              <li><a href="#services" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Capital Markets</a></li>
              <li><a href="#services" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Valuations</a></li>
              <li><a href="#services" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Merchant Banking</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-bold mb-6 relative">
              Company
              <span className="absolute -bottom-2 left-0 w-6 h-[1px] bg-gold"></span>
            </h4>
            <ul className="space-y-3 text-sm text-white/40 mt-4">
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Home</a></li>
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">News</a></li>

              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Contact Us</a></li>
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Subscribe</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-bold mb-6 relative">
              Legal
              <span className="absolute -bottom-2 left-0 w-6 h-[1px] bg-gold"></span>
            </h4>
            <ul className="space-y-3 text-sm text-white/40 mt-4">
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">FINRA BrokerCheck</a></li>
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Form CRS</a></li>
              <li><a href="#" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Business Continuity</a></li>
            </ul>
          </div>

        </div>

        {/* Middle Area: Finalis Links */}
        <div className="border-t border-white/[0.06] pt-8 pb-8 flex flex-col items-center">
          <div className="flex flex-col md:flex-row justify-between w-full items-center gap-4">
            <p className="text-[10px] text-white/25 uppercase tracking-[0.15em]">
              Copyright © 2026 Clarke Advisors LLC. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-2 text-[10px] text-white/25">
              <a href="#" className="hover:text-gold/60 transition-colors px-2 py-1">Finalis Privacy Policy</a>
              <span className="text-white/10">|</span>
              <a href="#" className="hover:text-gold/60 transition-colors px-2 py-1">Business Continuity Plan</a>
              <span className="text-white/10">|</span>
              <a href="#" className="hover:text-gold/60 transition-colors px-2 py-1">FINRA BrokerCheck</a>
              <span className="text-white/10">|</span>
              <a href="#" className="hover:text-gold/60 transition-colors px-2 py-1">Form CRS</a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Disclosures — darker bottom */}
      <div className="bg-[#050d19] border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-5">
          <p className="text-[9px] text-white/20 leading-[2]">
            Securities are offered through Finalis Securities LLC Member <a href="#" className="text-gold/30 hover:text-gold/50 transition-colors underline underline-offset-2">FINRA</a> / <a href="#" className="text-gold/30 hover:text-gold/50 transition-colors underline underline-offset-2">SIPC</a>. Clarke Advisors is not a registered broker-dealer, and Finalis Securities LLC and Clarke Advisors are separate, unaffiliated entities. Finalis Securities LLC, Office of Supervisory Jurisdiction is located at 450 Lexington Ave, New York, NY 10017, 800-962-0418.
          </p>
          <p className="text-[9px] text-white/20 leading-[2]">
            ClarkeAdvisors.net (the "Clarke Advisors Website") is a website operated by Clarke Advisors. This website is for informational purposes only, is not an offer, solicitation, recommendation, or commitment for any transaction or to buy or sell any security or other financial product, and is not intended as investment advice or as a confirmation of any transaction. Products and services on this website may not be available for residents of certain jurisdictions. Please consult with a Finalis Securities' registered representative regarding the product or service in question for further information. Investments involve risk and are not guaranteed to appreciate.
          </p>
          <p className="text-[9px] text-white/20 leading-[2]">
            Investing in private placements involves a high degree of risk. These investments may be illiquid, speculative, and subject to substantial restrictions on transferability. Investors may lose all or part of their investment and should only invest capital they can afford to lose. Prospective investors should conduct their own due diligence and consult with their legal, tax, and financial advisors prior to making any investment decision. For your reference, Finalis' Form CRS describes the services that we provide, how we are compensated, and other important information about Finalis Securities LLC.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

function HomePage() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <section id="about" className="section-padding bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 40 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="h-[1px] bg-gold"
                  ></motion.div>
                  <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Our Mission</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-navy mb-10 leading-[1.1]">
                  Providing Highest Quality <br />
                  <span className="italic text-gold">Middle Market Services</span>
                </h2>

                <div className="space-y-6 mb-10">
                  <div className="border-l-2 border-gold/30 pl-6">
                    <p className="text-charcoal/60 text-lg font-light leading-relaxed">
                      Based in the Phoenix Metropolitan area, Clarke Advisors, LLC provides institutional equity placements,
                      merger, acquisition, and divestiture services for lower middle market, closely-held private companies.
                    </p>
                  </div>
                  <div className="border-l-2 border-navy/10 pl-6 hover:border-gold/30 transition-colors duration-500">
                    <p className="text-charcoal/60 text-lg font-light leading-relaxed">
                      Our preference is to focus on Private Equity and larger Strategic Buyers where a clean transaction
                      can be closed without the need for promissory notes or future performance resets.
                    </p>
                  </div>
                </div>

                {/* Key Stats Row */}
                <div className="flex items-center gap-10">
                  <div>
                    <p className="text-gold font-serif text-3xl">150+</p>
                    <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Transactions</p>
                  </div>
                  <div className="w-[1px] h-10 bg-gray-200"></div>
                  <div>
                    <p className="text-gold font-serif text-3xl">$2B+</p>
                    <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Deal Value</p>
                  </div>
                  <div className="w-[1px] h-10 bg-gray-200"></div>
                  <div>
                    <p className="text-gold font-serif text-3xl">30+</p>
                    <p className="text-charcoal/40 text-[9px] uppercase tracking-widest font-bold mt-1">Years</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                className="relative"
              >
                <div className="space-y-6">
                  {/* Differentiator 1 */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="group bg-white border border-gray-100 hover:border-gold/30 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 transition-colors">
                        <Shield className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="text-navy font-serif text-lg mb-1 group-hover:text-gold transition-colors duration-300">Exclusive Sector Focus</h4>
                        <p className="text-charcoal/50 text-sm font-light leading-relaxed">100% dedicated to transportation, logistics, and supply chain — no distractions.</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Differentiator 2 */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 }}
                    className="group bg-white border border-gray-100 hover:border-gold/30 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 transition-colors">
                        <Target className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="text-navy font-serif text-lg mb-1 group-hover:text-gold transition-colors duration-300">Operator-Led Approach</h4>
                        <p className="text-charcoal/50 text-sm font-light leading-relaxed">Our principals bring real operating experience from within the industry, not just financial models.</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Differentiator 3 */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="group bg-white border border-gray-100 hover:border-gold/30 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 transition-colors">
                        <Handshake className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="text-navy font-serif text-lg mb-1 group-hover:text-gold transition-colors duration-300">Clean Transactions</h4>
                        <p className="text-charcoal/50 text-sm font-light leading-relaxed">We target Private Equity and Strategic Buyers for clean closings — no promissory notes or earn-outs.</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        <TrustBanner />
        <Services />
        <Industries />
        <Transactions />
        <Team />

      </main>
    </div>
  );
}

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/current" element={<CurrentProjectPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
