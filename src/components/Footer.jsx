import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-section)', padding: 'var(--spacing-lg) 0', marginTop: 'auto' }}>
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid', gap: '2rem' }}>
                    {/* Brand & Tagline */}
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-accent)' }}>affwell</h3>
                        <p style={{ color: 'var(--color-text-light)' }}>Better wellness, simplified.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Explore</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/blog">Articles</Link></li>
                            <li><Link to="/blog">Categories</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Legal</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link to="/disclosure">Disclosure</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '3rem', paddingTop: '1.5rem', textAlign: 'center', color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} affwell. All rights reserved.
                </div>
            </div>

            <style>{`
        @media (min-width: 768px) {
            .grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
