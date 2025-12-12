'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToHash() {
    const pathname = usePathname();

    useEffect(() => {
        // Only run on home page
        if (pathname !== '/') return;

        // Check if there's a hash in the URL
        const hash = window.location.hash;
        if (!hash) return;

        // Small delay to ensure the page is fully rendered
        const timeoutId = setTimeout(() => {
            const elementId = hash.substring(1); // Remove the '#'
            const element = document.getElementById(elementId);

            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [pathname]);

    return null;
}
