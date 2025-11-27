import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Check, AlertCircle, ExternalLink, Star, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';

const ProductReview = () => {
    const { id } = useParams();
    const [showMobileCta, setShowMobileCta] = useState(false);

    // Show mobile sticky CTA after scrolling down a bit
    useEffect(() => {
        const handleScroll = () => {
            setShowMobileCta(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Mock data
    const product = {
        name: "GutRestore Pro+",
        tagline: "The ultimate daily probiotic for digestive balance.",
        rating: 4.9,
        reviews: 1240,
        price: "$49.99",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800",
        description: "GutRestore Pro+ is a high-potency probiotic supplement designed to support a healthy gut microbiome. With 50 billion CFUs and 12 diverse strains, it targets bloating, irregularity, and immune health.",
        pros: ["50 Billion CFUs", "Shelf-stable (no refrigeration needed)", "Includes prebiotic fiber", "Third-party tested", "60-day money-back guarantee"],
        cons: ["Premium price point", "Large capsule size"],
        ingredients: "Lactobacillus acidophilus, Bifidobacterium lactis, Organic Inulin (Prebiotic), Vegetable Cellulose (Capsule).",
        verdict: "If you're looking for a serious probiotic to reset your gut health, GutRestore Pro+ is our top pick. While it's pricier than drugstore brands, the potency and strain diversity justify the cost.",
        affiliateLink: "#"
    };

    return (
        <div className="section" style={{ position: 'relative' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                {/* Header */}
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#E8F5E9', padding: '0.5rem 1rem', borderRadius: '20px', marginBottom: '1rem', color: '#166534', fontWeight: '600', fontSize: '0.9rem' }}>
                        <ShieldCheck size={16} /> Editor's Choice
                    </div>
                    <h1 style={{ margin: '0.5rem 0 1rem', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>{product.name} Review</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', maxWidth: '700px', margin: '0 auto' }}>{product.tagline}</p>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12" style={{ display: 'grid', gap: '3rem' }}>

                    {/* Left Column: Content */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
                            <img src={product.image} alt={product.name} style={{ width: '100%', display: 'block' }} />
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '700', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Star fill="#FFBE7A" color="#FFBE7A" size={20} /> {product.rating}/5
                            </div>
                        </div>

                        <h2 style={{ marginBottom: '1rem' }}>What is {product.name}?</h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)', fontSize: '1.05rem' }}>{product.description}</p>

                        <h2 style={{ marginBottom: '1rem' }}>Ingredient Analysis</h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)', fontSize: '1.05rem' }}>{product.ingredients}</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                            <div style={{ backgroundColor: '#F0FDF4', padding: '1.5rem', borderRadius: '12px', border: '1px solid #BBF7D0' }}>
                                <h3 style={{ color: '#166534', marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Check size={20} /> The Good
                                </h3>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {product.pros.map((pro, i) => (
                                        <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'start', fontSize: '0.95rem', color: '#14532D' }}>
                                            <div style={{ minWidth: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#166534', marginTop: '8px' }}></div>
                                            {pro}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div style={{ backgroundColor: '#FEF2F2', padding: '1.5rem', borderRadius: '12px', border: '1px solid #FECACA' }}>
                                <h3 style={{ color: '#991B1B', marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <AlertCircle size={20} /> The Bad
                                </h3>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {product.cons.map((con, i) => (
                                        <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'start', fontSize: '0.95rem', color: '#7F1D1D' }}>
                                            <div style={{ minWidth: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#991B1B', marginTop: '8px' }}></div>
                                            {con}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div style={{ backgroundColor: 'var(--color-section)', padding: '2rem', borderRadius: '12px', marginBottom: '2rem' }}>
                            <h2 style={{ marginBottom: '1rem' }}>Our Verdict</h2>
                            <p style={{ marginBottom: '0', color: 'var(--color-text-main)', fontSize: '1.1rem', fontStyle: 'italic' }}>"{product.verdict}"</p>
                        </div>
                    </div>

                    {/* Right Column: Sticky CTA (Desktop) */}
                    <div style={{ position: 'relative' }}>
                        <div className="sticky-sidebar" style={{ position: 'sticky', top: '100px', backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--color-border)' }}>
                            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '0.9rem', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>Best Price Available</span>
                                <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-text-main)', margin: '0.5rem 0' }}>{product.price}</div>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '0.5rem' }}>
                                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#FFBE7A" color="#FFBE7A" />)}
                                </div>
                                <span style={{ fontSize: '0.85rem', color: '#888' }}>Based on {product.reviews} reviews</span>
                            </div>

                            <motion.div
                                animate={{ scale: [1, 1.02, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <Button
                                    style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#D32F2F', color: 'white', border: 'none' }} // Red/High contrast for conversion
                                    onClick={() => window.open(product.affiliateLink, '_blank')}
                                >
                                    Check Availability <ExternalLink size={20} />
                                </Button>
                            </motion.div>

                            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: '#555' }}>
                                    <TrendingUp size={16} color="green" /> High demand right now
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: '#555' }}>
                                    <ShieldCheck size={16} color="green" /> 30-Day Money Back Guarantee
                                </div>
                            </div>

                            <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '1.5rem', textAlign: 'center', lineHeight: '1.4' }}>
                                *We may earn a commission if you buy through our link. This helps support our research.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Mobile Sticky Bottom Bar */}
            <AnimatePresence>
                {showMobileCta && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        style={{
                            position: 'fixed',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            backgroundColor: 'white',
                            padding: '1rem',
                            boxShadow: '0 -4px 12px rgba(0,0,0,0.1)',
                            zIndex: 100,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem'
                        }}
                        className="md:hidden" // Tailwind class to hide on desktop if configured, but inline style needed for pure CSS approach
                    >
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{product.price}</span>
                            <span style={{ fontSize: '0.8rem', color: 'green' }}>In Stock</span>
                        </div>
                        <Button
                            style={{ flex: 1, backgroundColor: '#D32F2F', color: 'white', border: 'none' }}
                            onClick={() => window.open(product.affiliateLink, '_blank')}
                        >
                            Check Price
                        </Button>
                        <style>{`
                    @media (min-width: 1024px) {
                        .md\\:hidden { display: none !important; }
                    }
                `}</style>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 1024px) {
            .grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
            .lg\\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
            div[style*="gridColumn: 'span 2'"] { grid-column: span 2; }
        }
      `}</style>
        </div>
    );
};

export default ProductReview;
