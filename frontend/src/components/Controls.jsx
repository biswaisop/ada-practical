import React from 'react';

const algorithms = [
  { value: 'bfs', label: 'BFS (Breadth-First)' },
  { value: 'dfs', label: 'DFS (Depth-First)' },
  { value: 'dijkstra', label: "Dijkstra's Algorithm" },
  { value: 'astar', label: 'A* Search' },
];

const Controls = ({
  selectedAlgorithm,
  onAlgorithmChange,
  onVisualize,
  onClearPath,
  onResetGrid,
  onGenerateMaze,
  speed,
  onSpeedChange,
  isVisualizing,
  interactionMode,
  onSetMode,
}) => {
  const speedLabel = speed <= 10 ? 'Fast' : speed <= 30 ? 'Medium' : 'Slow';

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-wrap items-center gap-4 w-full max-w-[780px]">
      {/* Algorithm Selector */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Algorithm
        </label>
        <select
          id="algorithm-select"
          value={selectedAlgorithm}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={isVisualizing}
          className="bg-slate-700 text-slate-200 text-sm rounded-lg px-3 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {algorithms.map((algo) => (
            <option key={algo.value} value={algo.value}>
              {algo.label}
            </option>
          ))}
        </select>
      </div>

      {/* Speed Slider */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Speed: <span className="text-blue-400">{speedLabel}</span>
        </label>
        <input
          id="speed-slider"
          type="range"
          min="5"
          max="60"
          value={60 - speed}
          onChange={(e) => onSpeedChange(60 - Number(e.target.value))}
          disabled={isVisualizing}
          className="w-24 h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
        />
      </div>

      {/* Divider */}
      <div className="w-px h-10 bg-slate-600/60 hidden sm:block" />

      {/* Mode Buttons */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Place Mode
        </label>
        <div className="flex gap-1.5">
          <button
            id="mode-start"
            onClick={() => onSetMode('start')}
            disabled={isVisualizing}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 border ${
              interactionMode === 'start'
                ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_8px_rgb(34_197_94/0.3)]'
                : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ● Start
          </button>
          <button
            id="mode-end"
            onClick={() => onSetMode('end')}
            disabled={isVisualizing}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 border ${
              interactionMode === 'end'
                ? 'bg-red-500/20 text-red-400 border-red-500/50 shadow-[0_0_8px_rgb(239_68_68/0.3)]'
                : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ● End
          </button>
          <button
            id="mode-wall"
            onClick={() => onSetMode('wall')}
            disabled={isVisualizing}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 border ${
              interactionMode === 'wall'
                ? 'bg-purple-500/20 text-purple-400 border-purple-500/50 shadow-[0_0_8px_rgb(168_85_247/0.3)]'
                : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ■ Wall
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-10 bg-slate-600/60 hidden sm:block" />

      {/* Action Buttons */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Actions
        </label>
        <div className="flex gap-2">
          <button
            id="btn-visualize"
            onClick={onVisualize}
            disabled={isVisualizing}
            className="px-4 py-1.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:from-green-400 hover:to-emerald-500 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-green-500/25"
          >
            {isVisualizing ? (
              <span className="flex items-center gap-1.5">
                <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Running...
              </span>
            ) : (
              '▶ Visualize'
            )}
          </button>
          <button
            id="btn-maze"
            onClick={onGenerateMaze}
            disabled={isVisualizing}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-slate-700 text-slate-300 border border-slate-600 hover:bg-slate-600 hover:text-white transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🎲 Maze
          </button>
          <button
            id="btn-clear-path"
            onClick={onClearPath}
            disabled={isVisualizing}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-slate-700 text-slate-300 border border-slate-600 hover:bg-slate-600 hover:text-white transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear Path
          </button>
          <button
            id="btn-reset"
            onClick={onResetGrid}
            disabled={isVisualizing}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 hover:text-red-300 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Controls;
