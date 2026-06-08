import React, { useState, useCallback, useRef, useEffect } from 'react';
import Grid from '../components/Grid';
import Controls from '../components/Controls';
import Legend from '../components/Legend';
import ComplexityCard from '../components/ComplexityCard';
import StatsPanel from '../components/StatsPanel';
import { runBFS, runDFS, runDijkstra, runAStar } from '../services/api';

const ROWS = 20;
const COLS = 30;

const createEmptyGrid = () =>
  Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'empty'));

const algorithmRunners = {
  bfs: runBFS,
  dfs: runDFS,
  dijkstra: runDijkstra,
  astar: runAStar,
};

const Home = () => {
  const [grid, setGrid] = useState(createEmptyGrid);
  const [startNode, setStartNode] = useState(null);
  const [endNode, setEndNode] = useState(null);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs');
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [speed, setSpeed] = useState(30);
  const [stats, setStats] = useState(null);
  const [interactionMode, setInteractionMode] = useState('wall');
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Keep refs for animation timeouts so we can cancel them
  const animationTimeouts = useRef([]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      animationTimeouts.current.forEach(clearTimeout);
    };
  }, []);

  const clearAnimationTimeouts = () => {
    animationTimeouts.current.forEach(clearTimeout);
    animationTimeouts.current = [];
  };

  const handleCellMouseDown = useCallback(
    (row, col) => {
      if (isVisualizing) return;

      if (interactionMode === 'start') {
        setGrid((prev) => {
          const newGrid = prev.map((r) => [...r]);
          // Clear old start
          if (startNode) {
            newGrid[startNode[0]][startNode[1]] = 'empty';
          }
          newGrid[row][col] = 'start';
          return newGrid;
        });
        setStartNode([row, col]);
        return;
      }

      if (interactionMode === 'end') {
        setGrid((prev) => {
          const newGrid = prev.map((r) => [...r]);
          // Clear old end
          if (endNode) {
            newGrid[endNode[0]][endNode[1]] = 'empty';
          }
          newGrid[row][col] = 'end';
          return newGrid;
        });
        setEndNode([row, col]);
        return;
      }

      // Wall mode
      setIsMouseDown(true);
      setGrid((prev) => {
        const newGrid = prev.map((r) => [...r]);
        const current = newGrid[row][col];
        if (current === 'start' || current === 'end') return prev;
        newGrid[row][col] = current === 'wall' ? 'empty' : 'wall';
        return newGrid;
      });
    },
    [isVisualizing, interactionMode, startNode, endNode]
  );

  const handleCellMouseEnter = useCallback(
    (row, col) => {
      if (!isMouseDown || isVisualizing || interactionMode !== 'wall') return;

      setGrid((prev) => {
        const newGrid = prev.map((r) => [...r]);
        const current = newGrid[row][col];
        if (current === 'start' || current === 'end') return prev;
        newGrid[row][col] = 'wall';
        return newGrid;
      });
    },
    [isMouseDown, isVisualizing, interactionMode]
  );

  const handleCellMouseUp = useCallback(() => {
    setIsMouseDown(false);
  }, []);

  const clearPath = useCallback(() => {
    if (isVisualizing) return;
    clearAnimationTimeouts();
    setGrid((prev) =>
      prev.map((row) =>
        row.map((cell) => (cell === 'visited' || cell === 'path' ? 'empty' : cell))
      )
    );
    setStats(null);
  }, [isVisualizing]);

  const resetGrid = useCallback(() => {
    if (isVisualizing) return;
    clearAnimationTimeouts();
    setGrid(createEmptyGrid());
    setStartNode(null);
    setEndNode(null);
    setStats(null);
  }, [isVisualizing]);

  const generateMaze = useCallback(() => {
    if (isVisualizing) return;
    clearAnimationTimeouts();
    setStats(null);

    const newGrid = createEmptyGrid();

    // Random walls ~30%
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (Math.random() < 0.3) {
          newGrid[r][c] = 'wall';
        }
      }
    }

    // Place start and end
    const sr = Math.floor(Math.random() * ROWS);
    const sc = Math.floor(Math.random() * (COLS / 3));
    const er = Math.floor(Math.random() * ROWS);
    const ec = COLS - 1 - Math.floor(Math.random() * (COLS / 3));

    newGrid[sr][sc] = 'start';
    newGrid[er][ec] = 'end';

    // Clear area around start and end
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr1 = sr + dr, nc1 = sc + dc;
        const nr2 = er + dr, nc2 = ec + dc;
        if (nr1 >= 0 && nr1 < ROWS && nc1 >= 0 && nc1 < COLS && newGrid[nr1][nc1] === 'wall') {
          newGrid[nr1][nc1] = 'empty';
        }
        if (nr2 >= 0 && nr2 < ROWS && nc2 >= 0 && nc2 < COLS && newGrid[nr2][nc2] === 'wall') {
          newGrid[nr2][nc2] = 'empty';
        }
      }
    }

    setGrid(newGrid);
    setStartNode([sr, sc]);
    setEndNode([er, ec]);
  }, [isVisualizing]);

  const animatePath = useCallback((path) => {
    path.forEach((node, i) => {
      const timeout = setTimeout(() => {
        setGrid((prev) => {
          const newGrid = prev.map((r) => [...r]);
          if (newGrid[node[0]][node[1]] !== 'start' && newGrid[node[0]][node[1]] !== 'end') {
            newGrid[node[0]][node[1]] = 'path';
          }
          return newGrid;
        });

        if (i === path.length - 1) {
          setIsVisualizing(false);
        }
      }, 50 * i);
      animationTimeouts.current.push(timeout);
    });

    if (path.length === 0) {
      setIsVisualizing(false);
    }
  }, []);

  const animateVisited = useCallback(
    (visited, path) => {
      visited.forEach((node, i) => {
        const timeout = setTimeout(() => {
          setGrid((prev) => {
            const newGrid = prev.map((r) => [...r]);
            if (newGrid[node[0]][node[1]] !== 'start' && newGrid[node[0]][node[1]] !== 'end') {
              newGrid[node[0]][node[1]] = 'visited';
            }
            return newGrid;
          });

          if (i === visited.length - 1) {
            // Start path animation after visited animation completes
            const pathDelay = setTimeout(() => {
              animatePath(path);
            }, 100);
            animationTimeouts.current.push(pathDelay);
          }
        }, speed * i);
        animationTimeouts.current.push(timeout);
      });

      if (visited.length === 0) {
        animatePath(path);
      }
    },
    [speed, animatePath]
  );

  const handleVisualize = useCallback(async () => {
    if (isVisualizing) return;
    if (!startNode || !endNode) {
      alert('Please set both a start and end node before visualizing.');
      return;
    }

    // Clear previous visualization
    setGrid((prev) =>
      prev.map((row) =>
        row.map((cell) => (cell === 'visited' || cell === 'path' ? 'empty' : cell))
      )
    );
    clearAnimationTimeouts();
    setStats(null);
    setIsVisualizing(true);

    // Build walls list
    const walls = [];
    grid.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === 'wall') {
          walls.push([r, c]);
        }
      });
    });

    const payload = {
      rows: ROWS,
      cols: COLS,
      start: startNode,
      end: endNode,
      walls: walls,
    };

    try {
      const runner = algorithmRunners[selectedAlgorithm];
      const startTime = performance.now();
      const response = await runner(payload);
      const endTime = performance.now();
      const { visited, path } = response.data;

      setStats({
        visitedCount: visited.length,
        pathLength: path.length,
        executionTime: endTime - startTime,
      });

      animateVisited(visited, path);
    } catch (error) {
      console.error('Visualization error:', error);
      setIsVisualizing(false);

      const message =
        error.response?.data?.detail ||
        'Failed to connect to the backend. Make sure the server is running on port 8000.';
      alert(message);
    }
  }, [isVisualizing, startNode, endNode, grid, selectedAlgorithm, animateVisited]);

  return (
    <div
      className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-6 px-4 font-sans"
      onMouseUp={handleCellMouseUp}
    >
      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-black gradient-text tracking-tight mb-1">
          AlgoPath Visualizer
        </h1>
        <p className="text-sm text-slate-400 font-medium tracking-wide">
          Analysis &amp; Design of Algorithms Project
        </p>
      </header>

      {/* Controls */}
      <Controls
        selectedAlgorithm={selectedAlgorithm}
        onAlgorithmChange={setSelectedAlgorithm}
        onVisualize={handleVisualize}
        onClearPath={clearPath}
        onResetGrid={resetGrid}
        onGenerateMaze={generateMaze}
        speed={speed}
        onSpeedChange={setSpeed}
        isVisualizing={isVisualizing}
        interactionMode={interactionMode}
        onSetMode={setInteractionMode}
      />

      {/* Main Content */}
      <main className="mt-6 flex flex-col lg:flex-row items-start justify-center gap-6">
        {/* Grid Section */}
        <div className="flex flex-col items-center">
          <Grid
            grid={grid}
            onMouseDown={handleCellMouseDown}
            onMouseEnter={handleCellMouseEnter}
            onMouseUp={handleCellMouseUp}
          />
          <Legend />
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-4 w-full lg:w-auto">
          <ComplexityCard selectedAlgorithm={selectedAlgorithm} />
          <StatsPanel stats={stats} />
        </aside>
      </main>

      {/* Footer */}
      <footer className="mt-10 text-center text-xs text-slate-500">
        <p>
          Built with React + Vite · Tailwind CSS v4 · FastAPI
        </p>
      </footer>
    </div>
  );
};

export default Home;
