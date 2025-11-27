import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Gut Health', 'Hormonal Balance', 'Sleep & Stress', 'Fitness', 'Women\'s Health', 'Men\'s Health'];

    const posts = [
        {
            id: 1,
            title: 'Top 5 Probiotics for Gut Health in 2024',
            category: 'Gut Health',
            excerpt: 'Discover the best research-backed probiotics to improve digestion and boost immunity.',
            image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'Understanding Cortisol: How to Manage Stress Naturally',
            category: 'Sleep & Stress',
            excerpt: 'Learn how adaptogens like Ashwagandha can help lower cortisol levels and improve sleep.',
            image: 'https://images.unsplash.com/photo-1515023115689-589c33841d8b?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            title: 'The Ultimate Guide to Whey vs. Plant Protein',
            category: 'Fitness',
            excerpt: 'Which protein powder is right for you? We break down the pros and cons of each type.',
            image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&q=80&w=800'
        }
    ];

    const filteredPosts = activeCategory === 'All' ? posts : posts.filter(post => post.category === activeCategory);

    return (
        <div className="section">
            <div className="container">
                <h1 className="text-center" style={{ marginBottom: '3rem' }}>Wellness Guides & Reviews</h1>

                {/* Categories */}
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '3rem', justifyContent: 'center' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                border: activeCategory === cat ? 'none' : '1px solid var(--color-border)',
                                backgroundColor: activeCategory === cat ? 'var(--color-accent)' : 'transparent',
                                color: activeCategory === cat ? 'white' : 'var(--color-text-main)',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid', gap: '2rem', marginBottom: '4rem' }}>
                    {filteredPosts.map(post => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', backgroundColor: 'white' }}
                        >
                            <div style={{ height: '200px', overflow: 'hidden' }}>
                                <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontWeight: '600', textTransform: 'uppercase' }}>{post.category}</span>
                                <h3 style={{ margin: '0.5rem 0 1rem', fontSize: '1.2rem' }}>
                                    <Link to={`/review/${post.id}`}>{post.title}</Link>
                                </h3>
                                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>{post.excerpt}</p>
                                <Link to={`/review/${post.id}`} style={{ color: 'var(--color-text-main)', fontWeight: '600', textDecoration: 'underline' }}>Read More</Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter */}
                <div style={{ backgroundColor: 'var(--color-section)', padding: '3rem', borderRadius: '12px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Join the affwell Community</h2>
                    <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)' }}>Get the latest wellness tips and exclusive supplement reviews delivered to your inbox.</p>
                    <div style={{ display: 'flex', gap: '1rem', maxWidth: '500px', margin: '0 auto', flexDirection: 'column' }}>
                        {/* Note: In a real app, this would be a form. Keeping it simple for UI. */}
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                            />
                            <Button>Subscribe</Button>
                        </div>
                    </div>
                    <style>{`
            @media (max-width: 600px) {
                div > div[style*="display: flex"] { flexDirection: column; }
            }
          `}</style>
                </div>
            </div>

            <style>{`
        @media (min-width: 768px) {
            .grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
        </div>
    );
};

export default Blog;
