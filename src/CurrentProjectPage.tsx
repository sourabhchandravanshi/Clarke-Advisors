import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Light color palette variables (could be Tailwind classes)

// Simple Clock component (kept from previous version)
const Clock = () => {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
    };

    return (
        <div className="text-center text-gray-800 font-serif text-2xl md:text-3xl mb-8">
            {now.toLocaleString(undefined, options)}
        </div>
    );
};

// Data for companies (trimmed for brevity – you can expand as needed)
const companies = [
    { code: 'CBT', name: 'Southwest Liquid Bulk Trucking Company', revenue: null, status: 'Active' },
    { code: 'MST', name: 'Midwest Trucking and Logistics Company', revenue: '$13 million', status: 'Active' },
    { code: 'FRE', name: 'Southeast Temperature Controlled Trucking Company', revenue: '$20 million', status: 'Active' },
    { code: 'ACS', name: 'Southwest 3PL (Third Party Logistics)', revenue: '$7 million', status: 'Active' },
    { code: 'NAS', name: 'Non Asset 100 Plus Year-Old Freight Forwarding Company', revenue: '$112 million', status: 'Active' },
    { code: 'MMC', name: 'Rocky Mountain Truck Repair Facility Real Estate', revenue: '$15 million', acres: '7 Acres', status: 'Closed' },
    { code: 'NVB', name: 'Northeastern Third Party Logistics (3PL) and Warehousing', revenue: '$9 million', status: 'Closed' },
    { code: 'TXL', name: 'Southeast and Southwest based Intermodal / Drayage Company', revenue: '$30 million', status: 'Closed' },
    { code: 'NGW', name: 'Northeast Transportation and Warehousing Company', revenue: '$17 million', status: 'Closed' },
    { code: 'OFL', name: 'Northwest 3PL (Third Party Logistics) Company', revenue: '$8 million', status: 'Closed' },
    { code: 'CTW', name: 'West Coast Freight Forwarder and Warehousing Company', revenue: '$54 million', status: 'On Hold' },
    { code: 'ORT', name: 'Midwest Short-Haul and Regional Dry Van Trucking Company', revenue: '$22 million', status: 'On Hold' },
    { code: 'CSB', name: 'West US based E-Commerce Fulfillment Company', revenue: '$5 million', status: 'On Hold' },
    { code: 'NTS', name: 'Northeast Drayage, Transloading and Warehousing Company', revenue: '$6 million', status: 'On Hold' },
    { code: 'WCS', name: 'Rocky Mountain Dry Bulk Transportation Company', revenue: '$8 million', status: 'On Hold' },
    { code: 'TFT', name: 'Southwest US and Mexico Cross-Border Transportation and Logistics', revenue: '$26 million', status: 'On Hold' },
    { code: 'NCT', name: 'Southwest Bulk Grain and Live Haul Transportation Company', revenue: '$27 million', status: 'On Hold' },
    { code: 'TJM', name: 'Southwest Aggregates and Trucking Company', revenue: '$54 million', status: 'On Hold' },
];

const CurrentProjectPage = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app you would send this to a backend. Here we just simulate.
        setSubmitted(true);
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-50 text-gray-800 pt-36 pb-20">
            <div className="max-w-5xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/70 backdrop-blur-lg rounded-xl p-8 shadow-xl border border-gray-200"
                >
                    <div className="flex flex-col items-center space-y-4 mb-10">
                        <h1 className="text-5xl md:text-6xl font-serif text-navy mb-2 text-center tracking-tight">
                            Current Projects
                        </h1>
                        <div className="w-20 h-1 bg-gold mb-4"></div>
                        <Clock />
                    </div>

                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
                        A curated selection of target companies for acquisition and strategic partnerships. For detailed information, please request a teaser via the form below.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-20">
                        {companies.map((c, idx) => (
                            <motion.div
                                key={c.code}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ delay: idx * 0.05 }}
                                className="group bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl font-bold text-navy group-hover:text-gold transition-colors">
                                        {c.code}
                                    </h3>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${c.status === 'Active' ? 'bg-green-100 text-green-700' :
                                            c.status === 'Closed' ? 'bg-red-100 text-red-700' :
                                                'bg-amber-100 text-amber-700'
                                        }`}>
                                        {c.status}
                                    </span>
                                </div>
                                <h4 className="text-gray-800 font-medium mb-4 line-clamp-2 leading-snug">
                                    {c.name}
                                </h4>
                                <div className="space-y-2 border-t border-gray-50 pt-4">
                                    {c.revenue && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Revenue</span>
                                            <span className="text-navy font-semibold">{c.revenue}</span>
                                        </div>
                                    )}
                                    {c.acres && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Acreage</span>
                                            <span className="text-navy font-semibold">{c.acres}</span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 bg-navy text-white rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
                    >
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

                        <div className="relative z-10 max-w-2xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-serif text-gold mb-4">Request a Teaser</h2>
                            <p className="text-gray-300 mb-8">
                                Enter your professional email address to receive comprehensive project details and financial highlights.
                            </p>

                            {submitted ? (
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="bg-gold/10 border border-gold/20 p-6 rounded-lg"
                                >
                                    <p className="text-gold font-medium text-lg">Thank you! Your request has been received.</p>
                                    <p className="text-gray-400 text-sm mt-2">A representative will contact you shortly.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center gap-4">
                                    <div className="w-full relative">
                                        <input
                                            type="email"
                                            placeholder="Professional Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full bg-white/5 border-b-2 border-white/20 px-4 py-4 focus:outline-none focus:border-gold transition-colors text-white placeholder-white/30"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full md:w-auto px-10 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap shadow-lg"
                                    >
                                        Send Request
                                    </button>
                                </form>
                            )}
                            <p className="mt-6 text-xs text-gray-400 italic">
                                *All requests are subject to verification and non-disclosure agreement.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CurrentProjectPage;
