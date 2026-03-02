import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TransactionsPage = () => {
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

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-20 bg-navy text-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center space-x-4 mb-4">
                        <div className="w-10 h-[1px] bg-gold"></div>
                        <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Proven Track Record</span>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
                        Execution <span className="italic text-gold">Excellence</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/60 text-lg font-light leading-relaxed max-w-2xl">
                        A history of successful mandates across the logistics and transportation sector, delivering value through precise positioning and strategic access.
                    </motion.p>
                </div>
            </section>

            {/* Transactions Grid */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {transactionImages.map((tx, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.6 }}
                                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/40 transition-all duration-500"
                            >
                                {/* Gold top line */}
                                <div className="h-1 bg-gradient-to-r from-gold to-gold-light w-0 group-hover:w-full transition-all duration-600"></div>

                                {/* Image */}
                                <div className="w-full aspect-[4/3] overflow-hidden bg-gray-50">
                                    <img
                                        src={tx.src}
                                        alt={tx.name}
                                        className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                {/* Details */}
                                <div className="p-6 border-t border-gray-100">
                                    <h3 className="text-lg font-serif text-navy mb-2 group-hover:text-gold transition-colors duration-300">{tx.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">{tx.type}</span>
                                        <span className="text-gold font-serif text-lg">{tx.value}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Extended Track Record Lists */}
                    <div className="mt-32 grid md:grid-cols-2 gap-16">
                        {/* Illustrative Transactions */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-3 mb-10"
                            >
                                <div className="w-8 h-[2px] bg-gold"></div>
                                <h2 className="text-2xl md:text-3xl font-serif text-navy">Illustrative <span className="italic text-gold">Transactions</span></h2>
                            </motion.div>

                            <div className="marquee-vertical-container border-t border-navy/10 pt-4">
                                <div className="marquee-vertical-track space-y-4">
                                    {[
                                        // First set of items
                                        ...[
                                            { name: "Van Brunt Warehouse", detail: "Company Sale" },
                                            { name: "Idaho Milk Transport", detail: "Company Sale" },
                                            { name: "XLR8 Truck Lines", detail: "Company Sale" },
                                            { name: "Future Logistics", detail: "Company Sale" },
                                            { name: "Leonard Logistics", detail: "$20,000,000 Company Sale" },
                                            { name: "South East Warehouse", detail: "$4,000,000 Company Sale" },
                                            { name: "Elder Logistics purchased Bowen Transportation", detail: "$5,000,000, Buyside Services" },
                                            { name: "JM Transports", detail: "$8,250,000 Company Sale" },
                                            { name: "Patriot Transit", detail: "$6,000,000 Company Sale" },
                                            { name: "Action 3PL", detail: "$5,000,000, Company Sale" },
                                            { name: "Entech, Oil and Gas Distribution", detail: "$19.5 million (OTCBB), RTO and Equity Raise" },
                                            { name: "T-Haul Trucking", detail: "Company Sale" },
                                            { name: "Landes Trucking", detail: "Food Grade Trucking, $15.0 million, Sale" },
                                            { name: "Kottke Trucking purchased Fellows Trucking", detail: "$6,500,000, Buyside Services" },
                                            { name: "Cliffside Trucking", detail: "$4,000,000, Debt Placement with TAB Bank" },
                                            { name: "ASA Logistics", detail: "Distressed Work Out Services" },
                                            { name: "Off Spec Solutions", detail: "$6,000,000, Majority Sale" },
                                            { name: "Plan Berries", detail: "$2,000,000, Debt Placement" },
                                            { name: "AG Express Inc.", detail: "$6,000,000, Company Sale" },
                                            { name: "United Global Logistics", detail: "$13,000,000, Company Sale" },
                                            { name: "Riggs Companies", detail: "$5,000,000, Debt Placement" },
                                            { name: "JE Williams Trucking", detail: "$7,000,000" },
                                            { name: "H&M Trucking", detail: "$5,000,000, Sale" },
                                            { name: "AG Trucking Inc.", detail: "$30,000,000 Sale" },
                                            { name: "Motor West", detail: "$7,500,000 Company Sale" },
                                            { name: "Star Transportation", detail: "$21,000,000, Distressed Debt Recap" },
                                            { name: "Western Refrigerated Carrier", detail: "$165,000,000, Distressed Financing" },
                                            { name: "LMM Sports Management", detail: "NFL Players Agency, $4.0 million, Equity Raise" },
                                            { name: "Energy and Power Solutions", detail: "Co-Gen Power Generation, $22.0 million, Equity Raise" },
                                            { name: "Dollar Days, Internet Retailing", detail: "RTO/SPAC, $19.0 million (OTCBB), Equity Raise" },
                                            { name: "Rodin, Consumer Electronics", detail: "$3.0 million, Sale" },
                                            { name: "Eaton Vet Labs, Veterinary Medicine", detail: "$3.0 million, Debt Placement" },
                                            { name: "JBM, Electronics", detail: "$20.0 million, Sale" },
                                            { name: "Fallbrook Technologies", detail: "Transmission Manufacturer, $26 million, Equity Raise" },
                                            { name: "Inilex, Inc.", detail: "$3.0 million, Acquisition & Equity Raise" },
                                            { name: "VCommerce, Internet Retailing", detail: "$13.0 million, Equity Raise" },
                                            { name: "Mid States Mechanical", detail: "Mechanical Contractor, $21.0 million, Recap" },
                                            { name: "Succeed Corporation", detail: "Advisory Services" },
                                            { name: "EBCO / Lazy Boy Stores", detail: "Advisory Services" },
                                            { name: "Hawaii Medical Center", detail: "Bankruptcy Advisory Services" },
                                            { name: "Cardiovascular Hospitals of America", detail: "Advisory Services" },
                                            { name: "Quality Oil", detail: "Advisory Services" },
                                            { name: "Mountainside Fitness", detail: "Advisory Services" },
                                            { name: "American Legal Funding", detail: "Placement Agent Services" },
                                            { name: "Duraswitch Industries (Private)", detail: "$3.0 million, Principal Investment" },
                                            { name: "Duraswitch Industries (NASDAQ)", detail: "$10.0 million IPO" },
                                            { name: "Micro Helix, Inc.", detail: "$4.0 million (OTCBB), Equity Raise" },
                                            { name: "Future One, Telecom Services", detail: "$8.0 million, (OTCBB), Equity Raise" },
                                            { name: "Par 3 Management", detail: "Auto Title Financing, Debt Placement" },
                                            { name: "Telserra Global Inc.", detail: "Transaction Processing, $3.0 million, Equity Raise" },
                                            { name: "Incunet.com Inc.", detail: "Technology Incubator, $4.0 million, Equity Raise" },
                                            { name: "PowerOne Data", detail: "Intelligent Metering Systems, $4.0 million, Equity Raise" },
                                            { name: "Telemax, Wireless Provider", detail: "$3.0 million, Principal Investment" },
                                            { name: "Excel Staffing", detail: "PEO Services, $7.0 million, Distressed Debt Recap" },
                                            { name: "Company Finance", detail: "$5.0 million, Principal Investment" },
                                            { name: "One Source Technologies", detail: "$3.0 million (OTCBB), Equity Raise" },
                                            { name: "Realink (Seed)", detail: "$3.0 million, Principal Investment" },
                                            { name: "Realink (Growth)", detail: "$10.0 million, Equity Raise" },
                                            { name: "Scrip Advantage", detail: "$10.0 million, Equity Raise" },
                                            { name: "Lone Genie", detail: "$7.1 million, Principal Investment" }
                                        ],
                                        // Duplicate set for seamless loop
                                        ...[
                                            { name: "Van Brunt Warehouse", detail: "Company Sale" },
                                            { name: "Idaho Milk Transport", detail: "Company Sale" },
                                            { name: "XLR8 Truck Lines", detail: "Company Sale" },
                                            { name: "Future Logistics", detail: "Company Sale" },
                                            { name: "Leonard Logistics", detail: "$20,000,000 Company Sale" },
                                            { name: "South East Warehouse", detail: "$4,000,000 Company Sale" },
                                            { name: "Elder Logistics purchased Bowen Transportation", detail: "$5,000,000, Buyside Services" },
                                            { name: "JM Transports", detail: "$8,250,000 Company Sale" },
                                            { name: "Patriot Transit", detail: "$6,000,000 Company Sale" },
                                            { name: "Action 3PL", detail: "$5,000,000, Company Sale" },
                                            { name: "Entech, Oil and Gas Distribution", detail: "$19.5 million (OTCBB), RTO and Equity Raise" },
                                            { name: "T-Haul Trucking", detail: "Company Sale" },
                                            { name: "Landes Trucking", detail: "Food Grade Trucking, $15.0 million, Sale" },
                                            { name: "Kottke Trucking purchased Fellows Trucking", detail: "$6,500,000, Buyside Services" },
                                            { name: "Cliffside Trucking", detail: "$4,000,000, Debt Placement with TAB Bank" },
                                            { name: "ASA Logistics", detail: "Distressed Work Out Services" },
                                            { name: "Off Spec Solutions", detail: "$6,000,000, Majority Sale" },
                                            { name: "Plan Berries", detail: "$2,000,000, Debt Placement" },
                                            { name: "AG Express Inc.", detail: "$6,000,000, Company Sale" },
                                            { name: "United Global Logistics", detail: "$13,000,000, Company Sale" },
                                            { name: "Riggs Companies", detail: "$5,000,000, Debt Placement" },
                                            { name: "JE Williams Trucking", detail: "$7,000,000" },
                                            { name: "H&M Trucking", detail: "$5,000,000, Sale" },
                                            { name: "AG Trucking Inc.", detail: "$30,000,000 Sale" },
                                            { name: "Motor West", detail: "$7,500,000 Company Sale" },
                                            { name: "Star Transportation", detail: "$21,000,000, Distressed Debt Recap" },
                                            { name: "Western Refrigerated Carrier", detail: "$165,000,000, Distressed Financing" },
                                            { name: "LMM Sports Management", detail: "NFL Players Agency, $4.0 million, Equity Raise" },
                                            { name: "Energy and Power Solutions", detail: "Co-Gen Power Generation, $22.0 million, Equity Raise" },
                                            { name: "Dollar Days, Internet Retailing", detail: "RTO/SPAC, $19.0 million (OTCBB), Equity Raise" },
                                            { name: "Rodin, Consumer Electronics", detail: "$3.0 million, Sale" },
                                            { name: "Eaton Vet Labs, Veterinary Medicine", detail: "$3.0 million, Debt Placement" },
                                            { name: "JBM, Electronics", detail: "$20.0 million, Sale" },
                                            { name: "Fallbrook Technologies", detail: "Transmission Manufacturer, $26 million, Equity Raise" },
                                            { name: "Inilex, Inc.", detail: "$3.0 million, Acquisition & Equity Raise" },
                                            { name: "VCommerce, Internet Retailing", detail: "$13.0 million, Equity Raise" },
                                            { name: "Mid States Mechanical", detail: "Mechanical Contractor, $21.0 million, Recap" },
                                            { name: "Succeed Corporation", detail: "Advisory Services" },
                                            { name: "EBCO / Lazy Boy Stores", detail: "Advisory Services" },
                                            { name: "Hawaii Medical Center", detail: "Bankruptcy Advisory Services" },
                                            { name: "Cardiovascular Hospitals of America", detail: "Advisory Services" },
                                            { name: "Quality Oil", detail: "Advisory Services" },
                                            { name: "Mountainside Fitness", detail: "Advisory Services" },
                                            { name: "American Legal Funding", detail: "Placement Agent Services" },
                                            { name: "Duraswitch Industries (Private)", detail: "$3.0 million, Principal Investment" },
                                            { name: "Duraswitch Industries (NASDAQ)", detail: "$10.0 million IPO" },
                                            { name: "Micro Helix, Inc.", detail: "$4.0 million (OTCBB), Equity Raise" },
                                            { name: "Future One, Telecom Services", detail: "$8.0 million, (OTCBB), Equity Raise" },
                                            { name: "Par 3 Management", detail: "Auto Title Financing, Debt Placement" },
                                            { name: "Telserra Global Inc.", detail: "Transaction Processing, $3.0 million, Equity Raise" },
                                            { name: "Incunet.com Inc.", detail: "Technology Incubator, $4.0 million, Equity Raise" },
                                            { name: "PowerOne Data", detail: "Intelligent Metering Systems, $4.0 million, Equity Raise" },
                                            { name: "Telemax, Wireless Provider", detail: "$3.0 million, Principal Investment" },
                                            { name: "Excel Staffing", detail: "PEO Services, $7.0 million, Distressed Debt Recap" },
                                            { name: "Company Finance", detail: "$5.0 million, Principal Investment" },
                                            { name: "One Source Technologies", detail: "$3.0 million (OTCBB), Equity Raise" },
                                            { name: "Realink (Seed)", detail: "$3.0 million, Principal Investment" },
                                            { name: "Realink (Growth)", detail: "$10.0 million, Equity Raise" },
                                            { name: "Scrip Advantage", detail: "$10.0 million, Equity Raise" },
                                            { name: "Lone Genie", detail: "$7.1 million, Principal Investment" }
                                        ]
                                    ].map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="py-4 border-b border-navy/5 flex justify-between items-end group"
                                        >
                                            <div className="max-w-[70%]">
                                                <span className="text-[11px] text-gold font-bold uppercase tracking-wider block mb-1">Transaction</span>
                                                <span className="text-navy font-serif group-hover:text-gold transition-colors duration-300">{item.name}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[10px] text-charcoal/40 font-bold uppercase tracking-widest block mb-1">Details</span>
                                                <span className="text-[13px] text-charcoal/60 font-medium italic">{item.detail}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {/* Bottom fade */}
                                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none z-10"></div>
                            </div>
                        </div>

                        {/* Valuation Services */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-3 mb-10"
                            >
                                <div className="w-8 h-[2px] bg-gold"></div>
                                <h2 className="text-2xl md:text-3xl font-serif text-navy">Valuation <span className="italic text-gold">Services</span></h2>
                            </motion.div>

                            <div className="marquee-vertical-container border-t border-navy/10 pt-4">
                                <div className="marquee-vertical-track space-y-4">
                                    {[
                                        // First set of items
                                        ...[
                                            "Lone Genie", "Enso Logistics", "Global Forwarding Logistics",
                                            "Seng Teaming Company", "Primelink Express", "Distribution Solution",
                                            "Avala Express", "Quinn’s Trucking Solutions", "ITL",
                                            "Cliff Viessman Transportation", "HO Wolding Transportation",
                                            "Superior Transportation", "Texas GF Transportation", "Coast Haddy",
                                            "JIT Transportation", "Itinio Technology", "Trius Transportation",
                                            "Seattle Freight", "Deep Dive Technologies"
                                        ],
                                        // Repeat items multiple times for smaller lists to fill the track
                                        ...[
                                            "Lone Genie", "Enso Logistics", "Global Forwarding Logistics",
                                            "Seng Teaming Company", "Primelink Express", "Distribution Solution",
                                            "Avala Express", "Quinn’s Trucking Solutions", "ITL",
                                            "Cliff Viessman Transportation", "HO Wolding Transportation",
                                            "Superior Transportation", "Texas GF Transportation", "Coast Haddy",
                                            "JIT Transportation", "Itinio Technology", "Trius Transportation",
                                            "Seattle Freight", "Deep Dive Technologies"
                                        ],
                                        ...[
                                            "Lone Genie", "Enso Logistics", "Global Forwarding Logistics",
                                            "Seng Teaming Company", "Primelink Express", "Distribution Solution",
                                            "Avala Express", "Quinn’s Trucking Solutions", "ITL",
                                            "Cliff Viessman Transportation", "HO Wolding Transportation",
                                            "Superior Transportation", "Texas GF Transportation", "Coast Haddy",
                                            "JIT Transportation", "Itinio Technology", "Trius Transportation",
                                            "Seattle Freight", "Deep Dive Technologies"
                                        ],
                                        ...[
                                            "Lone Genie", "Enso Logistics", "Global Forwarding Logistics",
                                            "Seng Teaming Company", "Primelink Express", "Distribution Solution",
                                            "Avala Express", "Quinn’s Trucking Solutions", "ITL",
                                            "Cliff Viessman Transportation", "HO Wolding Transportation",
                                            "Superior Transportation", "Texas GF Transportation", "Coast Haddy",
                                            "JIT Transportation", "Itinio Technology", "Trius Transportation",
                                            "Seattle Freight", "Deep Dive Technologies"
                                        ]
                                    ].map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="py-5 border-b border-navy/5 flex justify-between items-center group"
                                        >
                                            <span className="text-navy font-serif group-hover:text-gold transition-colors duration-300">{item}</span>
                                            <span className="text-[10px] text-gold font-bold uppercase tracking-[0.2em]">Opinion</span>
                                        </div>
                                    ))}
                                </div>
                                {/* Bottom fade */}
                                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none z-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-navy text-white text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">Explore How We Can Help</h2>
                    <p className="text-white/50 text-base font-light mb-8">Let us show you how Clarke Advisors can deliver results for your business.</p>
                    <Link to="/contact" className="inline-flex items-center space-x-2 px-10 py-4 bg-gold text-navy font-bold uppercase tracking-[0.15em] text-sm rounded-sm hover:bg-gold-light transition-colors">
                        <span>Get in Touch</span>
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default TransactionsPage;
