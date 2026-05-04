import React, { useMemo, useRef, useEffect, useState } from 'react';
import Node from './Node';
import Edge from './Edge';

/**
 * SVG canvas that renders the tree with nodes and edges.
 */
export default function TreeCanvas({
  tree,
  positions,
  edges,
  highlightedNodes,
  onNodeClick,
  treeVersion,
}) {
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 500 });

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Calculate viewBox from node positions
  const viewBox = useMemo(() => {
    if (positions.size === 0) return `0 0 ${containerSize.width} ${containerSize.height}`;
    const allPos = Array.from(positions.values());
    const padding = 60;
    const minX = Math.min(...allPos.map((p) => p.x)) - padding;
    const maxX = Math.max(...allPos.map((p) => p.x)) + padding;
    const minY = Math.min(...allPos.map((p) => p.y)) - padding;
    const maxY = Math.max(...allPos.map((p) => p.y)) + padding;
    return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
  }, [positions, containerSize]);

  // Create node elements
  const nodeElements = useMemo(() => {
    const elements = [];
    positions.forEach((pos, nodeId) => {
      const highlight = highlightedNodes?.get(nodeId);
      elements.push(
        <Node
          key={nodeId}
          id={nodeId}
          value={pos.value}
          x={pos.x}
          y={pos.y}
          highlight={highlight}
          onClick={onNodeClick}
          delay={pos.level * 0.1}
        />
      );
    });
    return elements;
  }, [positions, highlightedNodes, onNodeClick, treeVersion]);

  // Create edge elements
  const edgeElements = useMemo(() => {
    return edges.map((edge) => {
      // Check if either connected node is highlighted
      const fromHighlight = highlightedNodes?.get(edge.from.id);
      const highlight = fromHighlight?.type || null;

      return (
        <Edge
          key={edge.id}
          from={edge.from}
          to={edge.to}
          direction={edge.direction}
          highlight={highlight}
          delay={0.05}
        />
      );
    });
  }, [edges, highlightedNodes, treeVersion]);

  const isEmpty = positions.size === 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl overflow-hidden"
      style={{ minHeight: '400px', height: '500px' }}
    >
      {/* Depth level bands */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className="absolute w-full"
            style={{
              top: `${level * 20}%`,
              height: '20%',
              background:
                level % 2 === 0
                  ? 'rgba(139, 92, 246, 0.02)'
                  : 'rgba(236, 72, 153, 0.02)',
            }}
          />
        ))}
      </div>

      {isEmpty ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
          <svg
            className="w-24 h-24 mb-4 opacity-30"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="50" cy="25" r="12" />
            <line x1="44" y1="35" x2="30" y2="55" />
            <line x1="56" y1="35" x2="70" y2="55" />
            <circle cx="30" cy="65" r="10" />
            <circle cx="70" cy="65" r="10" />
          </svg>
          <p className="text-lg font-medium">Your tree will grow here</p>
          <p className="text-sm mt-1">Enter numbers above to plant your first nodes 🌱</p>
        </div>
      ) : (
        <svg
          width="100%"
          height="100%"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          className="relative z-10"
        >
          {/* Render edges first (behind nodes) */}
          <g className="edges">{edgeElements}</g>
          {/* Render nodes on top */}
          <g className="nodes">{nodeElements}</g>
        </svg>
      )}
    </div>
  );
}
