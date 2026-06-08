import React from 'react';

const cellStyles = {
  empty:
    'bg-slate-700 border-slate-600 hover:bg-slate-600',
  start:
    'bg-green-500 border-green-400 animate-start-pulse',
  end:
    'bg-red-500 border-red-400 animate-end-pulse',
  wall:
    'bg-slate-900 border-slate-800',
  visited:
    'bg-blue-500 border-blue-400 animate-visited-pulse',
  path:
    'bg-yellow-400 border-yellow-300 animate-path-glow',
};

const Cell = React.memo(({ row, col, cellState, onMouseDown, onMouseEnter, onMouseUp }) => {
  return (
    <div
      id={`cell-${row}-${col}`}
      className={`w-6 h-6 border border-solid rounded-sm cursor-pointer transition-all duration-150 select-none ${cellStyles[cellState] || cellStyles.empty}`}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
      role="gridcell"
      aria-label={`Cell ${row},${col}: ${cellState}`}
    />
  );
});

Cell.displayName = 'Cell';

export default Cell;
