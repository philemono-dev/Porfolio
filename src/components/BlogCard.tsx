import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import type { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  index: number;
  featured?: boolean;
}

export const BlogCard = ({ post, index, featured = false }: BlogCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getRandomIllustration = () => {
    const illustrations = [
      "🎨", "🚀", "💡", "🌟", "⚡", "🎯", "🌈", "✨", "🎪", "🎭", "🎨", "🌊"
    ];
    return illustrations[index % illustrations.length];
  };

  return (
    <motion.article
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group cursor-pointer ${featured ? 'lg:col-span-2' : ''}`}
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700 h-full">
        {/* Image placeholder with illustration */}
        <div className={`relative bg-gradient-to-br from-mint-100 via-aqua-100 to-lilac-100 dark:from-mint-900/30 dark:via-aqua-900/30 dark:to-lilac-900/30 ${featured ? 'h-48' : 'h-32'} flex items-center justify-center overflow-hidden`}>
          <motion.div
            className="text-6xl filter drop-shadow-lg"
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              delay: index * 0.5
            }}
          >
            {getRandomIllustration()}
          </motion.div>
          
          {/* Floating elements */}
          <motion.div
            className="absolute top-4 right-4 w-4 h-4 bg-coral-400 rounded-full opacity-60"
            animate={{ 
              y: [0, -10, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              delay: index * 0.3
            }}
          />
          
          <motion.div
            className="absolute bottom-4 left-4 w-3 h-3 bg-sunny-400 rotate-45 opacity-40"
            animate={{ 
              rotate: [45, 135, 45],
              scale: [1, 0.8, 1]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              delay: index * 0.4
            }}
          />

          {/* Featured badge */}
          {post.featured && (
            <motion.div
              className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-coral-500 to-sunny-500 text-white text-xs font-bold rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              ⭐ Featured
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meta information */}
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min read</span>
            </div>
          </div>

          {/* Title */}
          <h3 className={`font-bold text-gray-900 dark:text-white mb-3 group-hover:text-mint-600 dark:group-hover:text-mint-400 transition-colors duration-300 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag, tagIndex) => (
              <motion.span
                key={tagIndex}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + tagIndex * 0.1 }}
                className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Read more */}
          <motion.div
            className="flex items-center gap-2 text-mint-600 dark:text-mint-400 font-semibold group-hover:gap-3 transition-all duration-300"
            whileHover={{ x: 5 }}
          >
            <span>Read full story</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.div>
        </div>

        {/* Hover effect overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-mint-500/0 to-aqua-500/0 group-hover:from-mint-500/5 group-hover:to-aqua-500/5 transition-all duration-300 pointer-events-none"
        />
      </div>
    </motion.article>
  );
};
