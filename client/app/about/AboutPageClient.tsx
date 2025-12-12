'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Newsletter from '../components/Newsletter';
import About from '../components/About';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface SisterCompany {
    id: number;
    name: string;
    description: string;
    specialties: string[];
    website?: string;
    logo?: string;
}

interface AboutPageClientProps {
    aboutText: string;
    historyText: string;
    missionText: string;
    visionText: string;
    sisterCompanies: SisterCompany[];
}

const AboutPageClient: React.FC<AboutPageClientProps> = ({
    aboutText,
    historyText,
    missionText,
    visionText,
    sisterCompanies,
}) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const cardVariants = {
        initial: { opacity: 0, y: 50 },
        animate: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                delay: i * 0.2,
                ease: 'easeOut',
            },
        }),
        hover: {
            y: -10,
            transition: {
                duration: 0.3,
                ease: 'easeInOut',
            },
        },
    };

    const iconVariants = {
        initial: { scale: 0, rotate: -180 },
        animate: (i: number) => ({
            scale: 1,
            rotate: 0,
            transition: {
                duration: 0.5,
                delay: i * 0.2 + 0.2,
                ease: 'easeOut',
            },
        }),
        hover: {
            scale: 1.1,
            rotate: 5,
            transition: {
                duration: 0.3,
            },
        },
    };

    // Parse history text into paragraphs (split by periods followed by space and capital letter)
    const historyParagraphs = historyText
        .split(/(?<=\.) (?=[A-Z])/)
        .filter(p => p.trim().length > 0);

    return (
        <>
            {/* Company Information Section - Hero Banner */}
            <div className="w-full relative h-[300px] md:h-[400px] overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <Image
                        src="/assets/about-hero.jpg"
                        alt="Zyre Pharmaceuticals Laboratory"
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/70"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
                            <span className="text-[var(--color-zyre-red)]">About </span>
                            <span className="text-white">
                                Zyre Pharmaceuticals
                            </span>
                        </h1>

                        <p className="text-sm md:text-base lg:text-lg text-white/95 leading-relaxed max-w-3xl">
                            {aboutText}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* About component with Mission, Vision, and Timeline */}
            <About mission={missionText} vision={visionText} />

            {/* Company History Section */}
            <div className="w-full bg-gradient-to-br from-white via-[var(--color-blue-50)] to-primary/5 py-10 md:py-16 px-4 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="text-primary">Our </span>
                            <span className="text-[var(--color-zyre-red)]">History</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 md:p-12 relative overflow-hidden"
                    >
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-primary/10 rounded-full blur-3xl -z-0"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary/5 to-primary/10 rounded-full blur-3xl -z-0"></div>

                        <div className="relative z-10 space-y-6">
                            {historyParagraphs.length > 0 ? (
                                historyParagraphs.map((paragraph, index) => (
                                    <motion.p
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                                        className="text-lg md:text-xl text-gray-700 leading-relaxed"
                                    >
                                        {paragraph}
                                    </motion.p>
                                ))
                            ) : (
                                <motion.p
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="text-lg md:text-xl text-gray-700 leading-relaxed"
                                >
                                    {historyText}
                                </motion.p>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Our Sister Companies Section */}
            <div className="w-full bg-gradient-to-b from-primary/5 via-white to-primary/5 py-12 md:py-16 px-4 md:px-8">
                {/* Header Section */}
                <div className="max-w-4xl mx-auto mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="text-3xl md:text-4xl font-bold mb-3">
                            <span className="text-primary">Our Sister </span>
                            <span className="text-primary">Companies</span>
                        </h1>
                        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full"></div>
                        <p className="text-base text-gray-600 max-w-2xl mx-auto">
                            Part of a family of pharmaceutical companies dedicated to
                            improving healthcare outcomes through innovation, collaboration,
                            and excellence.
                        </p>
                    </motion.div>
                </div>

                {/* Companies Carousel */}
                <div className="max-w-4xl mx-auto relative">
                    {/* Navigation Arrows */}
                    <button
                        onClick={() => setCurrentSlide((prev) => (prev === 0 ? Math.max(0, sisterCompanies.length - 2) : prev - 1))}
                        className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
                        aria-label="Previous"
                    >
                        <FaChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setCurrentSlide((prev) => (prev >= sisterCompanies.length - 2 ? 0 : prev + 1))}
                        className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
                        aria-label="Next"
                    >
                        <FaChevronRight className="w-4 h-4" />
                    </button>

                    {/* Carousel Container */}
                    <div className="overflow-hidden px-8 md:px-0">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                {sisterCompanies.slice(currentSlide, currentSlide + 2).map((company) => (
                                    <div
                                        key={company.id}
                                        className="bg-white rounded-xl shadow-lg border-2 border-primary/20 overflow-hidden flex flex-col h-full hover:border-primary/50 transition-colors"
                                    >
                                        {/* Blue Top Accent */}
                                        <div className="h-1.5 bg-gradient-to-r from-primary to-primary/70"></div>

                                        {/* Content */}
                                        <div className="p-6 flex flex-col h-full">
                                            {/* Logo */}
                                            <div className="w-40 h-40 mx-auto mb-4 flex items-center justify-center bg-primary/5 rounded-xl p-4">
                                                {company.logo ? (
                                                    <Image
                                                        src={company.logo}
                                                        alt={`${company.name} logo`}
                                                        width={160}
                                                        height={160}
                                                        className="w-full h-full object-contain"
                                                    />
                                                ) : (
                                                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-4xl font-bold">
                                                        {company.name.charAt(0)}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Company Name */}
                                            <h3 className="text-lg font-bold text-primary text-center mb-3">
                                                {company.name}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-sm text-gray-600 text-center mb-6 leading-relaxed flex-1">
                                                {company.description}
                                            </p>

                                            {/* Website Link */}
                                            {company.website ? (
                                                <a
                                                    href={company.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block w-full py-2.5 bg-primary text-white text-center rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-md"
                                                >
                                                    Visit Website
                                                </a>
                                            ) : (
                                                <div className="block w-full py-2.5 bg-gray-200 text-gray-500 text-center rounded-md text-sm font-medium cursor-not-allowed">
                                                    Coming Soon
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dot Indicators */}
                    <div className="flex justify-center gap-2 mt-6">
                        {Array.from({ length: Math.ceil(sisterCompanies.length / 2) }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index * 2)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${Math.floor(currentSlide / 2) === index
                                    ? 'bg-primary w-8'
                                    : 'bg-primary/30 hover:bg-primary/50'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Additional Info Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="max-w-4xl mx-auto mt-20 text-center"
                >
                    <div className="bg-white rounded-2xl p-8 md:p-12">
                        <h2 className="text-3xl font-bold text-primary mb-4">
                            Together We Make a Difference
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Through our interconnected network of sister companies, we
                            synergize our expertise, resources, and passion to create a
                            comprehensive healthcare ecosystem that delivers exceptional value
                            to patients, healthcare providers, and communities nationwide.
                        </p>
                    </div>
                </motion.div>

                {/* Newsletter Section */}
                <div className="max-w-4xl mx-auto mt-20 px-4">
                    <Newsletter />
                </div>
            </div>
        </>
    );
};

export default AboutPageClient;
