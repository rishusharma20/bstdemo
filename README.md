# 🌳 The Logic Garden — Binary Search Tree Visualizer

An interactive, production-grade BST educational web application that transforms abstract data structure concepts into an intuitive, visually engaging learning experience.

**[Live Demo →](#)** *(deploy to Vercel/Netlify)*

## ✨ Features

### 🎨 Interactive Tree Builder
- Enter comma-separated numbers or generate random trees
- Watch nodes animate into position with spring physics
- Input validation (max 15 nodes, numbers only, auto-dedup)

### ▶️ Animation Controls
- Play/Pause/Step-by-step navigation
- Adjustable animation speed (200ms – 2000ms)
- Forward and backward step review
- Progress bar with step counter

### 📊 Real-Time Statistics
- Tree height, node count, comparison counter
- Balance factor with balanced/unbalanced indicator
- Live updates as you modify the tree

### 🔄 Traversal Visualizer
- In-Order, Pre-Order, and Post-Order traversals
- Animated sequential output with color-coded values
- Copy-to-clipboard functionality
- Educational tooltips for each traversal type

### 🎮 Challenge Mode
- 5 progressive difficulty levels
- Click-to-place node insertion challenges
- Score tracking (+10 correct, -5 wrong)
- Streak counter with confetti celebrations
- localStorage persistence for scores and unlocked levels

### 📚 Theory & Concepts
- 6 expandable accordion topics
- BST definition with phone book analogy
- Golden rules with visual validators
- Insertion process explanation
- Search efficiency comparison table
- Traversal types with use cases
- Real-world applications gallery

### 💬 Smart Explanation Panel
- Fixed bottom panel showing current operation context
- Step-by-step explanations during animations
- Natural language descriptions of comparisons

### ⌨️ Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `→` | Next Step |
| `←` | Previous Step |
| `R` | Reset Animation |

## 🛠 Tech Stack

- **React 19** — UI components with hooks
- **Vite 8** — Lightning-fast dev server and build
- **Tailwind CSS 3** — Utility-first styling
- **Framer Motion** — Spring animations and transitions
- **React Icons** — HeroIcons icon library
- **Canvas Confetti** — Celebration effects in game mode

## 🚀 Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd bst-logic-garden

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Landing section with CTA
│   ├── TreeVisualizer.jsx    # Input + tree canvas container
│   ├── TreeCanvas.jsx        # SVG tree renderer
│   ├── Node.jsx              # Individual BST node (gradient + glow)
│   ├── Edge.jsx              # Curved Bézier edge paths
│   ├── ControlPanel.jsx      # Playback, speed, stats
│   ├── ExplanationPanel.jsx  # Fixed bottom context panel
│   ├── TraversalSection.jsx  # Traversal buttons + output
│   ├── TheoryAccordion.jsx   # 6 educational topics
│   └── GameMode.jsx          # 5 challenge levels
├── hooks/
│   ├── useBSTOperations.js   # Central BST state management
│   ├── useAnimationQueue.js  # Sequential step executor
│   └── useTreeLayout.js      # Reactive position calculator
├── utils/
│   ├── BSTClass.js           # TreeNode + BST data structure
│   ├── positioning.js        # Layout algorithm + edge paths
│   └── animations.js         # Framer Motion presets
├── App.jsx                   # Main app with navigation
├── main.jsx                  # Entry point
└── index.css                 # Tailwind + custom styles
```

## 🎯 Design System — "The Logic Garden"

| Token | Value |
|-------|-------|
| Primary | Purple `#8B5CF6` |
| Secondary | Pink `#EC4899` |
| Accent | Blue `#3B82F6` |
| Success | Green `#10B981` |
| Warning | Amber `#F59E0B` |
| Background | Animated gradient (blue → purple → pink) |
| Cards | Glassmorphism (`backdrop-blur-lg bg-white/30`) |
| Nodes | 60px gradient circles with glow shadows |
| Font | Inter (Google Fonts) |
| Corners | `rounded-2xl` throughout |

## 🎓 Educational Outcomes

After using this platform, learners can:
- ✅ Explain BST properties in simple terms
- ✅ Manually insert values into a BST
- ✅ Predict traversal output for any tree
- ✅ Identify balanced vs unbalanced trees
- ✅ Understand when to use BST in real applications
- ✅ Recognize time complexity trade-offs

## 📱 Responsive Design

- **Mobile** (<640px): Single column, simplified controls
- **Tablet** (640-1024px): Side-by-side panels
- **Desktop** (>1024px): Full three-column control panel

## ♿ Accessibility

- Keyboard navigation (Tab, Enter, Space, Arrow keys)
- ARIA labels on all interactive elements
- Focus indicators with high contrast
- Semantic HTML structure
- Color contrast meeting WCAG AA standards

## 📄 License

MIT — Built for learning, open for everyone.
