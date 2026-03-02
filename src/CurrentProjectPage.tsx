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
                    <div className="flex flex-col items-center space-y-4 mb-6">
                        <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-2 text-center">
                            Current Project
                        </h1>
                        <Clock />
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="px-6 py-2 bg-gold-500 text-white font-semibold rounded hover:bg-gold-600 transition-colors"
                        >
                            Request a Teaser
                        </button>
                    </div>
                    <p className="text-center text-gray-600 mb-8">
                        Below is a curated list of target companies for acquisition. Click a card for details or request a teaser.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        {companies.map((c, idx) => (
                            <motion.div
                                key={c.code}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-white/70 backdrop-blur-lg rounded-xl p-4 border border-gray-200 hover:border-gold-500 hover:shadow-2xl transform hover:scale-105 transition-all"
                            >
                                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                    {c.code} – {c.name}
                                </h3>
                                {c.revenue && (
                                    <p className="text-sm text-gray-600">Revenue: {c.revenue}</p>
                                )}
                                {c.acres && (
                                    <p className="text-sm text-gray-600">Acreage: {c.acres}</p>
                                )}
                                <div className="mt-4">
                                    <p className="text-xs font-medium uppercase">
                                        Status: <span className={`text-${c.status === 'Active' ? 'green' : c.status === 'Closed' ? 'red' : 'orange'}-600`}>{c.status}</span>
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <h2 className="text-2xl font-serif text-gray-900 mb-4">Request a Teaser</h2>
                        {submitted ? (
                            <p className="text-green-600 font-medium">Thank you! Your request has been received.</p>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-4">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gold-400"
                                />
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-gold-500 text-white font-semibold rounded hover:bg-gold-600 transition-colors"
                                >
                                    Send Request
                                </button>
                            </form>
                        )}
                    </div>
                    {/* Final CTA button at the very bottom */}
                    <div className="mt-10 flex justify-center">
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="px-10 py-3 bg-gray-900 text-white font-medium text-lg rounded hover:bg-gray-800 shadow-md transition-colors"
                        >
                            Request a Teaser
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CurrentProjectPage;
