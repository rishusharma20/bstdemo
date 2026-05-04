import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Code viewer with line highlighting for concept mode.
 */
export default function CodeViewer({ codeSnippet, highlightLines = [], conceptLabel }) {
  if (!codeSnippet) return null;

  const lines = codeSnippet.split('\n');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
      className="glass-card-strong overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/20 bg-gray-800/5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <span className="w-3 h-3 rounded-full bg-green-400/70" />
          </div>
          <span className="text-xs font-mono text-gray-400 ml-2">
            {conceptLabel || 'code.js'}
          </span>
        </div>
        <span className="text-xs text-gray-400">⚙️ C++ / JavaScript</span>
      </div>

      {/* Code lines */}
      <div className="overflow-x-auto p-0">
        <pre className="text-sm font-mono leading-relaxed">
          {lines.map((line, index) => {
            const lineNum = index + 1;
            const isHighlighted = highlightLines.includes(lineNum);

            return (
              <motion.div
                key={index}
                initial={isHighlighted ? { backgroundColor: 'rgba(139, 92, 246, 0)' } : {}}
                animate={
                  isHighlighted
                    ? { backgroundColor: 'rgba(139, 92, 246, 0.12)' }
                    : { backgroundColor: 'rgba(0, 0, 0, 0)' }
                }
                transition={{ duration: 0.4, delay: isHighlighted ? index * 0.05 : 0 }}
                className={`flex items-start px-4 py-0.5 transition-colors duration-300
                  ${isHighlighted ? 'border-l-3 border-primary-500' : 'border-l-3 border-transparent'}`}
              >
                <span
                  className={`w-8 text-right mr-4 flex-shrink-0 select-none text-xs leading-relaxed
                    ${isHighlighted ? 'text-primary-500 font-bold' : 'text-gray-300'}`}
                >
                  {lineNum}
                </span>
                <code
                  className={`flex-1 whitespace-pre ${isHighlighted ? 'text-gray-800 font-medium' : 'text-gray-500'}`}
                >
                  {colorizeCode(line)}
                </code>
              </motion.div>
            );
          })}
        </pre>
      </div>
    </motion.div>
  );
}

/**
 * Simple syntax colorizer for code display.
 */
function colorizeCode(line) {
  // Simple token-based colorization
  const tokens = [];
  let remaining = line;
  let key = 0;

  const patterns = [
    { regex: /(\/\/.*)$/, className: 'text-green-600 italic' },
    { regex: /\b(function|return|const|let|var|if|else|while|class|new|this|null|switch|case|break|default)\b/, className: 'text-purple-600 font-semibold' },
    { regex: /\b(true|false)\b/, className: 'text-amber-600' },
    { regex: /('[^']*'|"[^"]*")/, className: 'text-green-700' },
    { regex: /\b(\d+)\b/, className: 'text-blue-600' },
    { regex: /\b(console)\b/, className: 'text-cyan-600' },
  ];

  function processSegment(text) {
    if (!text) return null;

    for (const pattern of patterns) {
      const match = text.match(pattern.regex);
      if (match && match.index !== undefined) {
        const before = text.slice(0, match.index);
        const matched = match[0];
        const after = text.slice(match.index + matched.length);

        return (
          <>
            {before && <span key={key++}>{before}</span>}
            <span key={key++} className={pattern.className}>
              {matched}
            </span>
            {processSegment(after)}
          </>
        );
      }
    }

    return <span key={key++}>{text}</span>;
  }

  return processSegment(remaining) || '';
}
