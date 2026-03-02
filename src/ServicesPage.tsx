import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Users,
    TrendingUp,
    BarChart3,
    Briefcase,
    ArrowUpRight,
    ChevronDown,
    ChevronRight,
    Target,
    Shield,
    Handshake,
    FileText,
    DollarSign,
    Building2,
    Scale,
    PieChart,
    Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const [expandedService, setExpandedService] = useState<number | null>(null);

    const services = [
        {
            id: 0,
            title: 'M&A Advisory Services',
            subtitle: 'Capital Formation + Mergers & Acquisitions',
            icon: <Handshake className="w-10 h-10" />,
            image: '/assets/images/Mastering Mergers & Acquisitions_ Strategies for Business Growth.jpg',
            description:
                'Clarke provides full-service, extensive financial advisory services to our corporate clients. We specialize in the private, micro-cap and small-cap public markets. Our expertise in the capital markets, along with our understanding of specific industry sectors and our approach of working closely with management, assures our clients that they will have the necessary means to meet their objectives and optimize their ability to succeed.',
            highlight: 'Usually, these comprehensive services are only available to much larger corporations and public companies.',
            sections: [
                {
                    heading: 'Capital Formation',
                    icon: <DollarSign className="w-5 h-5" />,
                    items: [
                        'Private Equity Placements',
                        'Series A, B, or C Rounds of Capital',
                        'PIPE Financing',
                        'Venture Capital Origination',
                        '2nd Stage, 3rd Stage & Mezzanine Financing',
                        'Project Financing',
                        'Leveraged Recapitalization',
                        "RTO's",
                    ],
                },
                {
                    heading: 'Mergers & Acquisitions',
                    icon: <Users className="w-5 h-5" />,
                    items: [
                        'Mergers/Acquisitions and Business Offerings to Investment Groups',
                        'Offerings Targeted to Specific Markets and Investment Buyers',
                        'Prospective Buyer Research',
                        'Investor Research',
                        'Acquisition Financing',
                        'Due Diligence',
                        'Private Equity Sales',
                        'Exit Strategies',
                    ],
                },
                {
                    heading: 'Business Advisory Services',
                    icon: <Briefcase className="w-5 h-5" />,
                    items: [
                        'Business Valuations',
                        'Capital Needs Analysis',
                        'Business Reorganization',
                        'Fairness Opinions',
                        'Private Debt Capital',
                        'Mezzanine Capital',
                        'Debt Restructuring',
                        'Business Transfer Method',
                    ],
                },
            ],
        },
        {
            id: 1,
            title: 'Valuation Services',
            subtitle: 'Comprehensive Enterprise Value Analysis',
            icon: <BarChart3 className="w-10 h-10" />,
            image: '/assets/images/download (23).jpg',
            description:
                'Clarke Advisors, LLC has knowledge of the Transportation Logistics Industry as well as corporate finance, financial markets, and "real world" transactions to estimate the value of companies and securities in a variety of contexts.',
            highlight:
                'Public and private companies often require valuations for management, board, owner or shareholder requests; informed business decisions; family and tax decisions; and litigation support.',
            sections: [
                {
                    heading: 'Verbal Opinion of Value',
                    icon: <FileText className="w-5 h-5" />,
                    designedFor: 'Companies ready to exit',
                    required: 'Most recent set of financial statements (all entities), an estimate of shareholder receipts ("add-backs"), answers to possible follow-up questions',
                    weProvide: 'Adjusted EBITDA Enterprise Value (EV) analysis, a summary spreadsheet, and a verbal review',
                },
                {
                    heading: 'Written Opinion of Value',
                    icon: <Scale className="w-5 h-5" />,
                    designedFor: 'Companies needing more detail or a third-party valuation',
                    required: 'Past three years plus current Year-To-Date financial statements (all entities), details of shareholder receipts ("add-backs"), answers to any possible follow-up questions',
                    weProvide: 'Adjusted EBITDA Enterprise Value (EV) analysis with multiple ranges, EV to Sales Analysis, EV to EBIT, EV to Adjusted EBITDA, Industry comparisons (both public and private), a formal document and Opinion of Value letter, and a verbal review',
                },
                {
                    heading: 'Written Fairness Opinion of Value',
                    icon: <PieChart className="w-5 h-5" />,
                    designedFor: 'Third-party and legal review',
                    required: 'Past three years plus current Year-To-Date financial statements (all entities), details of shareholder receipts ("add-backs"), answers to any possible follow-up questions',
                    weProvide: 'A detailed analysis based on market data drawing on entity information, trading market statistics, and other comparable transactions.',
                    methods: [
                        'Entity approaches using cashflow',
                        'Equity approaches using cashflow and equity',
                        'Trading and transaction comparative data yielding enterprise value ratios (EV/Sales, EV/EBITDA, EV/EBIT, P/E)',
                    ],
                },
            ],
        },
        {
            id: 2,
            title: 'Merchant Banking',
            subtitle: 'Direct Equity Investments & Strategic Partnerships',
            icon: <Building2 className="w-10 h-10" />,
            image: '/assets/images/download (24).jpg',
            description:
                "The highest returns are always achieved by recognizing potential for significant capital appreciation before others, utilizing expertise in efficiently evaluating these opportunities, and creatively structuring the right investment. Clarke's Merchant Group identifies, evaluates these opportunities, and structures direct equity investments, mezzanine financing, or commercial lending.",
            highlight:
                "Clarke's Merchant Group was established to acquire closely held companies of between $1 and $5 million in EBITDA and to become a strategic partner, involved in the development and growth of the selected companies through more than merely an infusion of capital.",
            details: [
                'The rapid expansion of financial instruments, shifts in the availability of capital, the variety of political climates and regulatory concerns, and the unpredictability of the national financial markets all point to the need for expert assistance, and investment, which can be provided through Clarke\'s Merchant Group and its Investment Partners.',
                'Clarke Advisors LLC has extensive expertise in structuring transactions under Regulation D, SCOR, Rule 144A, and Reg. A, Reg. S, and other public or private direct offerings, as well as commercial lending, mezzanine financing, commercial paper, and subordinated debt transactions.',
                'Our structures can provide an exit strategy for investors with short or long-term holding periods. By facilitating the repayment of debt with equity enhancements, or resale of shares and warrants, Management strives to deliver a solid and reliable rate of return to its investment partners.',
            ],
            capabilities: [
                { label: 'Regulation D', desc: 'Private placement exemptions' },
                { label: 'Rule 144A', desc: 'Institutional resales' },
                { label: 'SCOR', desc: 'Small company offerings' },
                { label: 'Reg. A & Reg. S', desc: 'Public and international offerings' },
                { label: 'Mezzanine', desc: 'Subordinated debt structures' },
                { label: 'Commercial Lending', desc: 'Direct commercial paper' },
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="pt-20 bg-navy text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[#0d2847]"></div>
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center space-x-4 mb-4">
                                <div className="w-10 h-[1px] bg-gold"></div>
                                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Our Expertise</span>
                            </motion.div>
                            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
                                Comprehensive <br />
                                <span className="italic text-gold">Financial Services</span>
                            </motion.h1>
                            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/60 text-lg font-light leading-relaxed mb-10">
                                Clarke provides full-service, extensive financial advisory services to our corporate clients. We specialize in the private, micro-cap and small-cap public markets with comprehensive services usually only available to much larger corporations.
                            </motion.p>

                            {/* Quick stats */}
                            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex items-center gap-10">
                                <div>
                                    <p className="text-gold font-serif text-3xl">3</p>
                                    <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold mt-1">Service Lines</p>
                                </div>
                                <div className="w-[1px] h-10 bg-white/10"></div>
                                <div>
                                    <p className="text-gold font-serif text-3xl">150+</p>
                                    <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold mt-1">Transactions</p>
                                </div>
                                <div className="w-[1px] h-10 bg-white/10"></div>
                                <div>
                                    <p className="text-gold font-serif text-3xl">$2B+</p>
                                    <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold mt-1">Deal Value</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right side: 3 service quick nav cards */}
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="space-y-4">
                            {services.map((s, idx) => (
                                <motion.a
                                    key={idx}
                                    href={`#service-${idx}`}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + idx * 0.1 }}
                                    whileHover={{ x: 8, transition: { duration: 0.2 } }}
                                    className="group flex items-center space-x-5 p-5 border border-white/10 hover:border-gold/40 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm rounded-lg transition-all duration-400 cursor-pointer"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                                        <div className="text-gold">{s.icon}</div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-serif text-lg group-hover:text-gold transition-colors duration-300">{s.title}</h3>
                                        <p className="text-white/30 text-xs font-light">{s.subtitle}</p>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-gold transition-colors" />
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Service Detail Sections */}
            <div className="bg-gray-50">
                {services.map((service, idx) => (
                    <section
                        key={idx}
                        id={`service-${idx}`}
                        className={`relative py-24 lg:py-32 border-b border-gray-200 ${idx % 2 !== 0 ? 'bg-white' : 'bg-gray-50'}`}
                    >
                        <div className="max-w-7xl mx-auto px-6 md:px-12">
                            <div className="grid lg:grid-cols-12 gap-16 items-start">
                                {/* Left Side: The Visuals (Sticky) */}
                                <div className={`lg:col-span-5 lg:sticky lg:top-32 ${idx % 2 !== 0 ? 'lg:col-start-8 lg:order-2' : 'lg:order-1'}`}>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                        className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl group"
                                    >
                                        <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/10 transition-colors duration-700 z-10"></div>
                                        <img src={service.image} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" alt={service.title} />
                                        <div className="absolute top-0 left-0 p-8 z-20">
                                            <span className="text-white font-serif text-8xl font-bold opacity-30 drop-shadow-lg">0{idx + 1}.</span>
                                        </div>
                                        <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-navy/90 via-navy/60 to-transparent">
                                            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold block mb-2">{service.subtitle}</span>
                                            <h2 className="text-3xl md:text-4xl text-white font-serif">{service.title}</h2>
                                        </div>
                                    </motion.div>

                                    {/* Merchant Banking extra details moved beneath image for layout balance */}
                                    {service.id === 2 && service.details && (
                                        <div className="mt-8 space-y-4 hidden lg:block pr-4">
                                            {service.details.map((d, i) => (
                                                <motion.p
                                                    key={i}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className="text-gray-500 text-sm font-light leading-relaxed"
                                                >
                                                    {d}
                                                </motion.p>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Right Side: The Content (Scrolling) */}
                                <div className={`lg:col-span-7 space-y-12 ${idx % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1 lg:order-1 lg:pr-12' : 'lg:pl-8'}`}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                    >
                                        <p className="text-gray-600 text-xl font-light leading-relaxed mb-8">{service.description}</p>
                                        <div className="border-l-4 border-gold/40 pl-6 py-4 bg-gradient-to-r from-gold/5 to-transparent rounded-r-xl">
                                            <p className="text-gray-900 font-serif text-lg italic leading-relaxed">{service.highlight}</p>
                                        </div>
                                        {/* Show extra details on mobile right here */}
                                        {service.id === 2 && service.details && (
                                            <div className="mt-8 space-y-4 block lg:hidden">
                                                {service.details.map((d, i) => (
                                                    <p key={i} className="text-gray-500 text-sm font-light leading-relaxed">
                                                        {d}
                                                    </p>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>

                                    {/* Service specific cards */}
                                    <div className="space-y-6">
                                        {/* Advisory Service sections (items-based) */}
                                        {service.id === 0 && service.sections && service.sections.map((sec: any, sIdx: number) => (
                                            <motion.div
                                                key={sIdx}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: sIdx * 0.1 }}
                                                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                                                className="group bg-white/60 backdrop-blur-md rounded-2xl border border-gray-200 hover:border-gold/50 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden relative"
                                            >
                                                <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold w-0 group-hover:w-full transition-all duration-700"></div>
                                                <div className="p-8 relative z-10">
                                                    <div className="flex items-center space-x-3 mb-6">
                                                        <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center transition-colors">
                                                            <div className="text-gold scale-110">{sec.icon}</div>
                                                        </div>
                                                        <h3 className="text-2xl font-serif text-navy group-hover:text-gold transition-colors duration-300">{sec.heading}</h3>
                                                    </div>
                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        {sec.items.map((item: string, iIdx: number) => (
                                                            <div key={iIdx} className="flex items-start text-base text-gray-500 group-hover:text-gray-700 transition-colors">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold mt-2 mr-3 flex-shrink-0 transition-colors duration-300"></div>
                                                                <span className="font-light leading-relaxed">{item}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}

                                        {/* Valuation Service sections (structured data) */}
                                        {service.id === 1 && service.sections && service.sections.map((sec: any, sIdx: number) => (
                                            <motion.div
                                                key={sIdx}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: sIdx * 0.1 }}
                                                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                                                className="group bg-white/60 backdrop-blur-md rounded-2xl border border-gray-200 hover:border-gold/50 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden relative"
                                            >
                                                <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold w-0 group-hover:w-full transition-all duration-700"></div>
                                                <div className="p-8 relative z-10">
                                                    <div className="flex items-center space-x-3 mb-6">
                                                        <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center transition-colors">
                                                            <div className="text-gold scale-110">{sec.icon}</div>
                                                        </div>
                                                        <h3 className="text-2xl font-serif text-navy group-hover:text-gold transition-colors duration-300">{sec.heading}</h3>
                                                    </div>

                                                    <div className="space-y-5">
                                                        <div className="flex items-start space-x-4">
                                                            <span className="text-[10px] uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1.5 rounded-md flex-shrink-0 mt-0.5 w-16 text-center">For</span>
                                                            <p className="text-gray-600 text-base font-light">{sec.designedFor}</p>
                                                        </div>
                                                        <div className="flex items-start space-x-4">
                                                            <span className="text-[10px] uppercase tracking-widest text-navy/60 font-bold bg-navy/5 px-3 py-1.5 rounded-md flex-shrink-0 mt-0.5 w-16 text-center">Need</span>
                                                            <p className="text-gray-500 text-base font-light leading-relaxed">{sec.required}</p>
                                                        </div>
                                                        <div className="flex items-start space-x-4">
                                                            <span className="text-[10px] uppercase tracking-widest text-green-700 font-bold bg-green-50 px-3 py-1.5 rounded-md flex-shrink-0 mt-0.5 w-16 text-center">Get</span>
                                                            <p className="text-gray-600 text-base font-light leading-relaxed">{sec.weProvide}</p>
                                                        </div>

                                                        {sec.methods && (
                                                            <div className="mt-6 pt-6 border-t border-gray-100">
                                                                <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-bold mb-4">Valuation Methods</p>
                                                                <div className="space-y-3">
                                                                    {sec.methods.map((m: string, mIdx: number) => (
                                                                        <div key={mIdx} className="flex items-start text-base text-gray-500">
                                                                            <div className="w-1.5 h-1.5 rounded-full bg-gold/50 mt-2 mr-3 flex-shrink-0"></div>
                                                                            <span className="font-light leading-relaxed">{m}</span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}

                                        {/* Merchant Banking capabilities grid */}
                                        {service.id === 2 && service.capabilities && (
                                            <div>
                                                <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-bold mb-6">Transaction Structures & Expertise</p>
                                                <div className="grid sm:grid-cols-2 gap-5">
                                                    {service.capabilities.map((cap: any, cIdx: number) => (
                                                        <motion.div
                                                            key={cIdx}
                                                            initial={{ opacity: 0, y: 20 }}
                                                            whileInView={{ opacity: 1, y: 0 }}
                                                            viewport={{ once: true }}
                                                            transition={{ delay: cIdx * 0.08 }}
                                                            whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
                                                            className="group bg-white/60 backdrop-blur-md rounded-2xl border border-gray-200 hover:border-gold/50 p-6 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-default"
                                                        >
                                                            <div className="flex items-center space-x-3 mb-3">
                                                                <div className="p-2.5 bg-navy/5 rounded-xl group-hover:bg-gold/10 transition-colors">
                                                                    <Layers className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                                                                </div>
                                                                <h4 className="text-navy font-serif text-lg group-hover:text-gold transition-colors duration-300">{cap.label}</h4>
                                                            </div>
                                                            <p className="text-gray-500 text-sm font-light leading-relaxed pt-1">{cap.desc}</p>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* CTA */}
            <section className="section-padding bg-navy text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[#0d2847]"></div>
                <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
                <div className="max-w-3xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Get Started</span>
                        <h2 className="text-3xl md:text-5xl font-serif mb-4">
                            Ready to <span className="italic text-gold">Partner</span> with Us?
                        </h2>
                        <p className="text-white/50 text-base font-light mb-10 leading-relaxed">
                            Schedule a confidential consultation with our advisory team to discuss how Clarke Advisors can help you achieve your financial objectives.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center space-x-3 px-12 py-5 bg-gold text-navy font-bold uppercase tracking-[0.15em] text-sm rounded-sm hover:bg-gold-light transition-colors shadow-lg"
                        >
                            <span>Schedule a Consultation</span>
                            <ArrowUpRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
