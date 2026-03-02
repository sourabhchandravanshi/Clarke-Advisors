import React from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeamPage = () => {
    const members = [
        {
            name: 'Norman E. Clarke',
            role: 'Managing Partner',
            image: '/assets/images/norman-clarke.jpg',
            bio: 'Distinguished figure in investment banking and venture capital. Founder and Managing Partner of Clarke Advisors.',
            fullBio: [
                'Mr. Clarke has become a distinguished figure in the fields of investment banking and venture capital. Prior to establishing Clarke Advisors, Mr. Clarke served as the Founder, CEO, and Senior Managing Partner of Windstone Capital Partners, Inc. for eight years. This tech-focused firm, which comprised 15 members, expanded its operations throughout the western U.S., overseeing private equity placements and M&A deals.',
                'In addition, Mr. Clarke managed a Venture Capital Fund, in which he invested and cultivated 15 early-stage companies, primarily within the tech and service sectors, in affiliation with prominent capital groups such as Internet Capital Group, NGEN, and Morgan Stanley. His career kicked off at Hyatt Hotel Corporation, which paved the way for senior positions at AT&T, MCI, and a Phoenix-based company called Three Five Systems.',
                'A graduate of Michigan State University and Wayne State University, Mr. Clarke now dedicates his knowledge to The Clarke Library as a Board member. He possesses FINRA Series 7, 79, and 63 licenses.'
            ]
        },
        {
            name: 'Bob Peach',
            role: 'Senior Managing Director',
            image: '/assets/images/bob-peach.png',
            bio: 'Seasoned technology and computing expert with over three decades of success in launching multiple companies.',
            fullBio: [
                'Mr. Peach is a seasoned technology and computing expert with over three decades of success in launching multiple companies. His career includes roles such as Managing Director at Windstone Capital Partners and Founder of Saguaro Venture Partners. His leadership as Vice President of Sales for 1Direct resulted in a successful acquisition and the establishment of Rand Federal.',
                'Mr. Peach’s strategic management of sales and technical teams has led to notable system deployments at DOE, NASA JPL, Boeing, Lockheed Martin, and many universities. Additionally, he co-founded Abba Technologies. From 1986 to 1993, he served as a technical consultant for esteemed corporations such as Control Data and Digital Equipment Corp.',
                'During his time at the University of Arizona, made significant contributions to the development of the pioneering 3-D mine design system. Mr. Peach served in the Intelligence branch of the U.S Air Force, where he held DOD and DOE security clearances. Alongside his technical expertise, he has held 7, 63, and 79 FINRA securities licenses.'
            ]
        },
        {
            name: 'Juri Varangu',
            role: 'Senior Advisor',
            image: '/assets/images/juri-varangu.jpg',
            bio: 'Over 40 years of experience in business, management, sales, and marketing across multiple industries.',
            fullBio: [
                'Mr. Varangu has accumulated over 40 years of experience in business, management, sales, and marketing. He has made a distinguished mark in multiple industries throughout his career. Mr. Varangu began his professional journey at Allstate Insurance and subsequently led Canadian operations for Policy Management Systems.',
                'He later joined Remanco Inc. as the Director of Sales for North America and Managing Director International. Mr. Varangu is the founder of Capdata Inc., a leading hotel customer technology product. His introduction of “virtual imaging” technology in Canadian television uniquely positioned him within the industry, leading to his role as Vice President and Executive Producer at Pyman Media Group.',
                'Today, his vast experience benefits Clarke Advisors LLC. Mr. Varangu holds a Business Diploma from Ryerson Polytechnic Institute and a Bachelor of Science in Business Administration from the University of Akron, Ohio.'
            ]
        },
        {
            name: 'Steven Keim',
            role: 'Senior Advisor',
            image: '/assets/images/SteveK.jpg', // Updated with actual headshot
            bio: 'Expert in warehousing, logistics, and transportation with a unique perspective on supply chain issues.',
            fullBio: [
                'Steven Keim works closely with principals, lenders, law firms, and others. Before joining Clarke Advisors, Steven was a Managing Director of Coldwell Banker Commercial Prime Properties. Prior, he was designated broker of Commerce One Realty, a member of the NAI Global Commercial Real Estate network.',
                'Mr. Keim’s experience is broad in the warehousing, logistics, and transportation industries and offers a unique perspective on supply chain-related issues and opportunities. Mr. Keim is a co-founder of the iWest group of companies, a collection of asset-based providers of third-party logistics, final mile transportation, and procurement management.',
                'Acquisition and disposition of related real estate components of supply chain-related companies is an area of specialty in his practice. Mr. Keim studied Real Estate Law at Idaho State University and Business Management at the University of Denver.'
            ]
        },
        {
            name: 'Barbra Holden',
            role: 'Senior Analyst',
            image: '/assets/images/Barbra-2048x1360.jpg', // Updated with actual headshot
            bio: 'Financial expert and entrepreneur with a background in commercial finance and the film industry.',
            fullBio: [
                'Ms. Holden has held key roles in both the finance and film industries. Her financial expertise includes serving as a top-producing Vice President and Business Development Officer at Bank of America’s Commercial Finance Group, representing the bank in middle-market transactions across the Southwest.',
                'Ms. Holden is also a versatile entrepreneur, having launched businesses in video production, trainings & seminars, digital design & marketing, and graphic design. Her film industry experience includes film direction and Director of Development for Aaron Spelling Productions.',
                'Her achievements have earned her various awards, including The Gisbert Award and The Start Award for Innovation. She pursued her education at Ohio State University, UCLA, and The American Film Institute.'
            ]
        },
        {
            name: 'Catherine Synan',
            role: 'Senior Analyst',
            image: '/assets/images/catherine-synan.jpg',
            bio: 'Experienced entrepreneur, marketer, analyst, and data expert in business services and consumer goods.',
            fullBio: [
                'Ms. Synan is an experienced entrepreneur, marketer, analyst, and data expert. She has successfully launched products, brands, and businesses across various industries, including business services and consumer goods.',
                'Catherine is well-versed in business and data technology tools and excels at evaluating market dynamics and constructing involved databases. Her analytical strengths enable her to effectively dissect complex data.',
                'She holds a BS in Marketing from Arizona State University. Catherine’s unique blend of business acumen and technical expertise serve as the foundation for her comprehensive approach to developing strategies.'
            ]
        },
        {
            name: 'Carson Maxey',
            role: 'Analyst',
            image: '/assets/images/Carson.jpg', // Updated with actual headshot
            bio: 'Investment banking analyst specializing in financial modeling and company valuations.',
            fullBio: [
                'Mr. Maxey is an investment banking analyst specializing in financial modeling and company valuations within the transportation and logistics sector. He plays a key role in supporting live engagements through marketing materials and financial analyses.',
                'Mr. Maxey is adept at evaluating companies and constructing enterprise valuation models grounded in historical financial data.',
                'Currently, he is pursuing a Bachelor of Science in Finance and Economics at Grand Canyon University, where he also serves as a Sector Head for the Student Managed Investment Fund, managing a $5 million portfolio. His analytical rigor and sector expertise underpin a strategic approach to transaction execution.'
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="pt-32 pb-24 bg-navy text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center space-x-3 mb-6 px-4 py-2 bg-gold/10 border border-gold/20 rounded-full"
                    >
                        <div className="w-2 h-2 rounded-full bg-gold animate-pulse"></div>
                        <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold">The Leadership Team</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-serif mb-8 leading-tight max-w-4xl"
                    >
                        Principals & <span className="italic text-gold">Advisors</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/60 text-xl font-light leading-relaxed max-w-2xl"
                    >
                        Our team combines deep logistics sector knowledge with sophisticated investment banking expertise to deliver exceptional results for our clients.
                    </motion.p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="space-y-32">
                        {members.map((member, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className={`grid md:grid-cols-12 gap-12 items-start ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Member Image */}
                                <div className={`md:col-span-4 ${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                                    <div className="group relative">
                                        <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl bg-navy/10 border-4 border-white">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop';
                                                }}
                                            />
                                        </div>
                                        {/* Accent Border */}
                                        <div className="absolute -inset-4 border-2 border-gold/20 rounded-[2.5rem] -z-10 group-hover:scale-105 transition-transform duration-700"></div>
                                    </div>
                                </div>

                                {/* Member Content */}
                                <div className={`md:col-span-8 ${idx % 2 !== 0 ? 'md:order-1' : ''}`}>
                                    <div className="max-w-3xl">
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            className="text-gold text-[11px] uppercase tracking-[0.4em] font-bold block mb-3"
                                        >
                                            {member.role}
                                        </motion.span>

                                        <h2 className="text-4xl md:text-5xl font-serif text-navy mb-8">
                                            {member.name}
                                        </h2>

                                        <div className="space-y-6">
                                            {member.fullBio.map((paragraph, pIdx) => (
                                                <motion.p
                                                    key={pIdx}
                                                    initial={{ opacity: 0, x: idx % 2 === 0 ? 20 : -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: pIdx * 0.1 }}
                                                    className="text-gray-600 text-lg leading-relaxed font-light first-letter:text-3xl first-letter:font-serif first-letter:text-gold first-letter:mr-1 first-letter:float-left first-letter:leading-none"
                                                >
                                                    {paragraph}
                                                </motion.p>
                                            ))}
                                        </div>

                                        <div className="mt-10 flex items-center space-x-6">
                                            <a href="#" className="flex items-center space-x-2 text-navy hover:text-gold transition-colors font-bold uppercase tracking-widest text-[10px] group">
                                                <Linkedin className="w-4 h-4" />
                                                <span>LinkedIn Profile</span>
                                                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                            </a>
                                            <div className="w-[1px] h-4 bg-navy/10"></div>
                                            <a href="#" className="flex items-center space-x-2 text-navy hover:text-gold transition-colors font-bold uppercase tracking-widest text-[10px] group">
                                                <Mail className="w-4 h-4" />
                                                <span>Contact Principal</span>
                                                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-navy text-white text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">Partner with our <span className="italic text-gold">Leadership</span></h2>
                    <p className="text-white/50 text-xl font-light mb-12">Connect with our principals to discuss your strategic objectives and learn how our expertise can drive your success.</p>
                    <Link to="/contact" className="inline-flex items-center space-x-3 px-12 py-5 bg-gold text-navy font-bold uppercase tracking-[0.2em] text-sm rounded-sm hover:bg-gold-light transition-all transform hover:-translate-y-1 shadow-xl">
                        <span>Initiate Conversation</span>
                        <ChevronRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default TeamPage;
