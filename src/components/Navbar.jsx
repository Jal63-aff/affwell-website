import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Instagram, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav style={{ backgroundColor: 'var(--color-bg)', padding: '1.5rem 0', position: 'sticky', top: 0, zIndex: 1000, boxShadow: 'var(--shadow-sm)' }}>
            <div className="container flex justify-between items-center">
                <Link to="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                    affwell
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8" style={{ display: 'none' }}> {/* Hidden on mobile, handled by CSS media query usually, but inline for now needs specific handling or class */}
                    {/* Note: using inline styles for quick logic, but better to use classes. 
               I'll use the utility classes I defined in index.css but I need to make sure they work.
               Actually, I didn't define 'hidden' or 'md:flex' in index.css fully. 
               Let me stick to standard CSS classes and ensure index.css supports them or add inline styles for responsiveness.
           */}
                </div>

                <ul className="desktop-menu flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link to={link.path} style={{ fontWeight: '500', color: 'var(--color-text-main)' }}>{link.name}</Link>
                        </li>
                    ))}
                    <div className="flex gap-4 ml-4">
                        <Instagram size={20} color="var(--color-text-main)" />
                        <Twitter size={20} color="var(--color-text-main)" />
                    </div>
                </ul>

                {/* Mobile Menu Button */}
                <div className="mobile-menu-btn" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ backgroundColor: 'var(--color-bg)', overflow: 'hidden' }}
                    >
                        <ul className="flex flex-col items-center gap-4 py-4">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} onClick={toggleMenu} style={{ fontSize: '1.2rem' }}>{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        .desktop-menu { display: none; }
        .mobile-menu-btn { display: block; cursor: pointer; }
        
        @media (min-width: 768px) {
            .desktop-menu { display: flex; }
            .mobile-menu-btn { display: none; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
