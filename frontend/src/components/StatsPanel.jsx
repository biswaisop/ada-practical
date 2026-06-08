import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StatsPanel = ({ stats }) => {
  if (!stats) return null;

  const statItems = [
    {
      label: 'Visited Nodes',
      value: stats.visitedCount,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      icon: '🔍',
    },
    {
      label: 'Path Length',
      value: stats.pathLength,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      icon: '📏',
    },
    {
      label: 'Time (ms)',
      value: stats.executionTime?.toFixed(2) ?? '—',
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      icon: '⏱️',
    },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-xl p-5 w-full max-w-sm"
      >
        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-3">
          📊 Visualization Stats
        </h3>

        <div className="space-y-2.5">
          {statItems.map((item) => (
            <div
              key={item.label}
              className={`flex items-center justify-between ${item.bg} rounded-lg px-3 py-2`}
            >
              <span className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                <span>{item.icon}</span>
                {item.label}
              </span>
              <span className={`text-lg font-bold font-mono ${item.color}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {stats.pathLength === 0 && stats.visitedCount > 0 && (
          <div className="mt-3 px-3 py-2 bg-red-500/10 rounded-lg border border-red-500/20">
            <p className="text-xs text-red-400 font-medium">
              ⚠️ No path found — the end node is unreachable!
            </p>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default StatsPanel;
