import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight, Lightbulb, Target, TrendingUp } from 'lucide-react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isExpanded, setIsExpanded] = useState(false);

  const getColorClasses = (color: string) => {
    const colorMap = {
      mint: {
        bg: "from-mint-400 to-mint-600",
        border: "border-mint-300",
        text: "text-mint-600",
        dot: "bg-mint-500"
      },
      coral: {
        bg: "from-coral-400 to-coral-600",
        border: "border-coral-300",
        text: "text-coral-600",
        dot: "bg-coral-500"
      },
      aqua: {
        bg: "from-aqua-400 to-aqua-600",
        border: "border-aqua-300",
        text: "text-aqua-600",
        dot: "bg-aqua-500"
      },
      lilac: {
        bg: "from-lilac-400 to-lilac-600",
        border: "border-lilac-300",
        text: "text-lilac-600",
        dot: "bg-lilac-500"
      },
      sunny: {
        bg: "from-sunny-400 to-sunny-600",
        border: "border-sunny-300",
        text: "text-sunny-600",
        dot: "bg-sunny-500"
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.mint;
  };

  const colors = getColorClasses(project.color);

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 300,
        delay: index * 0.1
      }
    }
  } as const;

  const expandVariants = {
    collapsed: { height: "auto" },
    expanded: { 
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeInOut" as const
      }
    }
  } as const;

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700">
        {/* Header with gradient */}
        <div className={`h-2 bg-gradient-to-r ${colors.bg}`} />
        
        {/* Main content */}
        <div className="p-8">
          {/* Project header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-3 h-3 rounded-full ${colors.dot}`} />
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {project.year} • {project.status}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            <motion.div
              className="ml-4 flex gap-2"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {project.link && (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </motion.a>
              )}
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </motion.a>
              )}
            </motion.div>
          </div>

          {/* Technology tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className={`px-3 py-1 text-xs font-medium rounded-full border ${colors.border} ${colors.text} bg-opacity-10`}
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-3 py-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>

          {/* Expand indicator */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              {isExpanded ? 'Click to collapse' : 'Click to learn more'}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </motion.div>
          </div>

          {/* Expanded content */}
          <motion.div
            variants={expandVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
            className="overflow-hidden"
          >
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-6 space-y-6 border-t border-gray-100 dark:border-gray-700 pt-6"
              >
                {/* Long description */}
                <div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {project.longDescription}
                  </p>
                </div>

                {/* Problem, Solution, Impact */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Problem
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {project.problem}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-blue-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Solution
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {project.solution}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        Impact
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {project.impact}
                    </p>
                  </div>
                </div>

                {/* All technologies */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 text-xs font-medium rounded-full border ${colors.border} ${colors.text} bg-opacity-10`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Hover effect overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${colors.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
        />
      </div>
    </motion.div>
  );
};
