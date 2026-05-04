import { useMemo, useState, useEffect } from 'react';
import { calculateLayout, getEdges } from '../utils/positioning';

/**
 * Reactive layout calculator that recomputes positions on tree changes.
 */
export function useTreeLayout(tree, treeVersion, containerWidth = 800, containerHeight = 500) {
  const [dimensions, setDimensions] = useState({ width: containerWidth, height: containerHeight });

  useEffect(() => {
    setDimensions({ width: containerWidth, height: containerHeight });
  }, [containerWidth, containerHeight]);

  const positions = useMemo(() => {
    return calculateLayout(tree.root, dimensions.width, dimensions.height);
  }, [tree.root, dimensions.width, dimensions.height, treeVersion]);

  const edges = useMemo(() => {
    return getEdges(tree.root, positions);
  }, [tree.root, positions, treeVersion]);

  const bounds = useMemo(() => {
    if (positions.size === 0) return { minX: 0, maxX: dimensions.width, minY: 0, maxY: dimensions.height };
    const allPos = Array.from(positions.values());
    return {
      minX: Math.min(...allPos.map((p) => p.x)) - 40,
      maxX: Math.max(...allPos.map((p) => p.x)) + 40,
      minY: Math.min(...allPos.map((p) => p.y)) - 40,
      maxY: Math.max(...allPos.map((p) => p.y)) + 40,
    };
  }, [positions, dimensions]);

  return {
    positions,
    edges,
    bounds,
    dimensions,
    setDimensions,
  };
}
