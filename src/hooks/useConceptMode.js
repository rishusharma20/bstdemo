import { useState, useCallback, useMemo } from 'react';
import { CONCEPTS, QUIZ_QUESTIONS } from '../utils/conceptDefinitions';

/**
 * State management hook for Concept Understanding Mode.
 */
export function useConceptMode(tree, treeVersion) {
  const [isConceptMode, setIsConceptMode] = useState(false);
  const [selectedConceptId, setSelectedConceptId] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizClicked, setQuizClicked] = useState(new Set());
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [autoDemoActive, setAutoDemoActive] = useState(false);
  const [autoDemoIndex, setAutoDemoIndex] = useState(0);

  const selectedConcept = useMemo(
    () => CONCEPTS.find((c) => c.id === selectedConceptId) || null,
    [selectedConceptId]
  );

  // Get highlighted nodes for current concept
  const conceptHighlights = useMemo(() => {
    if (!selectedConcept || !tree.root) return new Map();

    // Find the actual node object from the tree by matching stored selectedNode
    let actualSelectedNode = null;
    if (selectedNode && selectedConcept.needsNodeSelection) {
      const allNodes = tree.getAllNodes();
      actualSelectedNode = allNodes.find((n) => n.id === selectedNode.id) || null;
    }

    const highlights = selectedConcept.getHighlightNodes(tree, actualSelectedNode);
    const map = new Map();
    highlights.forEach((h) => {
      map.set(h.nodeId, { type: h.type });
    });
    return map;
  }, [selectedConcept, tree, selectedNode, treeVersion]);

  // Get explanation for current concept
  const explanationText = useMemo(() => {
    if (!selectedConcept) return '';
    let actualSelectedNode = null;
    if (selectedNode && selectedConcept.needsNodeSelection) {
      const allNodes = tree.getAllNodes();
      actualSelectedNode = allNodes.find((n) => n.id === selectedNode.id) || null;
    }
    return selectedConcept.getExplanation(tree, actualSelectedNode);
  }, [selectedConcept, tree, selectedNode, treeVersion]);

  const selectConcept = useCallback((conceptId) => {
    setSelectedConceptId(conceptId);
    setSelectedNode(null);
    setQuizActive(false);
    setQuizFeedback(null);
  }, []);

  const selectNodeForConcept = useCallback(
    (nodeId) => {
      if (!selectedConcept?.needsNodeSelection) return;
      const allNodes = tree.getAllNodes();
      const node = allNodes.find((n) => n.id === nodeId);
      if (node) setSelectedNode(node);
    },
    [selectedConcept, tree]
  );

  // Handle quiz node click
  const handleQuizClick = useCallback(
    (nodeId) => {
      if (!quizActive) return;
      const quiz = QUIZ_QUESTIONS[quizIndex];
      if (!quiz) return;

      const correctIds = quiz.getCorrectNodeIds(tree);
      const isCorrect = correctIds.includes(nodeId);

      setQuizClicked((prev) => {
        const next = new Set(prev);
        next.add(nodeId);
        // Check if all correct nodes are clicked
        const allFound = correctIds.every((id) => next.has(id));
        if (allFound) {
          setQuizFeedback({ type: 'complete', message: '🎉 Perfect! You found them all!' });
        }
        return next;
      });

      if (isCorrect) {
        setQuizFeedback({ type: 'correct', message: '✅ Correct!' });
      } else {
        setQuizFeedback({ type: 'wrong', message: '❌ That\'s not right. Try again!' });
        setTimeout(() => setQuizFeedback(null), 1500);
      }
    },
    [quizActive, quizIndex, tree]
  );

  // Quiz highlights
  const quizHighlights = useMemo(() => {
    if (!quizActive) return new Map();
    const map = new Map();
    quizClicked.forEach((nodeId) => {
      const quiz = QUIZ_QUESTIONS[quizIndex];
      if (!quiz) return;
      const correctIds = quiz.getCorrectNodeIds(tree);
      const isCorrect = correctIds.includes(nodeId);
      map.set(nodeId, { type: isCorrect ? 'game-correct' : 'game-wrong' });
    });
    return map;
  }, [quizActive, quizIndex, quizClicked, tree]);

  const startQuiz = useCallback((index = 0) => {
    setQuizActive(true);
    setQuizIndex(index);
    setQuizClicked(new Set());
    setQuizFeedback(null);
    setSelectedConceptId(null);
  }, []);

  const nextQuiz = useCallback(() => {
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      startQuiz(quizIndex + 1);
    } else {
      setQuizActive(false);
      setQuizFeedback({ type: 'complete', message: '🏆 All quizzes complete! Great job!' });
    }
  }, [quizIndex, startQuiz]);

  const exitQuiz = useCallback(() => {
    setQuizActive(false);
    setQuizClicked(new Set());
    setQuizFeedback(null);
  }, []);

  // Next concept (guided walkthrough)
  const nextConcept = useCallback(() => {
    const currentIdx = CONCEPTS.findIndex((c) => c.id === selectedConceptId);
    const nextIdx = (currentIdx + 1) % CONCEPTS.length;
    selectConcept(CONCEPTS[nextIdx].id);
  }, [selectedConceptId, selectConcept]);

  const prevConcept = useCallback(() => {
    const currentIdx = CONCEPTS.findIndex((c) => c.id === selectedConceptId);
    const prevIdx = currentIdx <= 0 ? CONCEPTS.length - 1 : currentIdx - 1;
    selectConcept(CONCEPTS[prevIdx].id);
  }, [selectedConceptId, selectConcept]);

  // Auto demo
  const toggleAutoDemo = useCallback(() => {
    setAutoDemoActive((prev) => !prev);
    if (!autoDemoActive) {
      setAutoDemoIndex(0);
      selectConcept(CONCEPTS[0].id);
    }
  }, [autoDemoActive, selectConcept]);

  // Get node tooltip info
  const getNodeTooltip = useCallback(
    (nodeId) => {
      const allNodes = tree.getAllNodes();
      const node = allNodes.find((n) => n.id === nodeId);
      if (!node) return null;

      const isRoot = tree.root?.id === nodeId;
      const isLeaf = !node.left && !node.right;
      let role = 'Internal Node';
      if (isRoot) role = 'Root';
      else if (isLeaf) role = 'Leaf';

      return {
        value: node.value,
        role,
        hasLeft: !!node.left,
        hasRight: !!node.right,
        leftValue: node.left?.value,
        rightValue: node.right?.value,
      };
    },
    [tree, treeVersion]
  );

  // Combined highlights (concept or quiz)
  const activeHighlights = quizActive ? quizHighlights : conceptHighlights;

  return {
    // State
    isConceptMode,
    selectedConceptId,
    selectedConcept,
    selectedNode,
    conceptHighlights: activeHighlights,
    explanationText,
    quizActive,
    quizIndex,
    quizFeedback,
    autoDemoActive,
    currentQuiz: quizActive ? QUIZ_QUESTIONS[quizIndex] : null,

    // Actions
    setIsConceptMode,
    selectConcept,
    selectNodeForConcept,
    handleQuizClick,
    startQuiz,
    nextQuiz,
    exitQuiz,
    nextConcept,
    prevConcept,
    toggleAutoDemo,
    getNodeTooltip,

    // Data
    concepts: CONCEPTS,
    quizQuestions: QUIZ_QUESTIONS,
  };
}
