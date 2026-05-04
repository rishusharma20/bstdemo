import React from 'react';
import { motion } from 'framer-motion';
import { generateCurvePath } from '../utils/positioning';

/**
 * Curved Bézier edge between two nodes.
 */
const Edge = React.memo(function Edge({ from, to, direction, highlight, delay = 0 }) {
  const path = generateCurvePath(from, to);

  const getStrokeColor = () => {
    if (!highlight) {
      return direction === 'left' ? '#93c5fd' : '#f9a8d4';
    }
    switch (highlight) {
      case 'comparing':
        return '#fbbf24';
      case 'visiting':
        return '#60a5fa';
      case 'found':
        return '#34d399';
      default:
        return direction === 'left' ? '#93c5fd' : '#f9a8d4';
    }
  };

  const strokeColor = getStrokeColor();
  const strokeWidth = highlight ? 3 : 2;
  const opacity = highlight ? 1 : 0.6;

  return (
    <motion.path
      d={path}
      fill="none"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: 1,
        opacity,
        stroke: strokeColor,
        strokeWidth,
      }}
      transition={{
        pathLength: { duration: 0.5, ease: 'easeInOut', delay },
        opacity: { duration: 0.3, delay },
        stroke: { duration: 0.3 },
      }}
    />
  );
});

export default Edge;
