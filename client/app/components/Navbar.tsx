'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Products', href: '/products' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Posts', href: '/posts' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const mouseTimeout = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleContactClick = () => {
    setIsOpen(false); // Close mobile menu if open
    router.push('/#contact');
  };

  // Handle scroll events
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
      // Scrolling down and not at the top
      setIsVisible(false);
    } else if (currentScrollY < lastScrollY.current) {
      // Scrolling up
      setIsVisible(true);
    }

    lastScrollY.current = currentScrollY;
  };

  // Handle mouse movement
  const handleMouseMove = () => {
    // Clear existing timeout
    if (mouseTimeout.current) {
      clearTimeout(mouseTimeout.current);
    }

    // Show navbar when mouse moves at the top of the page
    if (window.scrollY < 100) {
      setIsVisible(true);
    }

    // Set timeout to hide navbar after mouse stops moving
    mouseTimeout.current = setTimeout(() => {
      if (window.scrollY > 100) {
        setIsVisible(false);
      }
    }, 2000);
  };

  useEffect(() => {
    // Add scroll and mouse event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mouseTimeout.current) {
        clearTimeout(mouseTimeout.current);
      }
    };
  }, []);

  // Disable body scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);



  // Link animation variants for mobile menu
  const mobileLinkVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <>
      <motion.nav
        suppressHydrationWarning
        initial={{ y: -50, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: 'easeInOut',
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
        className="w-full shadow-md fixed top-0 left-0 transparent backdrop-blur z-50"
      >
        <div className="flex justify-between items-center h-[100px] sm:h-[110px] md:h-[120px] px-2 sm:px-4 md:px-6 lg:px-8 relative">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/">
              <Image
                src="/assets/zyre-logo.png"
                alt="zyre-logo"
                width={50}
                height={50}
                className="cursor-pointer w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[50px] md:h-[50px]"
              />
            </Link>
            <div className="flex flex-col justify-center">
              <span className="text-primary text-[10px] sm:text-xs md:text-sm font-bold leading-tight">
                ZYRE PHARMACEUTICALS CORPORATION
              </span>
              <span className="text-zyre-red text-[8px] sm:text-[10px] md:text-xs font-semibold leading-tight">
                Because Life Matters
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-5">
            <ul className="flex gap-4 xl:gap-5">
              {navLinks.map((link, index) => {
                const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                    className="relative"
                  >
                    <Link href={link.href} prefetch={true}>
                      <motion.div
                        className="relative px-6 py-2 cursor-pointer overflow-visible flex flex-col items-center"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                      >
                        <span
                          className="relative z-10 text-base xl:text-lg font-bold transition-colors duration-300 text-primary"
                        >
                          {link.label}
                        </span>

                        {/* Red underline for active link */}
                        <motion.div
                          className="h-0.5 bg-zyre-red rounded-full mt-1"
                          initial={false}
                          animate={{
                            width: isActive ? '100%' : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 30,
                            duration: 0.3,
                          }}
                        />
                      </motion.div>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            {/* Contact Us Button */}
            <motion.button
              onClick={handleContactClick}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(200, 16, 46, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="px-6 py-2.5 bg-zyre-red text-white font-bold text-base xl:text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Contact Us
            </motion.button>
          </div>



          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden ${isOpen ? 'fixed top-8 right-4 sm:right-6 md:right-8 z-[100]' : 'relative z-[80]'}`}
          >
            <motion.div
              key={isOpen ? 'close' : 'menu'}
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 180, opacity: 1 }}
              exit={{ rotate: -180, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {isOpen ? (
                <AiOutlineClose className="text-3xl text-primary" />
              ) : (
                <AiOutlineMenu className="text-3xl text-primary" />
              )}
            </motion.div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Sidebar Menu and Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop - Now outside navbar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] cursor-pointer lg:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="fixed top-0 right-0 w-[85%] sm:w-[70%] md:w-[60%] h-screen bg-white/95 backdrop-blur-md shadow-2xl flex flex-col items-center py-20 z-[70] border-l border-gray-200 lg:hidden"
            >
              <ul className="flex flex-col items-center space-y-8 w-full px-6">
                {navLinks.map((link, index) => {
                  const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                  return (
                    <motion.li
                      key={index}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={mobileLinkVariants}
                      onClick={() => setIsOpen(false)}
                      className="w-full max-w-xs"
                    >
                      <Link href={link.href} prefetch={true}>
                        <motion.div
                          className="relative py-3.5 cursor-pointer overflow-visible group flex items-center justify-center"
                          whileTap={{ scale: 0.96 }}
                          whileHover={{ scale: 1.02 }}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 17,
                          }}
                        >
                          <div className="inline-flex flex-col items-center">
                            <span
                              className="relative z-10 text-lg font-semibold text-center transition-colors duration-300 text-primary px-6"
                            >
                              {link.label}
                            </span>

                            {/* Red underline for active link */}
                            <motion.div
                              className="h-0.5 bg-zyre-red rounded-full mt-1.5 w-full"
                              initial={false}
                              animate={{
                                scaleX: isActive ? 1 : 0,
                                opacity: isActive ? 1 : 0,
                              }}
                              transition={{
                                type: 'spring',
                                stiffness: 400,
                                damping: 30,
                                duration: 0.3,
                              }}
                            />
                          </div>
                        </motion.div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Contact Us Button for Mobile */}
              <motion.button
                onClick={handleContactClick}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 w-full max-w-xs px-6 py-3.5 bg-zyre-red text-white font-bold text-lg rounded-full shadow-lg transition-all duration-300"
              >
                Contact Us
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
