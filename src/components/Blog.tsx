import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, PenTool, Coffee } from 'lucide-react';
import { BlogCard } from './BlogCard';
import type { BlogPost } from '../types';

export const Blog = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const blogPosts: BlogPost[] = [
    {
      id: "vision-over-code",
      title: "Why Vision Matters More Than Code",
      excerpt: "The best products aren't built by the best developers—they're built by teams who understand what they're really solving. Here's why product vision should drive every technical decision.",
      content: "Full blog post content here...",
      publishedAt: "2024-01-15",
      readTime: 8,
      tags: ["Product Strategy", "Vision", "Leadership", "Entrepreneurship"],
      featured: true
    },
    {
      id: "owls-journey",
      title: "How We Shaped Owls Into a Real Product",
      excerpt: "From wild idea to working product: the story of how we turned Owls from a concept into something users actually love. Lessons learned about user research, iteration, and staying focused.",
      content: "Full blog post content here...",
      publishedAt: "2024-01-08",
      readTime: 12,
      tags: ["Case Study", "Product Development", "User Research", "Startup"],
      featured: false
    },
    {
      id: "dogs-dahab-design",
      title: "Dogs, Dahab, and Design Thinking",
      excerpt: "What kitesurfing with my dogs in Egypt taught me about product design. Sometimes the best insights come from the most unexpected places.",
      content: "Full blog post content here...",
      publishedAt: "2024-01-01",
      readTime: 6,
      tags: ["Design Thinking", "Personal", "Inspiration", "Life"],
      featured: false
    },
    {
      id: "web3-ux-challenge",
      title: "The Web3 UX Challenge: Making Blockchain Human",
      excerpt: "Web3 has amazing potential, but terrible user experience. Here's how we're solving the usability crisis in blockchain products, one interface at a time.",
      content: "Full blog post content here...",
      publishedAt: "2023-12-20",
      readTime: 10,
      tags: ["Web3", "UX Design", "Blockchain", "User Experience"],
      featured: false
    },
    {
      id: "ai-storytelling",
      title: "AI and the Future of Storytelling",
      excerpt: "How artificial intelligence is changing the way we tell stories, create content, and connect with our audiences. The future is more creative than you think.",
      content: "Full blog post content here...",
      publishedAt: "2023-12-10",
      readTime: 7,
      tags: ["AI", "Storytelling", "Content", "Future Tech"],
      featured: false
    },
    {
      id: "product-market-fit",
      title: "Finding Product-Market Fit in a Noisy World",
      excerpt: "With thousands of products launching daily, how do you know if yours actually matters? Here's what I learned about cutting through the noise and building something people need.",
      content: "Full blog post content here...",
      publishedAt: "2023-12-01",
      readTime: 9,
      tags: ["Product-Market Fit", "Strategy", "Validation", "Growth"],
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  } as const;

  const headerVariants = {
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

  return (
    <section ref={ref} className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={headerVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Stories & Insights</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Where I share thoughts on product development, entrepreneurship, design thinking, 
              and the occasional adventure from Dahab.
            </p>

            {/* Writing philosophy */}
            <motion.div
              variants={headerVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto"
            >
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <PenTool className="w-5 h-5 text-mint-500" />
                <span className="text-sm">Real experiences</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <BookOpen className="w-5 h-5 text-aqua-500" />
                <span className="text-sm">Practical insights</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <Coffee className="w-5 h-5 text-coral-500" />
                <span className="text-sm">No fluff</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Featured post */}
          <motion.div variants={headerVariants} className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-coral-400 to-sunny-400 rounded-full"></span>
              Featured Story
            </h3>
            <div className="grid lg:grid-cols-1 gap-8">
              {blogPosts
                .filter(post => post.featured)
                .map((post, index) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    index={index}
                    featured={true}
                  />
                ))}
            </div>
          </motion.div>

          {/* Recent posts */}
          <motion.div variants={headerVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-mint-400 to-aqua-400 rounded-full"></span>
              Recent Posts
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts
                .filter(post => !post.featured)
                .map((post, index) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    index={index + 1} // +1 because featured post is index 0
                    featured={false}
                  />
                ))}
            </div>
          </motion.div>

          {/* Newsletter signup */}
          <motion.div
            variants={headerVariants}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-mint-50 via-aqua-50 to-lilac-50 dark:from-mint-900/20 dark:via-aqua-900/20 dark:to-lilac-900/20 rounded-2xl p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="mb-4"
              >
                📬
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Stay in the Loop
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Get notified when I publish new stories about product development, design thinking, 
                and entrepreneurship. No spam, just insights from the trenches.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-mint-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-mint-500 to-aqua-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Subscribe
                </motion.button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                Join 500+ product builders getting weekly insights
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
