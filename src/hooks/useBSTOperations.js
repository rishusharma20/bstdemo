import { useState, useCallback, useRef, useMemo } from 'react';
import { BST } from '../utils/BSTClass';

/**
 * Central BST state management hook.
 * Manages tree instance, animations, and statistics.
 */
export function useBSTOperations() {
  const [tree, setTree] = useState(new BST());
  const [nodes, setNodes] = useState([]);
  const [animationSteps, setAnimationSteps] = useState([]);
  const [comparisonCount, setComparisonCount] = useState(0);
  const [treeVersion, setTreeVersion] = useState(0);
  const treeRef = useRef(new BST());

  const refreshNodes = useCallback(() => {
    setNodes(treeRef.current.getAllNodes());
    setTreeVersion((v) => v + 1);
  }, []);

  const insertValue = useCallback(
    (value) => {
      const num = parseInt(value, 10);
      if (isNaN(num)) return [];

      const steps = treeRef.current.insert(num);
      setTree(treeRef.current);
      refreshNodes();

      const comparisons = steps.filter((s) => s.type === 'COMPARE').length;
      setComparisonCount((c) => c + comparisons);
      setAnimationSteps(steps);

      return steps;
    },
    [refreshNodes]
  );

  const buildTree = useCallback(
    (values) => {
      treeRef.current = new BST();
      setComparisonCount(0);

      const allSteps = [];
      const validValues = values
        .filter((v) => !isNaN(parseInt(v, 10)))
        .map((v) => parseInt(v, 10))
        .slice(0, 15);

      validValues.forEach((val) => {
        const steps = treeRef.current.insert(val);
        allSteps.push(...steps);
      });

      setTree(treeRef.current);
      refreshNodes();

      const comparisons = allSteps.filter((s) => s.type === 'COMPARE').length;
      setComparisonCount(comparisons);
      setAnimationSteps(allSteps);

      return allSteps;
    },
    [refreshNodes]
  );

  const clearTree = useCallback(() => {
    treeRef.current = new BST();
    setTree(new BST());
    setNodes([]);
    setAnimationSteps([]);
    setComparisonCount(0);
    setTreeVersion((v) => v + 1);
  }, []);

  const randomTree = useCallback(() => {
    const count = Math.floor(Math.random() * 6) + 5;
    const values = new Set();
    while (values.size < count) {
      values.add(Math.floor(Math.random() * 99) + 1);
    }
    return buildTree([...values]);
  }, [buildTree]);

  const searchValue = useCallback((value) => {
    const num = parseInt(value, 10);
    if (isNaN(num)) return { found: false, steps: [] };
    const result = treeRef.current.search(num);
    setAnimationSteps(result.steps);
    return result;
  }, []);

  const deleteValue = useCallback(
    (value) => {
      const num = parseInt(value, 10);
      if (isNaN(num)) return { deleted: false, steps: [] };
      const result = treeRef.current.delete(num);
      if (result.deleted) {
        setTree(treeRef.current);
        refreshNodes();
      }
      setAnimationSteps(result.steps);
      return result;
    },
    [refreshNodes]
  );

  const runTraversal = useCallback((type) => {
    let result;
    switch (type) {
      case 'inorder':
        result = treeRef.current.inorder();
        break;
      case 'preorder':
        result = treeRef.current.preorder();
        break;
      case 'postorder':
        result = treeRef.current.postorder();
        break;
      default:
        result = { result: [], steps: [] };
    }
    setAnimationSteps(result.steps);
    return result;
  }, []);

  // Reactive stats — recalculates whenever treeVersion or comparisonCount changes
  const stats = useMemo(() => ({
    height: treeRef.current.getHeight(),
    nodeCount: treeRef.current.size,
    balanceFactor: treeRef.current.getBalanceFactor(),
    isBalanced: treeRef.current.isBalanced(),
    comparisons: comparisonCount,
  }), [treeVersion, comparisonCount]);

  return {
    tree: treeRef.current,
    nodes,
    animationSteps,
    treeVersion,
    insertValue,
    buildTree,
    clearTree,
    randomTree,
    searchValue,
    deleteValue,
    runTraversal,
    stats,
    comparisonCount,
  };
}
