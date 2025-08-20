import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Heart, Lightbulb, Rocket, Users, Trophy } from 'lucide-react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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

  const timelineEvents = [
    {
      year: "2024",
      title: "Building the Future",
      description: "Currently working on revolutionary products that blend AI, storytelling, and human connection.",
      icon: Rocket,
      color: "mint"
    },
    {
      year: "2023",
      title: "Owls - Product Vision",
      description: "Shaped Owls into a real product, focusing on user experience and product-market fit.",
      icon: Lightbulb,
      color: "lilac"
    },
    {
      year: "2022",
      title: "Beoble & Innovation",
      description: "Led product strategy and design thinking for next-generation communication platforms.",
      icon: Users,
      color: "aqua"
    },
    {
      year: "2021",
      title: "Ryder Adventures",
      description: "Built solutions for the mobility space, focusing on user-centric design and scalability.",
      icon: Trophy,
      color: "coral"
    },
    {
      year: "2020",
      title: "Wadi Degla Impact",
      description: "Contributed to sports and community building projects, understanding the power of storytelling.",
      icon: Heart,
      color: "sunny"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      mint: "bg-mint-500 text-white border-mint-300",
      lilac: "bg-lilac-500 text-white border-lilac-300",
      aqua: "bg-aqua-500 text-white border-aqua-300",
      coral: "bg-coral-500 text-white border-coral-300",
      sunny: "bg-sunny-500 text-white border-sunny-300"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.mint;
  };

  return (
    <section ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">My Story</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From entrepreneur to product thinker, here's how I learned that the best products 
              start with understanding people, not just code.
            </p>
          </motion.div>

          {/* Main Story Content */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Left Column - Story */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  The Product Thinker
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  I don't just build features—I craft experiences. My journey began with a simple 
                  realization: the best products solve real human problems, not technical challenges.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Whether it's understanding user pain points, designing intuitive interfaces, or 
                  building scalable systems, I approach every project with empathy, creativity, and 
                  a relentless focus on value creation.
                </p>
              </div>

              <div className="bg-gradient-to-br from-mint-50 to-aqua-50 dark:from-mint-900/20 dark:to-aqua-900/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  Beyond the Screen
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  When I'm not building products, you'll find me kitesurfing in the crystal-clear 
                  waters of Dahab, Egypt. There's something magical about harnessing the wind that 
                  translates perfectly to product development—reading the environment, adapting 
                  quickly, and finding flow.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Dahab, Egypt</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-coral-500 fill-current" />
                    <span>Bakiza & Zaghloul (my dogs)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Values & Philosophy */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                What Drives Me
              </h3>

              {[
                {
                  title: "Vision Over Features",
                  description: "I believe in building products that solve tomorrow's problems, not just today's.",
                  icon: "🎯"
                },
                {
                  title: "Stories Create Connection",
                  description: "Every product has a story. I help brands tell theirs in ways that resonate.",
                  icon: "📖"
                },
                {
                  title: "Design Thinking",
                  description: "Empathy-driven design that puts users at the center of every decision.",
                  icon: "💡"
                },
                {
                  title: "Entrepreneurial Spirit",
                  description: "Always thinking like an owner, not just a builder. What creates real value?",
                  icon: "🚀"
                },
                {
                  title: "Learning & Growth",
                  description: "Every project teaches something new. I'm constantly evolving my craft.",
                  icon: "🌱"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{value.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {value.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Timeline */}
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Journey Timeline
            </h3>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-mint-300 via-lilac-300 to-coral-300 opacity-30" />
              
              <div className="space-y-12">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Content */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-2xl font-bold text-gray-400">{event.year}</span>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {event.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300">
                          {event.description}
                        </p>
                      </motion.div>
                    </div>

                    {/* Icon */}
                    <div className="w-2/12 flex justify-center">
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${getColorClasses(event.color)}`}
                      >
                        <event.icon className="w-8 h-8" />
                      </motion.div>
                    </div>

                    {/* Spacer */}
                    <div className="w-5/12" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
