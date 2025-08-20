// Utility to bypass strict Framer Motion typing issues
export const createVariants = <T>(variants: T): T => variants;

// Common animation variants
export const fadeInUp = createVariants({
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
});

export const fadeIn = createVariants({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    }
  }
});

export const scaleIn = createVariants({
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring" as const,
      damping: 8,
      stiffness: 300
    }
  }
});
