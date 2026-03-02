import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // placeholder
        alert('Thank you for your inquiry. We will be in touch shortly.');
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-20 bg-navy text-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center space-x-4 mb-4">
                        <div className="w-10 h-[1px] bg-gold"></div>
                        <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Get in Touch</span>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
                        Contact <span className="italic text-gold">Clarke Advisors</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/60 text-lg font-light leading-relaxed max-w-2xl">
                        Schedule a confidential consultation with our investment banking team. We look forward to understanding your business goals.
                    </motion.p>
                </div>
            </section>

            {/* Contact Form + Info */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-5 gap-16">
                        {/* Form */}
                        <div className="lg:col-span-3">
                            <motion.form
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                onSubmit={handleSubmit}
                                className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 space-y-6"
                            >
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mb-2">Full Name</label>
                                        <input
                                            type="text" name="name" value={formData.name} onChange={handleChange} required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-navy focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mb-2">Email</label>
                                        <input
                                            type="email" name="email" value={formData.email} onChange={handleChange} required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-navy focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all"
                                            placeholder="john@company.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mb-2">Phone</label>
                                        <input
                                            type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-navy focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mb-2">Company</label>
                                        <input
                                            type="text" name="company" value={formData.company} onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-navy focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all"
                                            placeholder="ACME Corp"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mb-2">Message</label>
                                    <textarea
                                        name="message" value={formData.message} onChange={handleChange} rows={5} required
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-navy focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all resize-none"
                                        placeholder="Tell us about your business goals..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="inline-flex items-center space-x-2 px-10 py-4 bg-gold text-navy font-bold uppercase tracking-[0.15em] text-sm rounded-sm hover:bg-gold-light transition-colors"
                                >
                                    <span>Send Inquiry</span>
                                    <Send className="w-4 h-4" />
                                </button>
                            </motion.form>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="space-y-8"
                            >
                                <div>
                                    <h3 className="text-2xl font-serif text-navy mb-6">Office Information</h3>
                                    <div className="space-y-5">
                                        <a href="mailto:info@clarkeadvisors.net" className="flex items-start space-x-4 text-gray-500 hover:text-gold transition-colors group">
                                            <Mail className="w-5 h-5 text-gold/50 group-hover:text-gold mt-0.5 transition-colors flex-shrink-0" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-bold mb-1">Email</p>
                                                <p className="text-sm">info@clarkeadvisors.net</p>
                                            </div>
                                        </a>
                                        <a href="tel:+16024840101" className="flex items-start space-x-4 text-gray-500 hover:text-gold transition-colors group">
                                            <Phone className="w-5 h-5 text-gold/50 group-hover:text-gold mt-0.5 transition-colors flex-shrink-0" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-bold mb-1">Phone</p>
                                                <p className="text-sm">(602) 484-0101</p>
                                            </div>
                                        </a>
                                        <div className="flex items-start space-x-4 text-gray-500">
                                            <MapPin className="w-5 h-5 text-gold/50 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-bold mb-1">Location</p>
                                                <p className="text-sm">Phoenix Metropolitan Area, Arizona</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-8">
                                    <h4 className="text-sm font-bold text-navy mb-3">Confidentiality</h4>
                                    <p className="text-gray-400 text-sm font-light leading-relaxed">
                                        All communications are treated with the utmost confidentiality. Clarke Advisors adheres to the highest standards of professional conduct and discretion.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
