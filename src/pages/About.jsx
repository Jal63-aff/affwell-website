import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="section">
            <div className="container" style={{ maxWidth: '800px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '2rem', textAlign: 'center' }}
                >
                    About affwell
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                    <p>
                        At affwell, our mission is simple: to simplify wellness decisions. In a world flooded with supplements and health advice, it's hard to know what's real and what's just marketing. We're here to cut through the noise.
                    </p>

                    <p>
                        We believe in transparency and science. Every recommendation on our site is backed by research and thorough analysis. We don't just list products; we explain <em>why</em> they might work for you, breaking down ingredients and benefits in plain English.
                    </p>

                    <p>
                        Our goal is to empower you to make smarter choices for your body. Whether you're looking to improve your gut health, balance your hormones, or optimize your fitness, affwell is your trusted partner on your wellness journey.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
