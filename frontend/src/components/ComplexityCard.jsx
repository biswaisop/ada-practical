import React from 'react';

const algorithmInfo = {
  bfs: {
    name: 'Breadth-First Search (BFS)',
    time: 'O(V + E)',
    dataStructure: 'Queue',
    description:
      'Explores nodes level by level. Guarantees shortest path in unweighted graphs.',
    icon: '🔵',
  },
  dfs: {
    name: 'Depth-First Search (DFS)',
    time: 'O(V + E)',
    dataStructure: 'Stack',
    description:
      'Explores as far as possible along each branch before backtracking. Does not guarantee shortest path.',
    icon: '🟣',
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    time: 'O((V + E) log V)',
    dataStructure: 'Priority Queue (Min-Heap)',
    description:
      'Finds shortest path in weighted graphs. In our unweighted grid, behaves like BFS.',
    icon: '🟢',
  },
  astar: {
    name: 'A* Search',
    time: 'O(E) worst case',
    dataStructure: 'Priority Queue + Heuristic',
    description:
      'Uses Manhattan distance heuristic to guide search toward the goal. Generally faster than Dijkstra.',
    icon: '🟡',
  },
};

const ComplexityCard = ({ selectedAlgorithm }) => {
  const info = algorithmInfo[selectedAlgorithm];
  if (!info) return null;

  return (
    <div className="glass-card rounded-xl p-5 w-full max-w-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{info.icon}</span>
        <h3 className="text-base font-bold text-slate-100">{info.name}</h3>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Time Complexity
          </span>
          <span className="text-sm font-mono font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md">
            {info.time}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Data Structure
          </span>
          <span className="text-sm font-medium text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-md">
            {info.dataStructure}
          </span>
        </div>

        <div className="pt-2 border-t border-slate-700/50">
          <p className="text-sm text-slate-300 leading-relaxed">{info.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ComplexityCard;
