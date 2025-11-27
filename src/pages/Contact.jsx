import React from 'react';
import Button from '../components/Button';

const Contact = () => {
    return (
        <div className="section">
            <div className="container" style={{ maxWidth: '600px' }}>
                <h1 className="text-center" style={{ marginBottom: '1rem' }}>Contact Us</h1>
                <p className="text-center" style={{ marginBottom: '3rem', color: 'var(--color-text-light)' }}>
                    Have a question or suggestion? We'd love to hear from you.
                </p>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                        <textarea
                            rows="5"
                            placeholder="How can we help?"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)' }}
                        ></textarea>
                    </div>

                    <Button type="submit" style={{ width: '100%' }}>Send Message</Button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
