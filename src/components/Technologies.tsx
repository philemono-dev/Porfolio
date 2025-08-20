import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Sparkles, Brain, Zap, Rocket } from 'lucide-react';
import type { TechCategory } from '../types';

export const Technologies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const techCategories: TechCategory[] = [
    {
      id: "frontend",
      name: "Frontend & Design",
      description: "Where pixels dance and interfaces come alive",
      caption: "Making the web beautiful, one component at a time",
      color: "mint",
      technologies: [
        { name: "React", level: "expert", years: 5, icon: "⚛️" },
        { name: "TypeScript", level: "expert", years: 4, icon: "🔷" },
        { name: "Next.js", level: "advanced", years: 3, icon: "▲" },
        { name: "Vue.js", level: "advanced", years: 3, icon: "💚" },
        { name: "TailwindCSS", level: "expert", years: 3, icon: "🎨" },
        { name: "Framer Motion", level: "advanced", years: 2, icon: "🌊" },
        { name: "Three.js", level: "intermediate", years: 2, icon: "🎮" },
        { name: "Figma", level: "advanced", years: 4, icon: "🎯" }
      ]
    },
    {
      id: "backend",
      name: "Backend & Infrastructure",
      description: "The engine room where magic happens behind the scenes",
      caption: "Building robust foundations that scale",
      color: "aqua",
      technologies: [
        { name: "Node.js", level: "expert", years: 5, icon: "🟢" },
        { name: "Python", level: "advanced", years: 4, icon: "🐍" },
        { name: "PostgreSQL", level: "advanced", years: 4, icon: "🐘" },
        { name: "MongoDB", level: "advanced", years: 3, icon: "🍃" },
        { name: "Redis", level: "intermediate", years: 2, icon: "📦" },
        { name: "GraphQL", level: "advanced", years: 3, icon: "🔗" },
        { name: "Docker", level: "intermediate", years: 3, icon: "🐳" },
        { name: "AWS", level: "intermediate", years: 3, icon: "☁️" }
      ]
    },
    {
      id: "emerging",
      name: "AI & Web3",
      description: "Exploring the frontiers of what's possible",
      caption: "Where imagination meets innovation",
      color: "lilac",
      technologies: [
        { name: "Machine Learning", level: "intermediate", years: 2, icon: "🤖" },
        { name: "TensorFlow", level: "intermediate", years: 2, icon: "🧠" },
        { name: "OpenAI APIs", level: "advanced", years: 1, icon: "💭" },
        { name: "Blockchain", level: "intermediate", years: 2, icon: "⛓️" },
        { name: "Solidity", level: "beginner", years: 1, icon: "💎" },
        { name: "Web3.js", level: "intermediate", years: 2, icon: "🌐" },
        { name: "IPFS", level: "beginner", years: 1, icon: "📡" },
        { name: "Smart Contracts", level: "beginner", years: 1, icon: "📝" }
      ]
    },
    {
      id: "product",
      name: "Product & Strategy",
      description: "The art of building things people actually want",
      caption: "Turning vision into value",
      color: "coral",
      technologies: [
        { name: "Product Strategy", level: "expert", years: 6, icon: "🎯" },
        { name: "User Research", level: "advanced", years: 5, icon: "🔍" },
        { name: "Design Thinking", level: "expert", years: 6, icon: "💡" },
        { name: "Analytics", level: "advanced", years: 4, icon: "📊" },
        { name: "A/B Testing", level: "advanced", years: 3, icon: "🧪" },
        { name: "Prototyping", level: "expert", years: 5, icon: "⚡" },
        { name: "Storytelling", level: "expert", years: 8, icon: "📖" },
        { name: "Leadership", level: "advanced", years: 4, icon: "👑" }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      mint: {
        bg: "from-mint-400 to-mint-600",
        border: "border-mint-300",
        text: "text-mint-600",
        light: "bg-mint-50 dark:bg-mint-900/20"
      },
      coral: {
        bg: "from-coral-400 to-coral-600",
        border: "border-coral-300",
        text: "text-coral-600",
        light: "bg-coral-50 dark:bg-coral-900/20"
      },
      aqua: {
        bg: "from-aqua-400 to-aqua-600",
        border: "border-aqua-300",
        text: "text-aqua-600",
        light: "bg-aqua-50 dark:bg-aqua-900/20"
      },
      lilac: {
        bg: "from-lilac-400 to-lilac-600",
        border: "border-lilac-300",
        text: "text-lilac-600",
        light: "bg-lilac-50 dark:bg-lilac-900/20"
      },
      sunny: {
        bg: "from-sunny-400 to-sunny-600",
        border: "border-sunny-300",
        text: "text-sunny-600",
        light: "bg-sunny-50 dark:bg-sunny-900/20"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.mint;
  };

  const getLevelColor = (level: string) => {
    const levelMap = {
      beginner: "bg-gray-200 text-gray-700",
      intermediate: "bg-blue-200 text-blue-700",
      advanced: "bg-green-200 text-green-700",
      expert: "bg-purple-200 text-purple-700"
    };
    return levelMap[level as keyof typeof levelMap] || levelMap.beginner;
  };

  const getIcon = (categoryId: string) => {
    const iconMap = {
      frontend: Code,
      backend: Zap,
      emerging: Brain,
      product: Rocket
    };
    return iconMap[categoryId as keyof typeof iconMap] || Code;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  } as const;

  const categoryVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 300
      }
    }
  } as const;

  const techVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 300,
        delay: i * 0.05
      }
    })
  } as const;

  return (
    <section ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={categoryVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Tech & Skills</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From crafting pixel-perfect interfaces to architecting scalable systems, 
              here's my toolkit for turning ideas into reality.
            </p>
          </motion.div>

          {/* Categories Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {techCategories.map((category) => {
              const colors = getColorClasses(category.color);
              const IconComponent = getIcon(category.id);
              
              return (
                <motion.div
                  key={category.id}
                  variants={categoryVariants}
                  className="group"
                >
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700">
                    {/* Header */}
                    <div className={`bg-gradient-to-r ${colors.bg} p-6 text-white`}>
                      <div className="flex items-center gap-3 mb-3">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          className="p-2 bg-white/20 rounded-lg"
                        >
                          <IconComponent className="w-6 h-6" />
                        </motion.div>
                        <h3 className="text-2xl font-bold">{category.name}</h3>
                      </div>
                      <p className="text-white/90 mb-2">{category.description}</p>
                      <p className="text-sm text-white/70 italic">{category.caption}</p>
                    </div>

                    {/* Technologies */}
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-3">
                        {category.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech.name}
                            custom={techIndex}
                            variants={techVariants}
                            whileHover={{ 
                              scale: 1.05, 
                              y: -2,
                              transition: { duration: 0.2 }
                            }}
                            className="group/tech p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 cursor-pointer"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-lg">{tech.icon}</span>
                              <span className="font-semibold text-gray-900 dark:text-white text-sm">
                                {tech.name}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(tech.level)}`}>
                                {tech.level}
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {tech.years}y
                              </span>
                            </div>
                            
                            {/* Hover effect */}
                            <motion.div
                              className={`absolute inset-0 bg-gradient-to-r ${colors.bg} opacity-0 group-hover/tech:opacity-10 rounded-lg transition-opacity duration-300`}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Footer stats */}
                    <div className={`${colors.light} px-6 py-4 border-t border-gray-100 dark:border-gray-700`}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-300">
                          {category.technologies.length} technologies
                        </span>
                        <span className={`font-semibold ${colors.text}`}>
                          {Math.max(...category.technologies.map(t => t.years))} years experience
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom section */}
          <motion.div
            variants={categoryVariants}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-mint-50 via-lilac-50 to-coral-50 dark:from-mint-900/20 dark:via-lilac-900/20 dark:to-coral-900/20 rounded-2xl p-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-sunny-500" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Always Learning
                </h3>
                <Sparkles className="w-6 h-6 text-sunny-500" />
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Technology evolves fast, and so do I. Every project is an opportunity to learn something new, 
                master a different tool, or discover a better way to solve problems.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["Currently exploring: GPT-4", "Learning: Rust", "Experimenting with: AR/VR"].map((item, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 + i * 0.2 }}
                    className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-md"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
