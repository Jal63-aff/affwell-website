import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Home = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const categories = [
        { title: 'Gut Health', desc: 'Probiotics & Digestive Enzymes', color: '#E8F5E9' },
        { title: 'Hormonal Balance', desc: 'Support for natural cycles', color: '#FFF3E0' },
        { title: 'Sleep & Stress', desc: 'Calm your mind & body', color: '#E3F2FD' },
        { title: 'Fitness', desc: 'Fuel your workouts', color: '#F3E5F5' },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section style={{ padding: '6rem 0', backgroundColor: 'var(--color-section)', textAlign: 'center' }}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', color: 'var(--color-text-main)' }}
                    >
                        Better Wellness, <span style={{ color: 'var(--color-accent)' }}>Smarter Choices.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2.5rem', color: 'var(--color-text-light)' }}
                    >
                        affwell helps you discover the best natural supplements with simple guides, reviews, and trusted recommendations.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
                    >
                        <Link to="/blog"><Button>Explore Guides</Button></Link>
                        <Link to="/blog"><Button variant="secondary">Recommended Supplements</Button></Link>
                    </motion.div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid', gap: '2rem' }}>
                        {[
                            { title: 'Quality First', desc: 'We only review supplements with transparent sourcing and clean ingredients.' },
                            { title: 'Research Backed', desc: 'Our guides are grounded in scientific research, not just trends.' },
                            { title: 'Simplicity', desc: 'We cut through the jargon to give you clear, actionable advice.' }
                        ].map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: 'var(--shadow-sm)' }}
                            >
                                <CheckCircle color="var(--color-accent)" size={32} style={{ marginBottom: '1rem' }} />
                                <h3 style={{ marginBottom: '0.5rem' }}>{benefit.title}</h3>
                                <p style={{ color: 'var(--color-text-light)' }}>{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="section" style={{ backgroundColor: '#FAFAFA' }}>
                <div className="container">
                    <div className="flex justify-between items-center" style={{ marginBottom: '3rem' }}>
                        <h2>Explore Categories</h2>
                        <Link to="/blog" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-accent)', fontWeight: '600' }}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ display: 'grid', gap: '1.5rem' }}>
                        {categories.map((cat, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                style={{
                                    padding: '2rem',
                                    backgroundColor: cat.color,
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    textAlign: 'center'
                                }}
                            >
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{cat.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>{cat.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials / Social Proof */}
            <section className="section">
                <div className="container text-center">
                    <h2 style={{ marginBottom: '3rem' }}>Trusted by Wellness Seekers</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8" style={{ display: 'grid', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
                        {[
                            { text: "Finally a site that explains supplements simply without the hype. Found my go-to probiotic here!", author: "Sarah J." },
                            { text: "The research breakdowns are amazing. I feel confident in what I'm buying now.", author: "Mike T." }
                        ].map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                style={{ padding: '2rem', backgroundColor: 'var(--color-section)', borderRadius: '8px' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
                                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#FFBE7A" color="#FFBE7A" />)}
                                </div>
                                <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"{testimonial.text}"</p>
                                <p style={{ fontWeight: '600' }}>— {testimonial.author}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
        @media (min-width: 768px) {
            .grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
            .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
            .lg\\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
        </div>
    );
};

export default Home;
