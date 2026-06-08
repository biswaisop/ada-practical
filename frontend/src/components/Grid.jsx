import React from 'react';
import Cell from './Cell';

const ROWS = 20;
const COLS = 30;

const Grid = ({ grid, onMouseDown, onMouseEnter, onMouseUp }) => {
  return (
    <div className="grid-glow rounded-xl p-3 bg-slate-800/50 inline-block">
      <div
        className="grid gap-0"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1.5rem)` }}
        role="grid"
        aria-label="Pathfinding grid"
        onMouseLeave={() => onMouseUp()}
      >
        {grid.map((row, rowIdx) =>
          row.map((cellState, colIdx) => (
            <Cell
              key={`${rowIdx}-${colIdx}`}
              row={rowIdx}
              col={colIdx}
              cellState={cellState}
              onMouseDown={onMouseDown}
              onMouseEnter={onMouseEnter}
              onMouseUp={onMouseUp}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Grid;
