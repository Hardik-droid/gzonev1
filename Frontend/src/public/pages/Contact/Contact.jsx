import React, { useState } from 'react';
import Section from '../../components/layouts/Section';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

/**
 * CTABanner Component
 */
const CTABanner = ({
    heading,
    description,
    buttonText = 'Learn More',
    onButtonClick,
    bgColor = 'bg-bg-secondary',
    className = ''
}) => {
    return (
        <div
            className={`p-16 flex flex-col sm:flex-row items-center justify-between gap-10 rounded-3xl ${bgColor} border border-white/10 ${className}`}
        >
            <div className="flex-1 space-y-4">
                <h3 className="text-heading-md text-white">
                    {heading}
                </h3>
                {description && (
                    <p className="text-sm text-text-muted font-jetmono uppercase tracking-widest leading-relaxed">
                        {description}
                    </p>
                )}
            </div>

            <Button
                onClick={onButtonClick}
                variant="primary"
                size="md"
            >
                {buttonText} <span>↗</span>
            </Button>
        </div>
    );
};

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <>
            <main className="bg-bg-primary overflow-x-hidden text-text-primary">
                {/* Hero Section */}
                <Section
                    width="wide"
                    padding="py-24"
                    className="bg-bg-secondary"
                    align="center"
                    headingTag="h1"
                    headingSize="xl"
                    title="GET IN TOUCH WITH GZONESPHERE"
                    subtitle="HAVE QUESTIONS, FEEDBACK, OR PARTNERSHIP IDEAS? WE'D LOVE TO HEAR FROM YOU."
                />

                {/* Contact Form Section */}
                <Section className="bg-bg-primary" padding="py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                        {/* Left Side - Contact Information */}
                        <div className="flex flex-col gap-12">
                            <div>
                                <h2 className="heading-lg mb-12">CONTACT</h2>
                                <div className="space-y-8 text-text-muted font-jetmono text-sm">
                                    <div>
                                        <p className="text-text-primary font-black mb-2 tracking-widest uppercase text-xs">LOCATION</p>
                                        <p>123 Gaming Street</p>
                                        <p>Tech City, TC 12345</p>
                                        <p>United States</p>
                                    </div>

                                    <div>
                                        <p className="text-text-primary font-black mb-2 tracking-widest uppercase text-xs">EMAIL</p>
                                        <p className="hover:text-accent-cyan cursor-pointer transition-colors">contact@gzonesphere.com</p>
                                        <p className="hover:text-accent-cyan cursor-pointer transition-colors">support@gzonesphere.com</p>
                                    </div>

                                    <div>
                                        <p className="text-text-primary font-black mb-2 tracking-widest uppercase text-xs">PHONE</p>
                                        <p>+1 (555) 123-4567</p>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <Card className="w-full h-[300px] bg-bg-surface flex items-center justify-center border-border-dark" hover={false}>
                                <div className="text-center">
                                    <div className="text-text-muted text-6xl mb-4">📍</div>
                                    <p className="text-text-muted font-jetmono text-sm">Map Location</p>
                                </div>
                            </Card>
                        </div>

                        {/* Right Side - Contact Form */}
                        <div>
                            <Card className="bg-bg-surface p-12 border-border-dark" hover={false}>
                                <h3 className="heading-lg mb-10 text-text-primary">
                                    SEND US A MESSAGE
                                </h3>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="YOUR NAME"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-text-muted focus:border-accent-cyan transition-all outline-none font-jetmono text-sm tracking-wide"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="YOUR EMAIL"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-text-muted focus:border-accent-cyan transition-all outline-none font-jetmono text-sm tracking-wide"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <input
                                            type="text"
                                            name="subject"
                                            placeholder="SUBJECT"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-text-muted focus:border-accent-cyan transition-all outline-none font-jetmono text-sm tracking-wide"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <textarea
                                            name="message"
                                            placeholder="YOUR MESSAGE"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={6}
                                            className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-text-muted focus:border-accent-cyan transition-all outline-none font-jetmono text-sm tracking-wide resize-none"
                                            required
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        fullWidth
                                        size="lg"
                                    >
                                        SEND MESSAGE →
                                    </Button>
                                </form>
                            </Card>
                        </div>
                    </div>
                </Section>

                {/* Additional Info Section */}
                <Section className="bg-bg-primary" padding="pt-0 pb-20">
                    <CTABanner
                        heading="JOIN OUR COMMUNITY"
                        description="Connect with gamers worldwide and stay updated with the latest news."
                        buttonText="JOIN NOW"
                        className="bg-bg-surface"
                    />
                </Section>
            </main>
        </>
    );
};

export default ContactPage;
