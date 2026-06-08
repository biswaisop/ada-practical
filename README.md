# 🧭 AlgoPath Visualizer

> **Interactive Pathfinding Algorithm Visualizer**
> Analysis & Design of Algorithms (ADA) Project

A full-stack web application that visualizes pathfinding algorithms (BFS, DFS, Dijkstra, A\*) on an interactive grid. Users can place start/end nodes, draw walls, select an algorithm, and watch the traversal animate in real time.

---

## 📸 Features

- **Interactive 20×30 Grid** — Click to place walls, set start/end nodes
- **4 Algorithms** — BFS, DFS, Dijkstra's, A\* Search
- **Animated Visualization** — Watch visited nodes expand (blue pulse) and shortest path appear (yellow glow)
- **Maze Generator** — Random wall placement with one click
- **Speed Control** — Slow, Medium, Fast animation speeds
- **Algorithm Info Card** — Time complexity, data structures, and descriptions
- **Statistics Panel** — Visited nodes count, path length, execution time
- **Dark Theme** — Modern glassmorphism UI with gradient accents

---

## 🛠 Tech Stack

| Layer    | Technology                     |
| -------- | ------------------------------ |
| Frontend | React 19 + Vite 6              |
| Styling  | Tailwind CSS v4                |
| HTTP     | Axios                          |
| Animations | Framer Motion + CSS Keyframes |
| Backend  | Python + FastAPI               |
| Algorithms | BFS, DFS, Dijkstra, A\*      |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10
- **pip**

### 1. Clone the project

```bash
cd d:\ada
```

### 2. Start the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at: `http://localhost:8000`

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 📁 Project Structure

```
d:\ada\
├── README.md
│
├── backend/
│   ├── main.py                  # FastAPI app + routes + CORS
│   ├── requirements.txt         # Python dependencies
│   ├── models/
│   │   └── grid.py              # Pydantic request/response models
│   ├── algorithms/
│   │   ├── bfs.py               # Breadth-First Search
│   │   ├── dfs.py               # Depth-First Search
│   │   ├── dijkstra.py          # Dijkstra's Algorithm
│   │   └── astar.py             # A* Search
│   └── utils/
│
└── frontend/
    ├── index.html               # Entry HTML with Google Fonts
    ├── package.json             # Dependencies & scripts
    ├── vite.config.js           # Vite + Tailwind plugin
    └── src/
        ├── main.jsx             # React entry
        ├── App.jsx              # Root component
        ├── index.css            # Tailwind + custom animations
        ├── services/
        │   └── api.js           # Axios HTTP client
        ├── components/
        │   ├── Cell.jsx         # Grid cell (memoized)
        │   ├── Grid.jsx         # 20×30 CSS grid
        │   ├── Controls.jsx     # Algorithm picker + buttons
        │   ├── Legend.jsx       # Color-coded legend
        │   ├── ComplexityCard.jsx # Algorithm info display
        │   └── StatsPanel.jsx   # Visualization statistics
        └── pages/
            └── Home.jsx         # Main page + state management
```

---

## 🔌 API Endpoints

All endpoints accept `POST` with this request body:

```json
{
  "rows": 20,
  "cols": 30,
  "start": [3, 4],
  "end": [10, 20],
  "walls": [[1, 2], [3, 5]]
}
```

| Endpoint               | Algorithm | Response                                 |
| ---------------------- | --------- | ---------------------------------------- |
| `POST /algorithm/bfs`  | BFS       | `{ visited, path }`                     |
| `POST /algorithm/dfs`  | DFS       | `{ visited, path }`                     |
| `POST /algorithm/dijkstra` | Dijkstra | `{ visited, path, distance }`       |
| `POST /algorithm/astar` | A\*      | `{ visited, path }`                     |

---

## 📊 Algorithm Comparison

| Algorithm | Time Complexity | Data Structure         | Shortest Path? |
| --------- | --------------- | ---------------------- | -------------- |
| **BFS**   | O(V + E)        | Queue                  | ✅ Yes          |
| **DFS**   | O(V + E)        | Stack                  | ❌ No           |
| **Dijkstra** | O((V+E) log V) | Priority Queue (Heap) | ✅ Yes          |
| **A\***   | O(E) worst case | Priority Queue + Heuristic | ✅ Yes      |

### How the Grid Works

- **Grid as Graph**: Each cell is a vertex. Adjacent cells (up, down, left, right) are connected by edges.
- **Walls**: Blocked cells are excluded from the adjacency graph.
- **Edge Weight**: All edges have cost = 1 (unweighted grid).
- **Heuristic (A\*)**: Manhattan distance: `|x1-x2| + |y1-y2|`

---

## 🧠 Algorithm Details (for Viva)

### BFS (Breadth-First Search)

```
Uses a Queue (FIFO).
Explores all neighbors at the current depth before moving deeper.
Guarantees shortest path in unweighted graphs.
Time: O(V + E), Space: O(V)
```

### DFS (Depth-First Search)

```
Uses a Stack (LIFO) or recursion.
Explores as far as possible along each branch before backtracking.
Does NOT guarantee shortest path.
Time: O(V + E), Space: O(V)
```

### Dijkstra's Algorithm

```
Uses a Priority Queue (Min-Heap via heapq).
Expands the node with smallest known distance first.
Guarantees shortest path in weighted graphs.
On unweighted grids, behaves identically to BFS.
Time: O((V+E) log V), Space: O(V)
```

### A\* Search

```
Uses a Priority Queue with f(n) = g(n) + h(n):
  g(n) = actual cost from start to n
  h(n) = heuristic estimate from n to goal (Manhattan distance)
Guides search toward goal — fewer nodes visited than Dijkstra.
Guarantees shortest path when heuristic is admissible.
Time: O(E) worst case, Space: O(V)
```

### Viva Answer Template

> "Grid cells are modeled as graph vertices. Each node connects to adjacent nodes (up, down, left, right). Different pathfinding algorithms are applied and their traversal patterns are visualized to analyze efficiency and behavior. BFS guarantees shortest path using level-by-level exploration. DFS goes deep first but doesn't guarantee optimal paths. Dijkstra uses a priority queue for weighted shortest paths. A\* adds a Manhattan distance heuristic to Dijkstra, making it faster by directing the search toward the goal."

---

## 🎨 UI Theme

| Element  | Color        |
| -------- | ------------ |
| Background | `slate-900` |
| Grid     | `slate-700`  |
| Start    | `green-500`  |
| End      | `red-500`    |
| Visited  | `blue-500`   |
| Path     | `yellow-400` |
| Cards    | `slate-800`  |

---

## 📝 License

This project is for educational purposes — ADA coursework.
