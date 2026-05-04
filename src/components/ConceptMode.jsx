import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConceptSelector from './ConceptSelector';
import CodeViewer from './CodeViewer';
import { useTreeLayout } from '../hooks/useTreeLayout';
import { generateCurvePath } from '../utils/positioning';

/**
 * Main Concept Understanding Mode container.
 * Integrates concept selector, tree visualization, explanation, and code viewer.
 */
export default function ConceptMode({
  tree,
  treeVersion,
  conceptState,
}) {
  const {
    selectedConcept,
    selectedConceptId,
    conceptHighlights,
    explanationText,
    quizActive,
    quizFeedback,
    currentQuiz,
    autoDemoActive,
    concepts,
    selectConcept,
    selectNodeForConcept,
    handleQuizClick,
    nextConcept,
    prevConcept,
    startQuiz,
    nextQuiz,
    exitQuiz,
    toggleAutoDemo,
    getNodeTooltip,
  } = conceptState;

  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(600);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const { positions, edges } = useTreeLayout(tree, treeVersion, containerWidth, 420);

  // Auto-demo cycling
  useEffect(() => {
    if (!autoDemoActive) return;
    const interval = setInterval(() => {
      nextConcept();
    }, 5000);
    return () => clearInterval(interval);
  }, [autoDemoActive, nextConcept]);

  // Handle node click
  const handleNodeClick = (nodeId) => {
    if (quizActive) {
      handleQuizClick(nodeId);
    } else if (selectedConcept?.needsNodeSelection) {
      selectNodeForConcept(nodeId);
    }
  };

  // Handle node hover
  const handleNodeHover = (nodeId, event) => {
    if (nodeId) {
      const tooltip = getNodeTooltip(nodeId);
      setHoveredNode(tooltip);
      if (event) {
        const rect = containerRef.current?.getBoundingClientRect();
        setTooltipPos({
          x: event.clientX - (rect?.left || 0),
          y: event.clientY - (rect?.top || 0) - 50,
        });
      }
    } else {
      setHoveredNode(null);
    }
  };

  // Convert concept highlights to sets
  const highlightedNodesSet = new Set();
  const conceptHighlightStyles = {};
  if (conceptHighlights && conceptHighlights.size > 0) {
    conceptHighlights.forEach((data, nodeId) => {
      highlightedNodesSet.add(nodeId);
      conceptHighlightStyles[nodeId] = data.type;
    });
  }

  return (
    <section id="concept-mode" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 text-sm font-medium text-primary-700 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            Interactive Learning
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text-alt mb-3">
            Concept Understanding Mode
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Select a BST concept and see it come alive on your tree. Click nodes for deeper exploration.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* LEFT: Concept Selector */}
          <div className="lg:col-span-3">
            <div className="glass-card-strong h-auto lg:h-[600px] flex flex-col">
              <ConceptSelector
                concepts={concepts}
                selectedConceptId={selectedConceptId}
                onSelectConcept={selectConcept}
                onNextConcept={nextConcept}
                onPrevConcept={prevConcept}
                onStartQuiz={startQuiz}
                onToggleAutoDemo={toggleAutoDemo}
                autoDemoActive={autoDemoActive}
                quizActive={quizActive}
              />
            </div>
          </div>

          {/* CENTER: Tree Visualization */}
          <div className="lg:col-span-5" ref={containerRef}>
            <div className="glass-card relative h-[500px] lg:h-[600px] overflow-hidden">
              {/* Auto-demo badge */}
              <AnimatePresence>
                {autoDemoActive && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-3 left-3 z-10 px-3 py-1.5 rounded-full bg-green-500
                               text-white text-xs font-bold flex items-center gap-2 shadow-lg"
                  >
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Auto Demo
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quiz overlay */}
              <AnimatePresence>
                {quizActive && currentQuiz && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-3 left-3 right-3 z-10 p-3 rounded-xl
                               bg-gradient-to-r from-amber-50 to-orange-50
                               border border-amber-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-amber-800">
                        🧩 {currentQuiz.question}
                      </p>
                      <button
                        onClick={exitQuiz}
                        className="text-xs text-amber-500 hover:text-amber-700 font-medium"
                      >
                        Exit Quiz
                      </button>
                    </div>
                    <AnimatePresence>
                      {quizFeedback && (
                        <motion.p
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className={`text-sm font-medium mt-2 ${
                            quizFeedback.type === 'correct' || quizFeedback.type === 'complete'
                              ? 'text-green-600'
                              : 'text-red-500'
                          }`}
                        >
                          {quizFeedback.message}
                          {quizFeedback.type === 'complete' && (
                            <button
                              onClick={nextQuiz}
                              className="ml-3 px-3 py-1 bg-green-500 text-white rounded-lg text-xs font-bold"
                            >
                              Next Quiz →
                            </button>
                          )}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tree Canvas */}
              {tree.root ? (
                <ConceptTreeCanvas
                  tree={tree}
                  positions={positions}
                  edges={edges}
                  containerWidth={containerWidth}
                  treeVersion={treeVersion}
                  highlightedNodesSet={highlightedNodesSet}
                  conceptHighlightStyles={conceptHighlightStyles}
                  onNodeClick={handleNodeClick}
                  onNodeHover={handleNodeHover}
                  needsNodeSelection={selectedConcept?.needsNodeSelection || quizActive}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-400">
                    <span className="text-4xl block mb-3">🌱</span>
                    <p className="font-medium">Build a tree first</p>
                    <p className="text-sm mt-1">Use the Builder section above to create a BST</p>
                  </div>
                </div>
              )}

              {/* Node Tooltip */}
              <AnimatePresence>
                {hoveredNode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute pointer-events-none z-20 px-3 py-2 rounded-xl
                               bg-gray-800 text-white text-xs shadow-xl"
                    style={{
                      left: Math.min(tooltipPos.x, containerWidth - 150),
                      top: Math.max(tooltipPos.y, 10),
                    }}
                  >
                    <div className="font-bold text-sm">{hoveredNode.value}</div>
                    <div className="text-gray-300">{hoveredNode.role}</div>
                    {hoveredNode.hasLeft && (
                      <div className="text-blue-300">← Left: {hoveredNode.leftValue}</div>
                    )}
                    {hoveredNode.hasRight && (
                      <div className="text-pink-300">→ Right: {hoveredNode.rightValue}</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Explanation + Code */}
          <div className="lg:col-span-4 space-y-4">
            {/* Explanation Panel */}
            <AnimatePresence mode="wait">
              {(selectedConcept || quizActive) && (
                <motion.div
                  key={selectedConceptId || 'quiz'}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card-strong p-5"
                >
                  {selectedConcept && (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{selectedConcept.icon}</span>
                        <h3 className="font-bold text-gray-700 text-lg">{selectedConcept.label}</h3>
                      </div>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="text-gray-600 leading-relaxed text-sm"
                      >
                        {explanationText}
                      </motion.p>
                      {selectedConcept.needsNodeSelection && !conceptState.selectedNode && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-700 font-medium"
                        >
                          👆 Click on a node in the tree to explore this concept
                        </motion.div>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Empty state */}
            {!selectedConcept && !quizActive && (
              <div className="glass-card-strong p-6 text-center">
                <span className="text-3xl block mb-3">👈</span>
                <p className="text-gray-500 font-medium">Select a concept from the left</p>
                <p className="text-gray-400 text-sm mt-1">
                  Each concept will highlight relevant nodes and show an explanation
                </p>
              </div>
            )}

            {/* Code Viewer */}
            <AnimatePresence mode="wait">
              {selectedConcept && (
                <motion.div
                  key={selectedConceptId + '-code'}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <CodeViewer
                    codeSnippet={selectedConcept.codeSnippet}
                    highlightLines={selectedConcept.codeHighlightLines}
                    conceptLabel={selectedConcept.label}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Tree canvas with concept-mode highlighting and click/hover interactivity.
 * Uses the same Map-based positions as the main TreeCanvas.
 */
function ConceptTreeCanvas({
  tree,
  positions,
  edges,
  containerWidth,
  treeVersion,
  highlightedNodesSet,
  conceptHighlightStyles,
  onNodeClick,
  onNodeHover,
  needsNodeSelection,
}) {
  const nodeRadius = 28;

  // Convert positions Map to array for rendering
  const posArray = [];
  if (positions && positions.size > 0) {
    for (const [nodeId, pos] of positions) {
      posArray.push({ ...pos, nodeId });
    }
  }

  // Calculate viewBox from positions
  const allX = posArray.map((p) => p.x);
  const allY = posArray.map((p) => p.y);
  const viewBoxWidth = posArray.length > 0 ? Math.max(...allX) + 80 : 600;
  const viewBoxHeight = posArray.length > 0 ? Math.max(...allY) + 80 : 500;

  const getNodeStyle = (nodeId) => {
    const type = conceptHighlightStyles[nodeId];
    switch (type) {
      case 'concept-active':
      case 'concept-count':
        return { fill: 'url(#cActive)', stroke: '#8B5CF6', glow: true };
      case 'concept-root':
        return { fill: 'url(#cRoot)', stroke: '#F59E0B', glow: true };
      case 'concept-left':
        return { fill: 'url(#cLeft)', stroke: '#3B82F6', glow: true };
      case 'concept-right':
        return { fill: 'url(#cRight)', stroke: '#EC4899', glow: true };
      case 'concept-leaf':
        return { fill: 'url(#cLeaf)', stroke: '#10B981', glow: true };
      case 'concept-parent':
        return { fill: 'url(#cParent)', stroke: '#F59E0B', glow: true };
      case 'concept-path':
        return { fill: 'url(#cPath)', stroke: '#6366F1', glow: true };
      case 'concept-selectable':
        return { fill: 'url(#cDefault)', stroke: '#D1D5DB', glow: false };
      case 'concept-successor':
        return { fill: 'url(#cSuccessor)', stroke: '#EF4444', glow: true };
      case 'game-correct':
        return { fill: 'url(#cLeaf)', stroke: '#10B981', glow: true };
      case 'game-wrong':
        return { fill: '#FCA5A5', stroke: '#EF4444', glow: false };
      default:
        return { fill: 'url(#cDefault)', stroke: '#E5E7EB', glow: false };
    }
  };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${Math.max(viewBoxWidth, 400)} ${Math.max(viewBoxHeight, 400)}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="cActive" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </radialGradient>
        <radialGradient id="cRoot" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <radialGradient id="cLeft" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </radialGradient>
        <radialGradient id="cRight" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </radialGradient>
        <radialGradient id="cLeaf" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#10B981" />
        </radialGradient>
        <radialGradient id="cParent" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <radialGradient id="cPath" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#A5B4FC" />
          <stop offset="100%" stopColor="#6366F1" />
        </radialGradient>
        <radialGradient id="cSuccessor" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="100%" stopColor="#EF4444" />
        </radialGradient>
        <radialGradient id="cDefault" cx="30%" cy="30%">
          <stop offset="0%" stopColor="#F3F4F6" />
          <stop offset="100%" stopColor="#D1D5DB" />
        </radialGradient>
        <filter id="cGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Edges */}
      {edges.map((edge, i) => {
        const fromId = edge.from.id;
        const toId = edge.to.id;
        const bothHighlighted = highlightedNodesSet.has(fromId) && highlightedNodesSet.has(toId);
        const path = generateCurvePath(edge.from, edge.to);

        return (
          <path
            key={edge.id || i}
            d={path}
            fill="none"
            stroke={bothHighlighted ? '#8B5CF6' : '#E5E7EB'}
            strokeWidth={bothHighlighted ? 3 : 2}
            opacity={
              highlightedNodesSet.size === 0 || bothHighlighted ? 1 : 0.3
            }
            className="transition-all duration-500"
          />
        );
      })}

      {/* Nodes */}
      {posArray.map((pos) => {
        const isHighlighted = highlightedNodesSet.has(pos.nodeId);
        const style = getNodeStyle(pos.nodeId);
        const dimmed = highlightedNodesSet.size > 0 && !isHighlighted;

        return (
          <g
            key={pos.nodeId}
            className={`transition-all duration-500 ${needsNodeSelection ? 'cursor-pointer' : ''}`}
            onClick={() => onNodeClick(pos.nodeId)}
            onMouseEnter={(e) => onNodeHover(pos.nodeId, e.nativeEvent)}
            onMouseLeave={() => onNodeHover(null)}
            opacity={dimmed ? 0.25 : 1}
          >
            {/* Glow ring */}
            {style.glow && (
              <circle
                cx={pos.x}
                cy={pos.y}
                r={nodeRadius + 8}
                fill="none"
                stroke={style.stroke}
                strokeWidth={2}
                opacity={0.3}
                className="animate-pulse"
              />
            )}

            {/* Main circle */}
            <circle
              cx={pos.x}
              cy={pos.y}
              r={nodeRadius}
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth={isHighlighted ? 3 : 2}
              filter={style.glow ? 'url(#cGlow)' : undefined}
              className="transition-all duration-300"
            />

            {/* Value text */}
            <text
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={16}
              fontWeight="bold"
              fill={isHighlighted ? '#FFFFFF' : '#4B5563'}
              className="pointer-events-none select-none"
            >
              {pos.value}
            </text>

            {/* Count badge for tree-size */}
            {conceptHighlightStyles[pos.nodeId] === 'concept-count' && (
              <g>
                <circle cx={pos.x + nodeRadius - 4} cy={pos.y - nodeRadius + 4} r={10} fill="#8B5CF6" stroke="white" strokeWidth={2} />
                <text x={pos.x + nodeRadius - 4} y={pos.y - nodeRadius + 4} textAnchor="middle" dominantBaseline="central" fontSize={9} fontWeight="bold" fill="white" className="pointer-events-none">✓</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
