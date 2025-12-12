'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface TimelineEvent {
  id: number;
  year: string;
  description: string;
  x: number;
  y: number;
  xMobile?: number;
  yMobile?: number;
  // Separate description positions (defaults to x/y if not provided)
  descX?: number;
  descY?: number;
  descXMobile?: number;
  descYMobile?: number;
}

interface CompanyTimelineProps {
  mission: string;
  vision: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    year: '2003',
    description: 'Started business as Zyre Pharmaceutical Supply with coverage of entire Region 5(Bicol) in the Philippines.',
    x: 7,
    y: 8,
    xMobile: 30,
    yMobile: 8,
    // Description positions (adjust these to move descriptions independently)
    descX: 10,
    descY: 8,
    descXMobile: 30,
    descYMobile: 8,
  },
  {
    id: 2,
    year: '2006',
    description: 'Collaboration with Panpharma-Meinz Pharmaceutical Corporation for exclusive product distribution in Region 5 (Bicol), Philippines.',
    x: 12,
    y: 25,
    xMobile: 30,
    yMobile: 22,
    descX: 10,
    descY: 25,
    descXMobile: 30,
    descYMobile: 22,
  },
  {
    id: 3,
    year: '2008',
    description: 'Collaboration with Clinbaxy Internation Inc. and Ambicaa International Corporation.',
    x: 40,
    y: 32,
    xMobile: 30,
    yMobile: 36,
    descX: 38,
    descY: 32,
    descXMobile: 30,
    descYMobile: 36,
  },
  {
    id: 4,
    year: '2009',
    description: 'Business collaboration with Korean Manufacturer Myungmoon Pharma Co. Ltd.',
    x: 60,
    y: 38,
    xMobile: 30,
    yMobile: 50,
    descX: 65,
    descY: 30,
    descXMobile: 30,
    descYMobile: 50,
  },
  {
    id: 5,
    year: '2013',
    description: 'Launched the Ziphanol in the Philippine market',
    x: 76,
    y: 55,
    xMobile: 30,
    yMobile: 64,
    descX: 78,
    descY: 45,
    descXMobile: 30,
    descYMobile: 64,
  },
  {
    id: 6,
    year: '2015',
    description: 'Relocated corporate office to a constructed four-story corporate edific named ZPC Buillding. Established Branch office at Makati City. Established Nationwide Marketing',
    x: 82,
    y: 70,
    xMobile: 30,
    yMobile: 78,
    descX: 82,
    descY: 60,
    descXMobile: 30,
    descYMobile: 78,
  },
  {
    id: 7,
    year: '2023',
    description: 'Launched ZICARD and ZEVAS.',
    x: 58,
    y: 80,
    xMobile: 30,
    yMobile: 92,
    descX: 55,
    descY: 68,
    descXMobile: 30,
    descYMobile: 92,
  },
];

const CompanyTimeline: React.FC<CompanyTimelineProps> = ({ mission, vision }) => {
  const [isHovered, setIsHovered] = useState<number | null>(null);

  // Create reference for the container
  const containerRef = useRef(null);

  useEffect(() => {
    const checkIfMobile = () => {
      // Mobile check logic removed since it's not used
    };
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const generatePathData = (mobile: boolean) => {
    const points = timelineEvents.map((event) => {
      const x = mobile ? event.xMobile || event.x : event.x;
      const y = mobile ? event.yMobile || event.y : event.y;
      return { x, y };
    });

    if (points.length === 0) return '';

    let pathData = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathData += ` L ${points[i].x} ${points[i].y}`;
    }

    return pathData;
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0 },
  };

  const pathVariants = {
    hidden: { pathLength: 0 },
    visible: { pathLength: 1 },
  };

  const circleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
  };

  const bounceVariants = {
    hidden: { y: 0 },
    visible: {
      y: ['0%', '-10%', '0%'],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: 'reverse' as const,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[120vh] md:min-h-[140vh] bg-white pt-2 md:pt-4 pb-6 md:pb-8 px-4 md:px-8 pb-32 md:pb-40"
      id="mission"
    >
      {/* Hand Image - Desktop Only */}
      <motion.div
        className="hidden md:block absolute top-[40px] md:top-[60px] left-0 w-[100px] md:w-[120px] z-10"
        variants={handVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <Image
          src="/assets/hand.png"
          alt="hand"
          width={120}
          height={120}
          className="object-contain w-full h-auto"
          sizes="120px"
        />
      </motion.div>


      {/* Mobile SVG */}
      <svg
        className="absolute top-[120px] left-0 w-full h-[calc(100%-160px)] min-h-[600px] z-0 block md:hidden"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d={generatePathData(true)}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="0.4"
          strokeDasharray="2,4"
          variants={pathVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.3 }}
        />
        {timelineEvents.map((event, i) => (
          <motion.circle
            key={`dot-mobile-${i}`}
            cx={event.xMobile || event.x}
            cy={event.yMobile || event.y}
            r="0.4"
            fill="var(--color-zyre-red)"
            variants={circleVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 2.5 + i * 0.1 }}
          />
        ))}
      </svg>

      {/* Desktop SVG */}
      <svg
        className="absolute top-[140px] md:top-[160px] left-0 w-full h-[calc(100%-180px)] min-h-[700px] z-0 hidden md:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d={generatePathData(false)}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="0.4"
          strokeDasharray="2,4"
          variants={pathVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.3 }}
        />
        {timelineEvents.map((event, i) => (
          <motion.circle
            key={`dot-desktop-${i}`}
            cx={event.x}
            cy={event.y}
            r="0.35"
            fill="var(--color-zyre-red)"
            variants={circleVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 2.5 + i * 0.1 }}
          />
        ))}
      </svg>

      {/* Mission */}
      <motion.div
        className="absolute top-[40px] md:top-[50px] left-4 right-4 md:left-auto md:right-8 lg:right-20 z-10 flex flex-col items-center md:items-end max-w-full md:max-w-xl lg:max-w-2xl"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {/* Pill Image - Desktop Only */}
        <motion.div
          variants={bounceVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="hidden lg:block"
        >
          <Image src="/assets/pill1.png" alt="pill1" width={160} height={160} />
        </motion.div>
        <div className="text-center md:text-right w-full px-2 md:px-0">
          <h4 className="text-xl sm:text-2xl md:text-3xl font-bold">
            <span className="text-primary">OUR </span>
            <span className="text-[var(--color-zyre-red)]">MISSION</span>
          </h4>
          <p className="text-gray-700 text-xs sm:text-sm md:text-base mt-3 md:mt-4 leading-relaxed">{mission}</p>
        </div>
      </motion.div>

      {/* History scroll target - positioned in the middle of the timeline */}
      <div
        id="history"
        className="absolute top-[40%] left-0 w-full h-20 pointer-events-none z-0"
      />

      {/* Desktop Events */}
      {timelineEvents.map((event, index) => (
        <motion.div
          key={event.id}
          className="absolute z-20 hidden md:block"
          style={{
            left: `clamp(5%, ${event.descX ?? event.x}%, 95%)`,
            top: `calc(140px + ${event.descY ?? event.y}% - 2%)`,
            transform: 'translate(-50%, -50%)',
          }}
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 * index }}
          onMouseEnter={() => setIsHovered(event.id)}
          onMouseLeave={() => setIsHovered(null)}
        >
          <motion.div
            className="rounded-lg p-3 max-w-[280px] transition-all duration-300"
            animate={isHovered === event.id ? { scale: 1.05 } : { scale: 1 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold text-white px-2.5 py-0.5 rounded-xl bg-primary">
                {event.year}
              </span>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed shadow-none">
              {event.description}
            </p>
          </motion.div>
        </motion.div>
      ))}

      {/* Mobile Events */}
      {timelineEvents.map((event, index) => (
        <motion.div
          key={`mobile-${event.id}`}
          className="absolute z-20 block md:hidden"
          style={{
            left: `clamp(5%, ${event.descXMobile ?? event.xMobile ?? event.x}%, 95%)`,
            top: `calc(120px + ${event.descYMobile ?? event.yMobile ?? event.y}% - 2%)`,
            transform: 'translate(-50%, -50%)',
          }}
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 * index }}
        >
          <motion.div
            className="rounded-lg p-2 max-w-[160px]"
            whileTap={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[10px] font-bold text-white px-2 py-0.5 rounded-xl bg-primary">
                {event.year}
              </span>
            </div>
            <p className="text-[10px] text-gray-700 leading-relaxed shadow-none">
              {event.description}
            </p>
          </motion.div>
        </motion.div>
      ))}

      {/* Vision scroll target - positioned at the bottom */}
      <div
        id="vision"
        className="absolute bottom-0 left-0 w-full h-32 pointer-events-none z-0"
      />

      {/* Vision Content */}
      <motion.div
        className="absolute bottom-8 md:bottom-12 left-4 right-4 md:left-8 lg:left-20 md:right-auto z-20 flex flex-col items-center md:items-start max-w-full md:max-w-xl lg:max-w-2xl"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {/* Pill Image - Desktop Only */}
        <motion.div
          variants={bounceVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="hidden lg:block"
        >
          <Image
            src="/assets/pill2.png"
            alt="pill2"
            width={160}
            height={160}
          />
        </motion.div>
        <div className="text-center md:text-left w-full px-2 md:px-0">
          <h4 className="text-xl sm:text-2xl md:text-3xl font-bold">
            <span className="text-primary">OUR </span>
            <span className="text-[var(--color-zyre-red)]">VISION</span>
          </h4>
          <p className="text-gray-700 text-xs sm:text-sm md:text-base mt-3 md:mt-4 leading-relaxed">{vision}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default CompanyTimeline;
