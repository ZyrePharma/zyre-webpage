'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
    const animationVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <motion.nav
            initial="hidden"
            animate="visible"
            variants={animationVariants}
            transition={{ duration: 0.4 }}
            className={`mb-6 ${className}`}
            aria-label="Breadcrumb"
        >
            <ol className="flex items-center gap-2 text-sm flex-wrap">
                {items.map((item, index) => (
                    <React.Fragment key={index}>
                        <li>
                            {item.href ? (
                                <Link
                                    href={item.href}
                                    className="text-gray-500 hover:text-primary transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span className="text-primary font-medium">
                                    {item.label}
                                </span>
                            )}
                        </li>
                        {index < items.length - 1 && (
                            <li className="text-gray-400" aria-hidden="true">
                                /
                            </li>
                        )}
                    </React.Fragment>
                ))}
            </ol>
        </motion.nav>
    );
};

export default Breadcrumbs;
