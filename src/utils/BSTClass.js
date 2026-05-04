/**
 * Binary Search Tree core data structure.
 * Records every comparison step for animation playback.
 */

let nodeCounter = 0;

export class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.id = `node-${++nodeCounter}-${value}`;
    this.x = 0;
    this.y = 0;
    this.level = 0;
  }
}

export class BST {
  constructor() {
    this.root = null;
    this.size = 0;
  }

  /**
   * Insert a value and return step-by-step animation instructions.
   */
  insert(value) {
    const steps = [];
    if (this.search(value).found) {
      steps.push({
        type: 'DUPLICATE',
        value,
        explanation: `Value ${value} already exists in the tree. Skipping.`,
      });
      return steps;
    }
    this.root = this._insertNode(this.root, value, steps, null, 0);
    this.size++;
    return steps;
  }

  _insertNode(node, value, steps, parent, level) {
    if (!node) {
      const position = parent
        ? value < parent.value
          ? 'left'
          : 'right'
        : 'root';

      const explanation = parent
        ? `Placing ${value} as the ${position} child of ${parent.value}. Found its home! 🌱`
        : `${value} becomes the root of our tree! 🌳`;

      steps.push({
        type: 'CREATE',
        value,
        parentValue: parent ? parent.value : null,
        parentId: parent ? parent.id : null,
        position,
        level,
        explanation,
      });

      const newNode = new TreeNode(value);
      newNode.level = level;
      return newNode;
    }

    // Highlight current node being compared
    steps.push({
      type: 'COMPARE',
      value,
      withValue: node.value,
      withId: node.id,
      decision: value < node.value ? 'left' : 'right',
      explanation:
        value < node.value
          ? `Comparing ${value} with ${node.value}. Since ${value} < ${node.value}, we go LEFT. ⬅️`
          : `Comparing ${value} with ${node.value}. Since ${value} > ${node.value}, we go RIGHT. ➡️`,
    });

    if (value < node.value) {
      node.left = this._insertNode(node.left, value, steps, node, level + 1);
    } else {
      node.right = this._insertNode(node.right, value, steps, node, level + 1);
    }

    return node;
  }

  /**
   * Search for a value and return the path taken.
   */
  search(value) {
    const steps = [];
    const found = this._searchNode(this.root, value, steps);
    return { found, steps };
  }

  _searchNode(node, value, steps) {
    if (!node) {
      steps.push({
        type: 'NOT_FOUND',
        value,
        explanation: `Value ${value} is not in the tree. We've reached a dead end. 🍂`,
      });
      return false;
    }

    if (value === node.value) {
      steps.push({
        type: 'FOUND',
        value,
        nodeId: node.id,
        explanation: `Found ${value}! 🎉`,
      });
      return true;
    }

    steps.push({
      type: 'COMPARE',
      value,
      withValue: node.value,
      withId: node.id,
      decision: value < node.value ? 'left' : 'right',
      explanation:
        value < node.value
          ? `${value} < ${node.value}, searching left subtree...`
          : `${value} > ${node.value}, searching right subtree...`,
    });

    return value < node.value
      ? this._searchNode(node.left, value, steps)
      : this._searchNode(node.right, value, steps);
  }

  /**
   * Delete a value from the tree.
   */
  delete(value) {
    const steps = [];
    const { found } = this.search(value);
    if (found) {
      this.root = this._deleteNode(this.root, value, steps);
      this.size--;
    }
    return { deleted: found, steps };
  }

  _deleteNode(node, value, steps) {
    if (!node) return null;

    if (value < node.value) {
      node.left = this._deleteNode(node.left, value, steps);
    } else if (value > node.value) {
      node.right = this._deleteNode(node.right, value, steps);
    } else {
      steps.push({
        type: 'DELETE',
        value: node.value,
        nodeId: node.id,
        explanation: `Removing node ${node.value} from the tree.`,
      });

      if (!node.left) return node.right;
      if (!node.right) return node.left;

      // Find inorder successor
      let successor = node.right;
      while (successor.left) successor = successor.left;

      steps.push({
        type: 'REPLACE',
        value: node.value,
        replacement: successor.value,
        explanation: `Replacing ${node.value} with its inorder successor ${successor.value}.`,
      });

      node.value = successor.value;
      node.right = this._deleteNode(node.right, successor.value, steps);
    }
    return node;
  }

  /** In-order traversal: Left → Root → Right */
  inorder() {
    const result = [];
    const steps = [];
    this._inorder(this.root, result, steps);
    return { result, steps };
  }

  _inorder(node, result, steps) {
    if (!node) return;
    this._inorder(node.left, result, steps);
    result.push(node.value);
    steps.push({
      type: 'VISIT',
      value: node.value,
      nodeId: node.id,
      traversalType: 'inorder',
      explanation: `Visiting ${node.value} (Left → Root → Right)`,
      resultSoFar: [...result],
    });
    this._inorder(node.right, result, steps);
  }

  /** Pre-order traversal: Root → Left → Right */
  preorder() {
    const result = [];
    const steps = [];
    this._preorder(this.root, result, steps);
    return { result, steps };
  }

  _preorder(node, result, steps) {
    if (!node) return;
    result.push(node.value);
    steps.push({
      type: 'VISIT',
      value: node.value,
      nodeId: node.id,
      traversalType: 'preorder',
      explanation: `Visiting ${node.value} (Root → Left → Right)`,
      resultSoFar: [...result],
    });
    this._preorder(node.left, result, steps);
    this._preorder(node.right, result, steps);
  }

  /** Post-order traversal: Left → Right → Root */
  postorder() {
    const result = [];
    const steps = [];
    this._postorder(this.root, result, steps);
    return { result, steps };
  }

  _postorder(node, result, steps) {
    if (!node) return;
    this._postorder(node.left, result, steps);
    this._postorder(node.right, result, steps);
    result.push(node.value);
    steps.push({
      type: 'VISIT',
      value: node.value,
      nodeId: node.id,
      traversalType: 'postorder',
      explanation: `Visiting ${node.value} (Left → Right → Root)`,
      resultSoFar: [...result],
    });
  }

  /** Get tree height */
  getHeight(node = this.root) {
    if (!node) return 0;
    return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }

  /** Get balance factor of a node */
  getBalanceFactor(node = this.root) {
    if (!node) return 0;
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  /** Check if tree is balanced */
  isBalanced(node = this.root) {
    if (!node) return true;
    const bf = Math.abs(this.getBalanceFactor(node));
    return bf <= 1 && this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  /** Get all nodes as a flat array */
  getAllNodes() {
    const nodes = [];
    this._collectNodes(this.root, nodes);
    return nodes;
  }

  _collectNodes(node, nodes) {
    if (!node) return;
    nodes.push(node);
    this._collectNodes(node.left, nodes);
    this._collectNodes(node.right, nodes);
  }

  /** Clone the tree (for game mode) */
  clone() {
    const newBST = new BST();
    const values = this.inorder().result;
    // Insert in a way that preserves structure
    const cloneNode = (node) => {
      if (!node) return null;
      const newNode = new TreeNode(node.value);
      newNode.level = node.level;
      newNode.left = cloneNode(node.left);
      newNode.right = cloneNode(node.right);
      newBST.size++;
      return newNode;
    };
    newBST.root = cloneNode(this.root);
    return newBST;
  }

  /** Build from array (bulk insert) */
  static fromArray(values) {
    const tree = new BST();
    const allSteps = [];
    values.forEach((v) => {
      const steps = tree.insert(v);
      allSteps.push(...steps);
    });
    return { tree, steps: allSteps };
  }
}
