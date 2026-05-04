import React from 'react';
import { motion } from 'framer-motion';

const NODE_SIZE = 60;

/**
 * Individual BST node with gradient fill and animation states.
 */
const Node = React.memo(function Node({ id, value, x, y, highlight, onClick, delay = 0 }) {
  // Determine glow/color state based on highlight
  const getNodeStyle = () => {
    if (!highlight) {
      return {
        background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
        boxShadow: '0 8px 25px rgba(139, 92, 246, 0.35)',
        border: '3px solid rgba(255,255,255,0.8)',
      };
    }

    switch (highlight.type) {
      case 'comparing':
        return {
          background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
          boxShadow: '0 0 30px rgba(234, 179, 8, 0.8)',
          border: '3px solid rgba(255,255,255,0.9)',
        };
      case 'visiting':
        return {
          background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
          boxShadow: '0 0 25px rgba(59, 130, 246, 0.7)',
          border: '3px solid rgba(255,255,255,0.9)',
        };
      case 'found':
      case 'created':
        return {
          background: 'linear-gradient(135deg, #34d399, #10b981)',
          boxShadow: '0 0 30px rgba(16, 185, 129, 0.7)',
          border: '3px solid rgba(255,255,255,0.9)',
        };
      case 'left-path':
        return {
          background: 'linear-gradient(135deg, #60a5fa, #818cf8)',
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)',
          border: '3px solid rgba(255,255,255,0.8)',
        };
      case 'right-path':
        return {
          background: 'linear-gradient(135deg, #f472b6, #ec4899)',
          boxShadow: '0 0 20px rgba(236, 72, 153, 0.6)',
          border: '3px solid rgba(255,255,255,0.8)',
        };
      case 'game-correct':
        return {
          background: 'linear-gradient(135deg, #34d399, #10b981)',
          boxShadow: '0 0 30px rgba(16, 185, 129, 0.8)',
          border: '3px solid #fff',
        };
      case 'game-wrong':
        return {
          background: 'linear-gradient(135deg, #f87171, #ef4444)',
          boxShadow: '0 0 30px rgba(239, 68, 68, 0.8)',
          border: '3px solid #fff',
        };
      case 'game-target':
        return {
          background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.4), inset 0 0 20px rgba(255,255,255,0.2)',
          border: '3px dashed rgba(255,255,255,0.9)',
        };
      default:
        return {
          background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
          boxShadow: '0 8px 25px rgba(139, 92, 246, 0.35)',
          border: '3px solid rgba(255,255,255,0.8)',
        };
    }
  };

  const style = getNodeStyle();

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: delay,
      }}
    >
      <foreignObject
        x={x - NODE_SIZE / 2}
        y={y - NODE_SIZE / 2}
        width={NODE_SIZE}
        height={NODE_SIZE}
        style={{ overflow: 'visible' }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full cursor-pointer select-none"
          style={{
            width: NODE_SIZE,
            height: NODE_SIZE,
            ...style,
            fontSize: value > 99 ? '14px' : '18px',
            fontWeight: 700,
            color: '#fff',
          }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          animate={
            highlight?.type === 'comparing'
              ? {
                  scale: [1, 1.1, 1],
                  transition: { duration: 0.5, repeat: Infinity, repeatType: 'reverse' },
                }
              : highlight?.type === 'visiting'
              ? {
                  scale: [1, 1.15, 1],
                  transition: { duration: 0.6 },
                }
              : {}
          }
          onClick={() => onClick?.(id, value)}
          role="button"
          aria-label={`Tree node with value ${value}`}
          tabIndex={0}
        >
          {value}
        </motion.div>
      </foreignObject>
    </motion.g>
  );
});

export default Node;
