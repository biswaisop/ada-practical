import React from 'react';

const legendItems = [
  { label: 'Start', color: 'bg-green-500', shadow: 'shadow-[0_0_6px_rgb(34_197_94/0.5)]' },
  { label: 'End', color: 'bg-red-500', shadow: 'shadow-[0_0_6px_rgb(239_68_68/0.5)]' },
  { label: 'Wall', color: 'bg-slate-900', shadow: '' },
  { label: 'Visited', color: 'bg-blue-500', shadow: 'shadow-[0_0_6px_rgb(59_130_246/0.5)]' },
  { label: 'Path', color: 'bg-yellow-400', shadow: 'shadow-[0_0_6px_rgb(250_204_21/0.5)]' },
  { label: 'Empty', color: 'bg-slate-700', shadow: '' },
];

const Legend = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div
            className={`w-5 h-5 rounded-sm border border-slate-600 ${item.color} ${item.shadow}`}
          />
          <span className="text-xs font-medium text-slate-400">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Legend;
