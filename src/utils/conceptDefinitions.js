/**
 * Concept definitions for the Concept Understanding Mode.
 * Each concept has metadata, highlight logic, explanation templates, and linked code.
 */

export const CONCEPTS = [
  {
    id: 'bst',
    label: 'Binary Search Tree',
    icon: '🌳',
    shortDesc: 'The fundamental structure',
    getHighlightNodes: (tree) => {
      return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-active' }));
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first to explore this concept!';
      const sorted = tree.inorder().result;
      return `A Binary Search Tree (BST) is a tree where every node's left children are smaller and right children are larger. Your tree has ${tree.size} nodes. In-order traversal gives the sorted sequence: [${sorted.join(', ')}].`;
    },
    codeSnippet: `class BST {
  constructor() {
    this.root = null;
  }

  // BST Property: Left < Parent < Right
  insert(value) {
    this.root = this._insertNode(this.root, value);
  }

  _insertNode(node, value) {
    if (!node) return new TreeNode(value);
    if (value < node.value)      // Go LEFT
      node.left = this._insertNode(node.left, value);
    else                         // Go RIGHT
      node.right = this._insertNode(node.right, value);
    return node;
  }
}`,
    codeHighlightLines: [6, 7, 12, 14],
  },
  {
    id: 'tree-size',
    label: 'Tree Size (n)',
    icon: '📏',
    shortDesc: 'Total number of nodes',
    getHighlightNodes: (tree) => {
      return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-count' }));
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first to see its size!';
      return `The size of a tree is the total number of nodes it contains. Your tree has n = ${tree.size} nodes. Tree size affects performance — operations take O(log n) in a balanced BST, but O(n) in the worst case.`;
    },
    codeSnippet: `// Counting all nodes in the tree
function getSize(node) {
  if (node === null) return 0;     // Base case
  return 1                         // Count this node
    + getSize(node.left)           // + left subtree
    + getSize(node.right);         // + right subtree
}

// Usage: getSize(root) → total nodes`,
    codeHighlightLines: [2, 3, 4, 5, 6],
  },
  {
    id: 'root-node',
    label: 'Root Node',
    icon: '👑',
    shortDesc: 'The topmost node',
    getHighlightNodes: (tree) => {
      if (!tree.root) return [];
      return [{ nodeId: tree.root.id, type: 'concept-root' }];
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first to see the root!';
      return `The root is the topmost node — the starting point of the tree. In your tree, the root is ${tree.root.value}. Every search, insertion, or traversal begins here. The root has no parent.`;
    },
    codeSnippet: `class BST {
  constructor() {
    this.root = null;  // ← The root reference
  }

  insert(value) {
    // Always start from the root
    this.root = this._insertNode(this.root, value);
  }

  search(value) {
    return this._search(this.root, value); // Start here
  }
}`,
    codeHighlightLines: [3, 8, 12],
  },
  {
    id: 'left-child',
    label: 'Left Child',
    icon: '⬅️',
    shortDesc: 'Smaller value goes left',
    getHighlightNodes: (tree) => {
      if (!tree.root) return [];
      const highlights = [{ nodeId: tree.root.id, type: 'concept-parent' }];
      if (tree.root.left) {
        highlights.push({ nodeId: tree.root.left.id, type: 'concept-left' });
      }
      return highlights;
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first!';
      if (!tree.root.left) return `The root (${tree.root.value}) has no left child. Insert a value smaller than ${tree.root.value} to create one!`;
      return `The left child of the root (${tree.root.value}) is ${tree.root.left.value}. In a BST, the left child is ALWAYS smaller than its parent: ${tree.root.left.value} < ${tree.root.value}. The entire left subtree contains only values less than ${tree.root.value}.`;
    },
    codeSnippet: `_insertNode(node, value) {
  if (value < node.value) {
    // Value is SMALLER → go LEFT
    node.left = this._insertNode(node.left, value);
  } else {
    node.right = this._insertNode(node.right, value);
  }
  return node;
}`,
    codeHighlightLines: [2, 3, 4],
  },
  {
    id: 'right-child',
    label: 'Right Child',
    icon: '➡️',
    shortDesc: 'Larger value goes right',
    getHighlightNodes: (tree) => {
      if (!tree.root) return [];
      const highlights = [{ nodeId: tree.root.id, type: 'concept-parent' }];
      if (tree.root.right) {
        highlights.push({ nodeId: tree.root.right.id, type: 'concept-right' });
      }
      return highlights;
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first!';
      if (!tree.root.right) return `The root (${tree.root.value}) has no right child. Insert a value larger than ${tree.root.value} to create one!`;
      return `The right child of the root (${tree.root.value}) is ${tree.root.right.value}. In a BST, the right child is ALWAYS larger than its parent: ${tree.root.right.value} > ${tree.root.value}. The entire right subtree contains only values greater than ${tree.root.value}.`;
    },
    codeSnippet: `_insertNode(node, value) {
  if (value < node.value) {
    node.left = this._insertNode(node.left, value);
  } else {
    // Value is LARGER → go RIGHT
    node.right = this._insertNode(node.right, value);
  }
  return node;
}`,
    codeHighlightLines: [4, 5, 6],
  },
  {
    id: 'tree-height',
    label: 'Tree Height',
    icon: '📐',
    shortDesc: 'Longest root-to-leaf path',
    getHighlightNodes: (tree) => {
      if (!tree.root) return [];
      // Find the longest path
      const path = [];
      function findLongestPath(node) {
        if (!node) return [];
        const leftPath = findLongestPath(node.left);
        const rightPath = findLongestPath(node.right);
        const longer = leftPath.length >= rightPath.length ? leftPath : rightPath;
        return [node, ...longer];
      }
      const longestPath = findLongestPath(tree.root);
      return longestPath.map((n, i) => ({
        nodeId: n.id,
        type: i === 0 ? 'concept-root' : i === longestPath.length - 1 ? 'concept-leaf' : 'concept-path',
      }));
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first!';
      const h = tree.getHeight();
      return `Tree height is the number of levels from root to the deepest leaf. Your tree has height ${h}. This means the longest path from root to any leaf has ${h} edges. A balanced tree of ${tree.size} nodes has height ≈ ${Math.ceil(Math.log2(tree.size + 1))}.`;
    },
    codeSnippet: `function getHeight(node) {
  if (node === null) return 0;     // Base case
  
  const leftHeight = getHeight(node.left);
  const rightHeight = getHeight(node.right);
  
  // Height = 1 + max of children's heights
  return 1 + Math.max(leftHeight, rightHeight);
}`,
    codeHighlightLines: [2, 4, 5, 8],
  },
  {
    id: 'node-height',
    label: 'Node Height',
    icon: '📊',
    shortDesc: 'Height from a specific node',
    needsNodeSelection: true,
    getHighlightNodes: (tree, selectedNode) => {
      if (!selectedNode) {
        return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-selectable' }));
      }
      function getSubtreeNodes(node) {
        if (!node) return [];
        return [node, ...getSubtreeNodes(node.left), ...getSubtreeNodes(node.right)];
      }
      const subtreeNodes = getSubtreeNodes(selectedNode);
      return subtreeNodes.map((n) => ({
        nodeId: n.id,
        type: n.id === selectedNode.id ? 'concept-root' : 'concept-path',
      }));
    },
    getExplanation: (tree, selectedNode) => {
      if (!tree.root) return 'Build a tree first!';
      if (!selectedNode) return 'Click on any node in the tree to see its height!';
      const h = tree.getHeight(selectedNode);
      return `Node ${selectedNode.value} has height ${h}. This means the longest path from node ${selectedNode.value} down to a leaf in its subtree has ${h} edge${h !== 1 ? 's' : ''}. Leaf nodes always have height 0.`;
    },
    codeSnippet: `// Height of a specific node
function nodeHeight(node) {
  if (node === null) return -1;  // Empty = -1
  if (!node.left && !node.right) return 0; // Leaf = 0
  
  return 1 + Math.max(
    nodeHeight(node.left),
    nodeHeight(node.right)
  );
}`,
    codeHighlightLines: [3, 4, 6, 7, 8],
  },
  {
    id: 'subtree',
    label: 'Subtree',
    icon: '🌿',
    shortDesc: 'A tree within the tree',
    needsNodeSelection: true,
    getHighlightNodes: (tree, selectedNode) => {
      if (!selectedNode) {
        return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-selectable' }));
      }
      function getSubtreeNodes(node) {
        if (!node) return [];
        return [node, ...getSubtreeNodes(node.left), ...getSubtreeNodes(node.right)];
      }
      return getSubtreeNodes(selectedNode).map((n) => ({
        nodeId: n.id,
        type: n.id === selectedNode.id ? 'concept-root' : 'concept-active',
      }));
    },
    getExplanation: (tree, selectedNode) => {
      if (!tree.root) return 'Build a tree first!';
      if (!selectedNode) return 'Click on any node to see its subtree highlighted!';
      function countNodes(node) {
        if (!node) return 0;
        return 1 + countNodes(node.left) + countNodes(node.right);
      }
      const count = countNodes(selectedNode);
      return `The subtree rooted at ${selectedNode.value} contains ${count} node${count !== 1 ? 's' : ''}. Every node in a BST is the root of its own subtree. This subtree is itself a valid BST!`;
    },
    codeSnippet: `// Every node roots its own subtree
function printSubtree(node) {
  if (node === null) return;
  
  console.log(node.value);      // Visit root
  printSubtree(node.left);      // Left subtree
  printSubtree(node.right);     // Right subtree
}

// Subtrees are recursive structures!`,
    codeHighlightLines: [2, 5, 6, 7],
  },
  {
    id: 'inorder-successor',
    label: 'In-order Successor',
    icon: '⏭️',
    shortDesc: 'Next value in sorted order',
    needsNodeSelection: true,
    getHighlightNodes: (tree, selectedNode) => {
      if (!selectedNode) {
        return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-selectable' }));
      }
      const inorderList = [];
      function inorder(node) {
        if (!node) return;
        inorder(node.left);
        inorderList.push(node);
        inorder(node.right);
      }
      inorder(tree.root);
      const idx = inorderList.findIndex((n) => n.id === selectedNode.id);
      const highlights = [{ nodeId: selectedNode.id, type: 'concept-active' }];
      if (idx >= 0 && idx < inorderList.length - 1) {
        highlights.push({ nodeId: inorderList[idx + 1].id, type: 'concept-successor' });
      }
      return highlights;
    },
    getExplanation: (tree, selectedNode) => {
      if (!tree.root) return 'Build a tree first!';
      if (!selectedNode) return 'Click on a node to find its in-order successor!';
      const inorderList = [];
      function inorder(node) {
        if (!node) return;
        inorder(node.left);
        inorderList.push(node);
        inorder(node.right);
      }
      inorder(tree.root);
      const idx = inorderList.findIndex((n) => n.id === selectedNode.id);
      if (idx === inorderList.length - 1) {
        return `Node ${selectedNode.value} is the largest value in the tree, so it has no in-order successor. It's the last node visited in an in-order traversal.`;
      }
      const successor = inorderList[idx + 1];
      return `The in-order successor of ${selectedNode.value} is ${successor.value}. This is the next value in sorted order. In-order traversal visits nodes in ascending order: [..., ${selectedNode.value}, ${successor.value}, ...].`;
    },
    codeSnippet: `// Find in-order successor
function inorderSuccessor(root, target) {
  // If right subtree exists:
  // successor = leftmost node in right subtree
  if (target.right) {
    let node = target.right;
    while (node.left) node = node.left;
    return node;
  }
  
  // Otherwise: walk up to find ancestor
  let successor = null;
  let current = root;
  while (current) {
    if (target.value < current.value) {
      successor = current;  // Potential successor
      current = current.left;
    } else {
      current = current.right;
    }
  }
  return successor;
}`,
    codeHighlightLines: [4, 5, 6, 7, 15, 16],
  },
  {
    id: 'child-nodes',
    label: 'Child Nodes',
    icon: '👶',
    shortDesc: 'Direct descendants',
    needsNodeSelection: true,
    getHighlightNodes: (tree, selectedNode) => {
      if (!selectedNode) {
        return tree.getAllNodes().map((n) => ({ nodeId: n.id, type: 'concept-selectable' }));
      }
      const highlights = [{ nodeId: selectedNode.id, type: 'concept-parent' }];
      if (selectedNode.left) highlights.push({ nodeId: selectedNode.left.id, type: 'concept-left' });
      if (selectedNode.right) highlights.push({ nodeId: selectedNode.right.id, type: 'concept-right' });
      return highlights;
    },
    getExplanation: (tree, selectedNode) => {
      if (!tree.root) return 'Build a tree first!';
      if (!selectedNode) return 'Click on a node to see its children!';
      const children = [];
      if (selectedNode.left) children.push(`left child: ${selectedNode.left.value}`);
      if (selectedNode.right) children.push(`right child: ${selectedNode.right.value}`);
      if (children.length === 0) return `Node ${selectedNode.value} is a leaf — it has no children!`;
      return `Node ${selectedNode.value} has ${children.length} child${children.length > 1 ? 'ren' : ''}: ${children.join(' and ')}. In a BST, each node can have at most 2 children (left and right).`;
    },
    codeSnippet: `class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;   // Left child reference
    this.right = null;  // Right child reference
  }
}

// Each node has at most TWO children
// Left child: always SMALLER
// Right child: always LARGER`,
    codeHighlightLines: [4, 5],
  },
  {
    id: 'parent-nodes',
    label: 'Parent / Internal Nodes',
    icon: '🏠',
    shortDesc: 'Nodes with at least one child',
    getHighlightNodes: (tree) => {
      return tree.getAllNodes()
        .filter((n) => n.left || n.right)
        .map((n) => ({ nodeId: n.id, type: 'concept-parent' }));
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first!';
      const internal = tree.getAllNodes().filter((n) => n.left || n.right);
      const values = internal.map((n) => n.value);
      return `Internal (parent) nodes have at least one child. In your tree, the internal nodes are: [${values.join(', ')}] — that's ${values.length} out of ${tree.size} total nodes. These nodes act as decision points during search operations.`;
    },
    codeSnippet: `// Check if a node is internal (parent)
function isInternal(node) {
  // Has at least one child
  return node.left !== null || node.right !== null;
}

// Internal nodes guide search decisions:
// if (value < node.value) → go left
// if (value > node.value) → go right`,
    codeHighlightLines: [3, 4],
  },
  {
    id: 'leaf-nodes',
    label: 'Leaf Nodes',
    icon: '🍃',
    shortDesc: 'Nodes with no children',
    getHighlightNodes: (tree) => {
      return tree.getAllNodes()
        .filter((n) => !n.left && !n.right)
        .map((n) => ({ nodeId: n.id, type: 'concept-leaf' }));
    },
    getExplanation: (tree) => {
      if (!tree.root) return 'Build a tree first!';
      const leaves = tree.getAllNodes().filter((n) => !n.left && !n.right);
      const values = leaves.map((n) => n.value);
      return `Leaf nodes are nodes with no children — they're at the "edges" of the tree. In your tree, the leaf nodes are: [${values.join(', ')}] — that's ${values.length} out of ${tree.size} total nodes. New insertions always create leaf nodes!`;
    },
    codeSnippet: `// Check if a node is a leaf
function isLeaf(node) {
  // No left child AND no right child
  return node.left === null && node.right === null;
}

// Interesting fact:
// In a full BST, leaves ≈ n/2
// Most nodes are at the bottom!`,
    codeHighlightLines: [3, 4],
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'quiz-leaf',
    question: 'Click all the leaf nodes in the tree!',
    conceptId: 'leaf-nodes',
    getCorrectNodeIds: (tree) => {
      return tree.getAllNodes()
        .filter((n) => !n.left && !n.right)
        .map((n) => n.id);
    },
  },
  {
    id: 'quiz-root',
    question: 'Click the root node!',
    conceptId: 'root-node',
    getCorrectNodeIds: (tree) => {
      return tree.root ? [tree.root.id] : [];
    },
  },
  {
    id: 'quiz-internal',
    question: 'Click all the internal (parent) nodes!',
    conceptId: 'parent-nodes',
    getCorrectNodeIds: (tree) => {
      return tree.getAllNodes()
        .filter((n) => n.left || n.right)
        .map((n) => n.id);
    },
  },
];
