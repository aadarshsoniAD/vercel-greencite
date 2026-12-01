import React from 'react';

interface MacroProgressBarProps {
  percent: number;
  barColorClass?: string;
  heightClass?: string;
}

export const MacroProgressBar: React.FC<MacroProgressBarProps> = ({
  percent,
  barColorClass = 'bg-light-primary',
  heightClass = 'h-2',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`w-full ${heightClass} rounded-full bg-light-surface-container overflow-hidden`}>
      <div
        className={`h-full rounded-full transition-all duration-surface-enter ${barColorClass}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};
