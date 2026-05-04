/**
 * Framer Motion animation presets for the Logic Garden.
 */

// Spring configs
export const springBounce = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
  mass: 1,
};

export const springGentle = {
  type: 'spring',
  stiffness: 200,
  damping: 25,
  mass: 0.8,
};

export const springSnappy = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
  mass: 0.5,
};

// Node animation variants
export const nodeVariants = {
  hidden: {
    scale: 0,
    opacity: 0,
    y: -50,
  },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: springBounce,
  },
  exit: {
    scale: 0,
    opacity: 0,
    transition: { duration: 0.3 },
  },
  hover: {
    scale: 1.1,
    transition: { duration: 0.2 },
  },
  comparing: {
    scale: 1.15,
    boxShadow: '0 0 30px rgba(234, 179, 8, 0.8)',
    transition: { duration: 0.3 },
  },
  found: {
    scale: 1.2,
    boxShadow: '0 0 30px rgba(16, 185, 129, 0.8)',
    transition: { duration: 0.3 },
  },
};

// Edge animation variants
export const edgeVariants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeInOut' },
  },
  highlighted: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

// Section animation variants (for scroll reveal)
export const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// Stagger container
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Stagger item
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// Card hover
export const cardHover = {
  rest: { scale: 1, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' },
  hover: {
    scale: 1.02,
    boxShadow: '0 20px 40px rgba(139, 92, 246, 0.15)',
    transition: { duration: 0.3 },
  },
};

// Pulse animation for traversal
export const pulseAnimation = {
  scale: [1, 1.15, 1],
  transition: { duration: 0.6, ease: 'easeInOut' },
};

// Slide-in from different directions
export const slideFromLeft = {
  hidden: { x: -60, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const slideFromRight = {
  hidden: { x: 60, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};
