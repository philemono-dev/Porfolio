import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const AnimatedLogo = ({ size = 'md', className = '' }: AnimatedLogoProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl',
    xl: 'text-8xl'
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotate: -10,
      scale: 0.8
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        type: "spring" as const,
        damping: 12,
        stiffness: 200
      }
    }),
    hover: {
      y: -8,
      rotate: [0, -5, 5, 0],
      scale: 1.1,
      transition: {
        duration: 0.5,
        type: "spring" as const
      }
    }
  };

  const underlineVariants = {
    hidden: { 
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: 0.8,
        duration: 1.5,
        ease: "easeInOut" as const
      }
    }
  } as const;

  const sparkleVariants = {
    hidden: { 
      scale: 0,
      opacity: 0 
    },
    visible: (i: number) => ({
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      transition: {
        delay: 1.2 + i * 0.2,
        duration: 1.5,
        repeat: Infinity,
        repeatDelay: 3
      }
    })
  };

  const letters = ['P', 'h', 'i', 'l', 'e', 'm', 'o', 'n', 'o'];

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.div 
        className={`font-playful font-bold ${sizeClasses[size]} relative`}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <div className="flex items-center">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              whileHover="hover"
              className="inline-block cursor-pointer gradient-text"
              style={{
                filter: 'drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.1))'
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Hand-drawn underline */}
        <motion.svg
          className="absolute -bottom-2 left-0 w-full h-4"
          viewBox="0 0 200 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M10,15 Q50,10 100,12 T190,15"
            stroke="url(#gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            variants={underlineVariants}
            style={{
              filter: 'drop-shadow(1px 2px 3px rgba(0, 0, 0, 0.1))'
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#2dd4bf' }} />
              <stop offset="25%" style={{ stopColor: '#a855f7' }} />
              <stop offset="50%" style={{ stopColor: '#f59e0b' }} />
              <stop offset="75%" style={{ stopColor: '#ec5a5a' }} />
              <stop offset="100%" style={{ stopColor: '#2dd4bf' }} />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Floating sparkles */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={sparkleVariants}
            className="absolute w-2 h-2 bg-gradient-to-r from-mint-400 to-aqua-400 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${20 + Math.random() * 60}%`,
              filter: 'blur(0.5px)'
            }}
          />
        ))}
      </motion.div>

      {/* Floating dots around the logo */}
      <motion.div
        className="absolute -top-6 -right-6 w-3 h-3 bg-coral-400 rounded-full"
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.2, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 2
        }}
      />
      
      <motion.div
        className="absolute -bottom-4 -left-4 w-2 h-2 bg-lilac-400 rounded-full"
        animate={{
          y: [0, 8, 0],
          x: [0, 5, 0],
          scale: [1, 0.8, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: 2.5
        }}
      />
    </div>
  );
};
