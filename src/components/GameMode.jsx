import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BST } from '../utils/BSTClass';
import { calculateLayout, getEdges, generateCurvePath } from '../utils/positioning';

const CHALLENGES = [
  {
    level: 1,
    instruction: 'Insert 45 into the tree at the correct position',
    initialValues: [50, 30, 70, 20, 40],
    targetValue: 45,
    expectedParent: 40,
    expectedPosition: 'right',
    hint: '45 is less than 50, greater than 30, greater than 40...',
  },
  {
    level: 2,
    instruction: 'Insert 65 into the tree at the correct position',
    initialValues: [50, 30, 70, 20, 40, 60, 80],
    targetValue: 65,
    expectedParent: 60,
    expectedPosition: 'right',
    hint: '65 > 50 (go right), 65 < 70 (go left), 65 > 60...',
  },
  {
    level: 3,
    instruction: 'Insert 15 into the tree at the correct position',
    initialValues: [50, 25, 75, 10, 35, 60, 90],
    targetValue: 15,
    expectedParent: 10,
    expectedPosition: 'right',
    hint: '15 < 50, 15 < 25, 15 > 10...',
  },
  {
    level: 4,
    instruction: 'Insert 55 into the tree at the correct position',
    initialValues: [40, 20, 60, 10, 30, 50, 70],
    targetValue: 55,
    expectedParent: 50,
    expectedPosition: 'right',
    hint: '55 > 40, 55 < 60, 55 > 50...',
  },
  {
    level: 5,
    instruction: 'Insert 33 into the tree at the correct position',
    initialValues: [50, 25, 75, 12, 37, 62, 87, 30, 43],
    targetValue: 33,
    expectedParent: 30,
    expectedPosition: 'right',
    hint: '33 < 50, 33 > 25, 33 < 37, 33 > 30...',
  },
];

function MiniTree({ tree, positions, edges, highlightNodeId, targetNodes }) {
  if (!tree.root || positions.size === 0) return null;
  const allPos = Array.from(positions.values());
  const pad = 50;
  const minX = Math.min(...allPos.map(p => p.x)) - pad;
  const maxX = Math.max(...allPos.map(p => p.x)) + pad;
  const minY = Math.min(...allPos.map(p => p.y)) - pad;
  const maxY = Math.max(...allPos.map(p => p.y)) + pad;

  return (
    <svg width="100%" height="300" viewBox={`${minX} ${minY} ${maxX-minX} ${maxY-minY}`} preserveAspectRatio="xMidYMid meet">
      {edges.map(e => (
        <path key={e.id} d={generateCurvePath(e.from, e.to)} fill="none" stroke={e.direction==='left'?'#93c5fd':'#f9a8d4'} strokeWidth="2" opacity="0.6" />
      ))}
      {Array.from(positions.entries()).map(([id, pos]) => {
        const isTarget = targetNodes?.includes(id);
        const isHighlight = id === highlightNodeId;
        let bg = 'url(#nodeGrad)';
        if (isHighlight) bg = 'url(#greenGrad)';
        if (isTarget) bg = 'url(#targetGrad)';
        return (
          <g key={id}>
            <circle cx={pos.x} cy={pos.y} r="25" fill={isHighlight ? '#34d399' : isTarget ? '#fbbf24' : '#a78bfa'} stroke="white" strokeWidth="3" />
            <text x={pos.x} y={pos.y+5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="14">{pos.value}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function GameMode() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(() => parseInt(localStorage.getItem('bst-score') || '0'));
  const [streak, setStreak] = useState(0);
  const [unlockedLevel, setUnlockedLevel] = useState(() => parseInt(localStorage.getItem('bst-unlocked') || '0'));
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [gameTree, setGameTree] = useState(null);
  const [clickableNodes, setClickableNodes] = useState([]);
  const [gamePositions, setGamePositions] = useState(new Map());
  const [gameEdges, setGameEdges] = useState([]);
  const [highlightNode, setHighlightNode] = useState(null);

  const challenge = CHALLENGES[currentLevel];

  const initChallenge = useCallback((levelIdx) => {
    const ch = CHALLENGES[levelIdx];
    const t = new BST();
    ch.initialValues.forEach(v => t.insert(v));
    setGameTree(t);
    const pos = calculateLayout(t.root, 600, 400);
    setGamePositions(pos);
    setGameEdges(getEdges(t.root, pos));
    // Find nodes with available child slots
    const nodes = t.getAllNodes();
    const clickable = [];
    nodes.forEach(n => {
      const p = pos.get(n.id);
      if (p) {
        if (!n.left) clickable.push({ nodeId: n.id, value: n.value, position: 'left' });
        if (!n.right) clickable.push({ nodeId: n.id, value: n.value, position: 'right' });
      }
    });
    setClickableNodes(clickable);
    setFeedback(null);
    setShowHint(false);
    setHighlightNode(null);
  }, []);

  useEffect(() => { initChallenge(currentLevel); }, [currentLevel, initChallenge]);

  const handleNodeClick = useCallback((nodeId) => {
    if (feedback) return;
    const node = gameTree.getAllNodes().find(n => n.id === nodeId);
    if (!node) return;

    const tv = challenge.targetValue;
    // Determine if this node is the expected parent
    const isCorrectParent = node.value === challenge.expectedParent;
    // Check position validity
    let correctPosition = false;
    if (isCorrectParent) {
      if (challenge.expectedPosition === 'left' && !node.left) correctPosition = true;
      if (challenge.expectedPosition === 'right' && !node.right) correctPosition = true;
    }

    if (isCorrectParent && correctPosition) {
      setHighlightNode(nodeId);
      const newScore = score + 10;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      localStorage.setItem('bst-score', String(newScore));
      setFeedback({ type: 'correct', message: `🎉 Correct! ${tv} goes as the ${challenge.expectedPosition} child of ${challenge.expectedParent}!` });

      if (newStreak >= 5 && newStreak % 5 === 0) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }

      if (currentLevel >= unlockedLevel) {
        const next = Math.min(currentLevel + 1, CHALLENGES.length - 1);
        setUnlockedLevel(next);
        localStorage.setItem('bst-unlocked', String(next));
      }
    } else {
      const newScore = Math.max(score - 5, 0);
      setScore(newScore);
      setStreak(0);
      localStorage.setItem('bst-score', String(newScore));
      setFeedback({ type: 'wrong', message: `❌ Not quite! ${tv} doesn't belong with ${node.value}. Try again!` });
      setTimeout(() => setFeedback(null), 2000);
    }
  }, [gameTree, challenge, score, streak, currentLevel, unlockedLevel, feedback]);

  const nextLevel = () => {
    if (currentLevel < CHALLENGES.length - 1) {
      setCurrentLevel(c => c + 1);
    }
  };

  return (
    <section id="game" className="section-container">
      <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-100px' }} transition={{ duration:0.6 }}>
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text-alt mb-3">🎮 Challenge Mode</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Test your BST knowledge! Click on the correct node where the value should be inserted.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Score bar */}
          <div className="flex items-center justify-between mb-6 glass-card-strong p-4">
            <div className="flex items-center gap-6">
              <div><span className="stat-label">Score</span><div className="stat-value">{score}</div></div>
              <div><span className="stat-label">Streak</span><div className="stat-value">{streak}🔥</div></div>
            </div>
            <div className="flex gap-2">
              {CHALLENGES.map((_, i) => (
                <button key={i} onClick={() => i <= unlockedLevel && setCurrentLevel(i)}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-all
                    ${i === currentLevel ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow-purple'
                      : i <= unlockedLevel ? 'bg-white/60 text-gray-600 hover:bg-white/80 border border-white/30'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                  disabled={i > unlockedLevel}>
                  {i+1}
                </button>
              ))}
            </div>
          </div>

          {/* Challenge card */}
          <div className="glass-card-strong p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700 text-lg">Level {challenge.level}</h3>
              <button onClick={() => setShowHint(!showHint)} className="text-sm text-primary-500 hover:text-primary-700 font-medium">
                {showHint ? 'Hide Hint' : '💡 Show Hint'}
              </button>
            </div>
            <p className="text-gray-600 mb-2">{challenge.instruction}</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold text-lg mb-4">
              {challenge.targetValue}
            </div>

            <AnimatePresence>
              {showHint && (
                <motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}} className="text-sm text-amber-600 bg-amber-50 p-3 rounded-xl mb-4">
                  💡 {challenge.hint}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Mini tree */}
            <div className="bg-white/20 rounded-xl p-4 mb-4 cursor-pointer" onClick={(e) => {
              // Determine which node was clicked based on position
              // For simplicity, render clickable overlays
            }}>
              {gameTree && (
                <svg width="100%" height="300" viewBox={(() => {
                  if (gamePositions.size === 0) return '0 0 600 400';
                  const allPos = Array.from(gamePositions.values());
                  const p = 50;
                  const mnX = Math.min(...allPos.map(pp => pp.x)) - p;
                  const mxX = Math.max(...allPos.map(pp => pp.x)) + p;
                  const mnY = Math.min(...allPos.map(pp => pp.y)) - p;
                  const mxY = Math.max(...allPos.map(pp => pp.y)) + p;
                  return `${mnX} ${mnY} ${mxX-mnX} ${mxY-mnY}`;
                })()} preserveAspectRatio="xMidYMid meet">
                  {gameEdges.map(e => (
                    <path key={e.id} d={generateCurvePath(e.from, e.to)} fill="none" stroke={e.direction==='left'?'#93c5fd':'#f9a8d4'} strokeWidth="2" opacity="0.6"/>
                  ))}
                  {Array.from(gamePositions.entries()).map(([id, pos]) => {
                    const isHighlit = id === highlightNode;
                    return (
                      <g key={id} onClick={(ev) => { ev.stopPropagation(); handleNodeClick(id); }} style={{cursor:'pointer'}}>
                        <circle cx={pos.x} cy={pos.y} r="25" fill={isHighlit ? '#34d399' : '#a78bfa'} stroke="white" strokeWidth="3" />
                        <circle cx={pos.x} cy={pos.y} r="25" fill="transparent" stroke="transparent" strokeWidth="10" />
                        <text x={pos.x} y={pos.y+5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="14" style={{pointerEvents:'none'}}>{pos.value}</text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                  className={`p-4 rounded-xl text-center font-medium ${feedback.type==='correct' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                  {feedback.message}
                  {feedback.type === 'correct' && currentLevel < CHALLENGES.length - 1 && (
                    <button onClick={nextLevel} className="btn-primary mt-3 text-sm">Next Level →</button>
                  )}
                  {feedback.type === 'correct' && currentLevel === CHALLENGES.length - 1 && (
                    <p className="mt-2 text-sm">🏆 You've completed all challenges! Amazing work!</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
