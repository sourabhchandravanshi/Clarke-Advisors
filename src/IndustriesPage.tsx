import React from 'react';
import { motion } from 'motion/react';
import {
    TrendingUp,
    Briefcase,
    BarChart3,
    Truck,
    Ship,
    Box,
    ArrowUpRight,
    ArrowLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const IndustriesPage = () => {
    const focusAreas = [
        {
            title: 'Business Services',
            icon: <Briefcase className="w-8 h-8" />,
            desc: 'The Business Products and Services area includes companies that manufacture and sell products and/or provide services to individuals, businesses, and government bodies. Companies in this group are not developers of information or healthcare technologies but rather producers of products and services for the business-to-business market. Sectors include Hospitality, Food and Beverage, Sports, Leisure, Direct Marketing, Education, Training, Personal Products, Consumer Services, and Transportation Logistics Services.',
            focus: 'Transportation (Trucking) and 3PL / Logistics, Warehousing and Distribution',
        },
        {
            title: 'Energy & Renewable Energy Technology',
            icon: <TrendingUp className="w-8 h-8" />,
            desc: 'The explosion of demand in energy along with ever increasing prices for fossil fuel-based energy sources has created many new opportunities. Sorting through the numerous new companies, technologies and improvements in old technologies is daunting. For the entrepreneur, knowing how to fund your new or growing company makes all the difference in a successful venture. For Co-generation, Solar, Biomass, or Integration Services finding the right financial partner is critical.',
            focus: 'Co-Generation Services, Solar, Oil Field Services and Energy Transport Services',
        },
        {
            title: 'Industrial & Manufacturing',
            icon: <BarChart3 className="w-8 h-8" />,
            desc: 'Our investment banking professionals can assist many Industrial Products and Manufacturing companies in acquiring the capital they need whether it is packaging materials, aerospace and aircraft equipment, demand-driven manufacturing, specialty components or any number of other industrial products. Sectors include aerospace and defense, diversified industry, and supply chain.',
            focus: 'Food Processing and Automotive Suppliers',
        },
    ];

    const transportAdvantages = [
        {
            title: 'Efficient Infrastructure',
            desc: 'Access to improved road networks, new infrastructure projects, and high-speed rail networks that transport cargo faster than traditional methods, leading to greater business efficiency and profits.',
        },
        {
            title: 'Increased Safety',
            desc: 'Infrastructure upgrades ensure cargo is safely transported to its destination, reducing the risk of accidents and saving money on fuel costs due to improved efficiency.',
        },
        {
            title: 'Environmental Benefits',
            desc: 'Projects such as electric vehicle charging stations and public transit options drastically reduce emissions, creating healthier communities and improved air quality.',
        },
    ];

    const coreSubsectors = [
        { name: 'Trucking', icon: <Truck className="w-7 h-7" />, desc: 'TL, LTL, and specialized carriers' },
        { name: '3PL & Logistics', icon: <Box className="w-7 h-7" />, desc: 'Freight brokerage and intermodal' },
        { name: 'Warehousing', icon: <Ship className="w-7 h-7" />, desc: 'Public and contract warehousing' },
        { name: 'Supply Chain Tech', icon: <TrendingUp className="w-7 h-7" />, desc: 'TMS, visibility, fleet tech' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner */}
            <section className="pt-20 bg-navy text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex items-center space-x-4 mb-4"
                            >
                                <div className="w-10 h-[1px] bg-gold"></div>
                                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Industry Focus</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-6xl font-serif mb-8 leading-tight"
                            >
                                Deep Specialization in <br />
                                <span className="italic text-gold">Transportation & Logistics</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-white/70 text-lg font-light leading-relaxed mb-10"
                            >
                                Clarke helps our clients find alternative sources of funding or develop and execute on exit strategies for their company. We focus on the supply chain where rapid growth, technology and change of ownership with many of the closely held private companies in this industry is rapid and at an ever-increasing pace.
                            </motion.p>

                            {/* Core Sub-sectors */}
                            <div className="grid grid-cols-2 gap-4">
                                {coreSubsectors.map((sub, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                        className="relative group p-6 border border-white/10 hover:border-gold/40 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-400 rounded-lg overflow-hidden cursor-default"
                                    >
                                        <span className="absolute top-3 right-4 text-white/[0.05] text-4xl font-serif font-bold group-hover:text-gold/10 transition-colors duration-500">0{idx + 1}</span>
                                        <div className="text-gold mb-4 group-hover:scale-110 transition-transform duration-300">{sub.icon}</div>
                                        <h4 className="text-base font-serif mb-1 text-white group-hover:text-gold transition-colors duration-300">{sub.name}</h4>
                                        <p className="text-white/40 text-xs font-light">{sub.desc}</p>
                                        <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-gold to-gold-light transition-all duration-500"></div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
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

            {/* Sector Specializations */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center space-x-4 mb-4"
                        >
                            <div className="w-10 h-[1px] bg-gold"></div>
                            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Our Expertise</span>
                            <div className="w-10 h-[1px] bg-gold"></div>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif text-navy mb-4"
                        >
                            Sector Specializations
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-500 max-w-2xl mx-auto text-base font-light"
                        >
                            We focus on industries where rapid growth, technology disruption, and ownership transitions create opportunities for our clients.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {focusAreas.map((area, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.6 }}
                                className="group bg-white rounded-xl border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
                            >
                                <div className="h-1 bg-gradient-to-r from-gold via-gold-light to-gold w-0 group-hover:w-full transition-all duration-700"></div>

                                <div className="p-8">
                                    <div className="w-14 h-14 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mb-6 transition-colors duration-300">
                                        <div className="text-navy group-hover:text-gold transition-colors duration-300">{area.icon}</div>
                                    </div>

                                    <h3 className="text-xl font-serif text-navy mb-4 group-hover:text-gold transition-colors duration-300">{area.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">{area.desc}</p>

                                    <div className="pt-5 mt-auto border-t border-gray-100">
                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold mb-2">Primary Focus</p>
                                        <p className="text-navy text-sm font-medium">{area.focus}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Transportation Investment Banking Deep Dive */}
            <section className="section-padding bg-navy text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[#0d2847]"></div>
                <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Intro */}
                    <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
                        <div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-4 mb-4"
                            >
                                <div className="w-10 h-[1px] bg-gold"></div>
                                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Transportation Investment Banking</span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-serif mb-6 leading-tight"
                            >
                                Investing in the <span className="italic text-gold">Global Supply Chain</span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-white/60 text-base leading-relaxed font-light mb-6"
                            >
                                Transportation Investment Banking is a specialized type of banking that assists companies, institutions, and governments with developing, financing, and managing transportation-related projects. It typically involves working with both public sector entities and private sector investors to identify capital sources, structure transactions, provide financial advice and negotiate agreements.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-white/60 text-base leading-relaxed font-light"
                            >
                                In addition to traditional investment banking services such as capital raising and debt financing, it provides other valuable services such as market analysis, due diligence reviews, financial modeling, and regulatory compliance consulting — helping clients manage their investments in the most effective manner possible.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/[0.04] border border-white/10 rounded-xl p-8 backdrop-blur-sm"
                        >
                            <h3 className="text-xl font-serif text-gold mb-4">Why Transportation?</h3>
                            <p className="text-white/50 text-sm leading-relaxed font-light mb-6">
                                By leveraging its expertise in the transportation industry, Transportation Investment Banking can provide critical insight into new markets and emerging technologies which can help organizations make better decisions and maximize their potential returns.
                            </p>
                            <p className="text-white/50 text-sm leading-relaxed font-light">
                                With its comprehensive understanding of the industry, experienced professionals, and cutting-edge insights into new markets, it is an essential tool for organizations looking to invest in this rapidly evolving sector.
                            </p>
                        </motion.div>
                    </div>

                    {/* Advantages */}
                    <div className="mb-20">
                        <motion.h3
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-3xl font-serif text-center mb-12"
                        >
                            Advantages of Investing in <span className="text-gold italic">Transportation</span>
                        </motion.h3>

                        <div className="grid md:grid-cols-3 gap-6">
                            {transportAdvantages.map((adv, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.12, duration: 0.6 }}
                                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                    className="group bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-gold/30 rounded-xl p-8 transition-all duration-400 relative overflow-hidden"
                                >
                                    <span className="text-7xl font-serif text-white/[0.04] absolute top-4 right-6 group-hover:text-gold/10 transition-colors duration-500">{String(idx + 1).padStart(2, '0')}</span>
                                    <h4 className="text-lg font-serif text-white group-hover:text-gold mb-4 transition-colors duration-300">{adv.title}</h4>
                                    <p className="text-white/45 text-sm leading-relaxed font-light">{adv.desc}</p>
                                    <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-gold to-gold-light transition-all duration-600"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Identifying Opportunities */}
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-2xl md:text-3xl font-serif mb-6">
                                Identifying <span className="text-gold italic">Opportunities</span>
                            </h3>
                            <div className="space-y-5">
                                {[
                                    { label: 'Market Research', text: 'Understanding current state of the industry is paramount. Market conditions vary significantly over time and location, so research into trends should be conducted regularly.' },
                                    { label: 'Technology', text: 'The transportation sector has seen rapid growth due to technological advances, such as electric vehicles and autonomous driving systems.' },
                                    { label: 'Political Landscape', text: 'Political uncertainty can have a significant impact on the industry. Investors should look for signals indicating whether policy changes could offer new opportunities.' },
                                    { label: 'Diverse Investments', text: 'The sector offers many different types — from short-term stocks and bonds to long-term infrastructure projects. Knowing how to assess risk and create an appropriate portfolio is essential.' },
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -15 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start space-x-4 group"
                                    >
                                        <div className="mt-1 w-2 h-2 rounded-full bg-gold/50 group-hover:bg-gold transition-colors flex-shrink-0"></div>
                                        <div>
                                            <h4 className="text-sm font-bold text-white mb-1">{item.label}</h4>
                                            <p className="text-white/40 text-sm font-light leading-relaxed">{item.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-gold/10 to-transparent border border-gold/20 rounded-xl p-10"
                        >
                            <h3 className="text-xl font-serif text-gold mb-4">Taking Advantage of Emerging Opportunities</h3>
                            <p className="text-white/50 text-sm leading-relaxed font-light mb-5">
                                Investment banking and transport-related companies should be leveraged together to take advantage of emerging opportunities. With the right strategies, financial institutions can provide capital to support new ventures and access new markets, while transportation organizations benefit from greater liquidity, improved economics, and expansion into global markets.
                            </p>
                            <p className="text-white/50 text-sm leading-relaxed font-light mb-8">
                                By working collaboratively, these two sectors can create a mutually beneficial relationship that leads to increased profits for all involved. It is important for investment banks, transport-related companies, and projects alike to recognize the potential benefits of this collaboration.
                            </p>
                            <Link to="/" className="inline-flex items-center space-x-2 text-gold text-xs uppercase tracking-[0.2em] font-bold hover:text-gold-light transition-colors group">
                                <span>Back to Home</span>
                                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default IndustriesPage;
