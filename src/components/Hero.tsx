import { motion } from 'framer-motion';
import { ArrowRight, Heart, Wind } from 'lucide-react';
import { AnimatedLogo } from './AnimatedLogo';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      }
    }
  } as const;

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200
      }
    }
  } as const;

  const buttonVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 8,
        stiffness: 300
      }
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        type: "spring" as const,
        damping: 10,
        stiffness: 400
      }
    },
    tap: {
      scale: 0.95
    }
  } as const;

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      rotate: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mint-50 via-white to-coral-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      
      <motion.div
        className="relative z-10 text-center max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Logo */}
        <motion.div variants={itemVariants} className="mb-8">
          <AnimatedLogo size="xl" />
        </motion.div>

        {/* Main tagline */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4">
            I build{' '}
            <span className="relative">
              <span className="gradient-text">products</span>
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                ✨
              </motion.div>
            </span>
            ,{' '}
            <span className="relative">
              <span className="gradient-text">stories</span>
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              >
                📖
              </motion.div>
            </span>
            <br />
            and a little bit of{' '}
            <span className="relative">
              <span className="gradient-text">magic</span>
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 2 }}
              >
                🪄
              </motion.div>
            </span>
          </h1>
        </motion.div>

        {/* Subtitle with fun elements */}
        <motion.div variants={itemVariants} className="mb-12">
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Product thinker, entrepreneur, and storyteller who loves turning wild ideas into reality.
            <br />
            Currently building the future while{' '}
            <span className="inline-flex items-center gap-1">
              kitesurfing
              <motion.div variants={floatingVariants} animate="float">
                <Wind className="w-5 h-5 text-aqua-500" />
              </motion.div>
            </span>
            {' '}in Dahab with my dogs{' '}
            <span className="inline-flex items-center gap-1">
              Bakiza & Zaghloul
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-5 h-5 text-coral-500 fill-current" />
              </motion.div>
            </span>
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="group relative px-8 py-4 bg-gradient-to-r from-mint-500 to-aqua-500 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-aqua-600 to-mint-600"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="group px-8 py-4 border-2 border-lilac-400 text-lilac-600 dark:text-lilac-400 rounded-full font-semibold text-lg hover:bg-lilac-50 dark:hover:bg-lilac-900/20 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              Read My Stories
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>
        </motion.div>

        {/* Floating elements around hero */}
        <motion.div
          className="absolute top-20 left-10 hidden lg:block"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-sunny-300 to-sunny-500 rounded-full opacity-60 blur-sm" />
        </motion.div>

        <motion.div
          className="absolute top-32 right-16 hidden lg:block"
          animate={{
            y: [0, 15, 0],
            x: [0, 10, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-coral-300 to-coral-500 rotate-45 opacity-50" />
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-20 hidden lg:block"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-lilac-300 to-lilac-500 rounded-full opacity-40" />
        </motion.div>

        
      </motion.div>
    </section>
  );
};
