import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ProjectCard } from './ProjectCard';
import type { Project } from '../types';

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects: Project[] = [
    {
      id: "beoble",
      title: "Beoble",
      description: "Next-generation communication platform bridging Web2 and Web3, focusing on seamless user experience and cross-chain messaging.",
      longDescription: "Beoble represents the future of digital communication, where blockchain technology meets intuitive user experience. I led the product strategy and design thinking process to create a platform that makes Web3 communication as simple as traditional messaging.",
      problem: "Existing Web3 communication tools were fragmented, complex, and intimidating for mainstream users.",
      solution: "Designed an intuitive, cross-chain messaging platform with familiar UX patterns and powerful Web3 capabilities.",
      impact: "Enabled thousands of users to communicate seamlessly across different blockchain networks.",
      technologies: ["React", "TypeScript", "Blockchain", "Web3", "Node.js", "GraphQL", "Solidity", "IPFS"],
      year: "2022-2023",
      status: "completed",
      color: "aqua",
      link: "https://beoble.com"
    },
    {
      id: "ryder",
      title: "Ryder",
      description: "Revolutionary mobility solution focused on sustainable transportation and user-centric design for urban environments.",
      longDescription: "Ryder tackled the complex challenges of urban mobility by creating an ecosystem that prioritizes sustainability, accessibility, and user experience. My role focused on product vision and strategic design decisions.",
      problem: "Urban transportation was inefficient, environmentally harmful, and lacked integrated solutions.",
      solution: "Built a comprehensive mobility platform with smart routing, sustainable options, and seamless user experience.",
      impact: "Reduced carbon footprint for users while improving transportation efficiency in target cities.",
      technologies: ["React Native", "Node.js", "MongoDB", "Redis", "Google Maps API", "Machine Learning", "IoT"],
      year: "2021-2022",
      status: "completed",
      color: "mint",
      link: "https://ryder.app"
    },
    {
      id: "owls",
      title: "Owls",
      description: "AI-powered platform that transforms how businesses understand and engage with their customers through intelligent insights.",
      longDescription: "Owls started as an ambitious vision to democratize business intelligence. I shaped it from concept to product, focusing on making complex data insights accessible to everyone, not just data scientists.",
      problem: "Small businesses lacked access to sophisticated analytics tools that could help them understand their customers.",
      solution: "Created an AI-powered platform that translates complex data into actionable business insights using natural language.",
      impact: "Empowered hundreds of businesses to make data-driven decisions without requiring technical expertise.",
      technologies: ["Python", "React", "TensorFlow", "PostgreSQL", "FastAPI", "Docker", "AWS", "NLP"],
      year: "2023-2024",
      status: "ongoing",
      color: "lilac",
      github: "https://github.com/philemon/owls"
    },
    {
      id: "wadi-degla",
      title: "Wadi Degla",
      description: "Digital transformation project for sports and community building, focusing on member engagement and facility management.",
      longDescription: "Working with Wadi Degla taught me the power of community-driven product development. I contributed to building digital solutions that strengthened community bonds and improved facility management.",
      problem: "Traditional sports clubs struggled with member engagement and efficient facility management in the digital age.",
      solution: "Developed integrated platform for member management, facility booking, and community engagement.",
      impact: "Increased member satisfaction and operational efficiency while fostering stronger community connections.",
      technologies: ["Vue.js", "Laravel", "MySQL", "Redis", "Payment APIs", "Mobile App"],
      year: "2020-2021",
      status: "completed",
      color: "sunny"
    },
    {
      id: "future-project",
      title: "Next Big Thing",
      description: "Currently in stealth mode - building something revolutionary that combines AI, storytelling, and human connection.",
      longDescription: "Sometimes the best products come from seeing patterns others miss. This upcoming project represents everything I've learned about product thinking, user experience, and the power of technology to bring people together.",
      problem: "People are more connected than ever, yet feel increasingly isolated in digital spaces.",
      solution: "Creating a new category of product that uses AI to facilitate meaningful human connections through shared stories.",
      impact: "Aiming to redefine how we think about digital relationships and community building.",
      technologies: ["AI/ML", "React", "Node.js", "WebRTC", "Blockchain", "AR/VR", "Voice Tech"],
      year: "2024",
      status: "concept",
      color: "coral"
    }
  ];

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
              <span className="gradient-text">Projects & Impact</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Each project tells a story of challenges overcome, solutions crafted, and value created. 
              Here's how I turn ideas into products that matter.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            variants={headerVariants}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-mint-50 to-aqua-50 dark:from-mint-900/20 dark:to-aqua-900/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Want to build something amazing together?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                I'm always excited to collaborate on projects that create real value and tell compelling stories.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-mint-500 to-aqua-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Let's Talk Ideas
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
