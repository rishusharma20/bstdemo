/**
 * Calculate node positions for tree layout rendering.
 * Uses recursive descent to assign (x, y) coordinates.
 */

export function calculateLayout(root, containerWidth = 800, containerHeight = 600) {
  if (!root) return new Map();

  const positions = new Map();
  const height = getTreeHeight(root);
  const verticalSpacing = Math.min(100, (containerHeight - 100) / Math.max(height, 1));
  const baseHorizontalSpace = containerWidth / 2;

  function traverse(node, x, y, level, horizontalSpace) {
    if (!node) return;

    positions.set(node.id, {
      x,
      y,
      level,
      value: node.value,
      hasLeft: !!node.left,
      hasRight: !!node.right,
      parentId: null,
    });

    const childSpace = horizontalSpace / 2;
    const nextY = y + verticalSpacing;

    if (node.left) {
      const leftX = x - childSpace;
      traverse(node.left, leftX, nextY, level + 1, childSpace);
      positions.get(node.left.id).parentId = node.id;
    }

    if (node.right) {
      const rightX = x + childSpace;
      traverse(node.right, rightX, nextY, level + 1, childSpace);
      positions.get(node.right.id).parentId = node.id;
    }
  }

  const startX = containerWidth / 2;
  const startY = 60;
  traverse(root, startX, startY, 0, baseHorizontalSpace);

  // Normalize positions to prevent overflow
  const allPositions = Array.from(positions.values());
  const minX = Math.min(...allPositions.map(p => p.x));
  const maxX = Math.max(...allPositions.map(p => p.x));
  const padding = 50;

  if (minX < padding || maxX > containerWidth - padding) {
    const currentRange = maxX - minX || 1;
    const targetRange = containerWidth - padding * 2;
    const scale = targetRange / currentRange;
    const offset = padding - minX * scale;

    for (const [id, pos] of positions) {
      positions.set(id, {
        ...pos,
        x: pos.x * scale + offset,
      });
    }
  }

  return positions;
}

export function getTreeHeight(node) {
  if (!node) return 0;
  return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
}

/**
 * Get edges from a tree for rendering.
 * Returns array of {from: {x, y, id}, to: {x, y, id}}
 */
export function getEdges(root, positions) {
  const edges = [];
  if (!root || positions.size === 0) return edges;

  function traverse(node) {
    if (!node) return;
    const parentPos = positions.get(node.id);
    if (!parentPos) return;

    if (node.left) {
      const childPos = positions.get(node.left.id);
      if (childPos) {
        edges.push({
          from: { x: parentPos.x, y: parentPos.y, id: node.id },
          to: { x: childPos.x, y: childPos.y, id: node.left.id },
          direction: 'left',
          id: `${node.id}-${node.left.id}`,
        });
      }
      traverse(node.left);
    }

    if (node.right) {
      const childPos = positions.get(node.right.id);
      if (childPos) {
        edges.push({
          from: { x: parentPos.x, y: parentPos.y, id: node.id },
          to: { x: childPos.x, y: childPos.y, id: node.right.id },
          direction: 'right',
          id: `${node.id}-${node.right.id}`,
        });
      }
      traverse(node.right);
    }
  }

  traverse(root);
  return edges;
}

/**
 * Generate a Bézier curve path between two points.
 */
export function generateCurvePath(from, to) {
  const midY = (from.y + to.y) / 2;
  const controlOffset = (to.y - from.y) * 0.4;
  return `M ${from.x} ${from.y + 30} C ${from.x} ${from.y + 30 + controlOffset}, ${to.x} ${to.y - controlOffset}, ${to.x} ${to.y - 30}`;
}
