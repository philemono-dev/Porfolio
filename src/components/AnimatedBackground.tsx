import { motion } from 'framer-motion';
import { useCursor } from '../hooks/useCursor';
import { useEffect, useState } from 'react';

export const AnimatedBackground = () => {
  const mousePosition = useCursor();
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateWindowSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    updateWindowSize();
    window.addEventListener('resize', updateWindowSize);

    return () => window.removeEventListener('resize', updateWindowSize);
  }, []);

  // Generate random floating shapes
  const floatingShapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    initialX: Math.random() * windowSize.width,
    initialY: Math.random() * windowSize.height,
    size: 20 + Math.random() * 40,
    color: ['mint', 'coral', 'aqua', 'lilac', 'sunny'][Math.floor(Math.random() * 5)],
    speed: 0.02 + Math.random() * 0.08,
  }));

  const getShapeComponent = (color: string, size: number) => {
    const colorClasses = {
      mint: 'bg-gradient-to-br from-mint-300 to-mint-500',
      coral: 'bg-gradient-to-br from-coral-300 to-coral-500',
      aqua: 'bg-gradient-to-br from-aqua-300 to-aqua-500',
      lilac: 'bg-gradient-to-br from-lilac-300 to-lilac-500',
      sunny: 'bg-gradient-to-br from-sunny-300 to-sunny-500',
    };

    const shapes = ['circle', 'triangle', 'square', 'diamond'];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];

    const baseClasses = `absolute opacity-20 dark:opacity-10 ${colorClasses[color as keyof typeof colorClasses]}`;

    switch (shape) {
      case 'circle':
        return (
          <div 
            className={`${baseClasses} rounded-full`}
            style={{ width: size, height: size }}
          />
        );
      case 'triangle':
        return (
          <div 
            className={`${baseClasses}`}
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size/2}px solid transparent`,
              borderRight: `${size/2}px solid transparent`,
              borderBottom: `${size}px solid currentColor`,
            }}
          />
        );
      case 'square':
        return (
          <div 
            className={`${baseClasses} rotate-45`}
            style={{ width: size, height: size }}
          />
        );
      case 'diamond':
        return (
          <div 
            className={`${baseClasses} rotate-45 rounded-lg`}
            style={{ width: size, height: size }}
          />
        );
      default:
        return (
          <div 
            className={`${baseClasses} rounded-full`}
            style={{ width: size, height: size }}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Cursor following sparkles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-2 h-2 bg-gradient-to-r from-mint-400 to-aqua-400 rounded-full"
          animate={{
            x: mousePosition.x - (i + 1) * 20,
            y: mousePosition.y - (i + 1) * 20,
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            x: { type: "spring", damping: 20, stiffness: 300, delay: i * 0.1 },
            y: { type: "spring", damping: 20, stiffness: 300, delay: i * 0.1 },
            scale: { duration: 2, repeat: Infinity, delay: i * 0.3 },
            opacity: { duration: 2, repeat: Infinity, delay: i * 0.3 },
          }}
        />
      ))}

      {/* Floating shapes */}
      {floatingShapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          initial={{
            x: shape.initialX,
            y: shape.initialY,
          }}
          animate={{
            x: shape.initialX + Math.sin(Date.now() * shape.speed) * 100,
            y: shape.initialY + Math.cos(Date.now() * shape.speed) * 50,
            rotate: [0, 360],
          }}
          transition={{
            x: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 25, repeat: Infinity, ease: "linear" },
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          }}
        >
          {getShapeComponent(shape.color, shape.size)}
        </motion.div>
      ))}

      {/* Gradient orbs that follow cursor with delay */}
      <motion.div
        className="absolute w-32 h-32 bg-gradient-to-r from-mint-200/30 to-aqua-200/30 rounded-full blur-xl"
        animate={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
        }}
      />

      <motion.div
        className="absolute w-24 h-24 bg-gradient-to-r from-lilac-200/20 to-coral-200/20 rounded-full blur-lg"
        animate={{
          x: mousePosition.x - 48,
          y: mousePosition.y - 48,
        }}
        transition={{
          type: "spring",
          damping: 50,
          stiffness: 150,
          delay: 0.1,
        }}
      />

      {/* Floating geometric patterns */}
      <div className="absolute top-20 left-20">
        <motion.svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          className="opacity-10 dark:opacity-5"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M30 5 L50 25 L30 45 L10 25 Z"
            fill="url(#gradient1)"
            stroke="currentColor"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="gradient1">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>

      <div className="absolute bottom-20 right-20">
        <motion.svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          className="opacity-10 dark:opacity-5"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="40"
            cy="40"
            r="30"
            fill="none"
            stroke="url(#gradient2)"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          <defs>
            <linearGradient id="gradient2">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ec5a5a" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>

      {/* Animated waves */}
      <div className="absolute bottom-0 left-0 right-0 opacity-5 dark:opacity-2">
        <svg
          className="w-full h-32"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,60 C300,10 400,110 600,60 C800,10 900,110 1200,60 L1200,120 L0,120 Z"
            fill="url(#waveGradient)"
            animate={{
              d: [
                "M0,60 C300,10 400,110 600,60 C800,10 900,110 1200,60 L1200,120 L0,120 Z",
                "M0,40 C300,90 400,30 600,80 C800,90 900,30 1200,40 L1200,120 L0,120 Z",
                "M0,60 C300,10 400,110 600,60 C800,10 900,110 1200,60 L1200,120 L0,120 Z",
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};
