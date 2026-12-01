import React from 'react';

interface CardProps {
  tone?: 'lowest' | 'low';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  tone = 'lowest',
  padding = 'md',
  interactive = false,
  className = '',
  children,
}) => {
  const bg = tone === 'low' ? 'bg-light-surface-container-low' : 'bg-light-surface-container-lowest';
  const pad =
    padding === 'none'
      ? ''
      : padding === 'sm'
      ? 'p-4'
      : padding === 'lg'
      ? 'p-6 md:p-8'
      : 'p-5 md:p-6';
  const hover = interactive
    ? 'transition-colors duration-state-change hover:border-light-primary'
    : '';

  return (
    <div
      className={`rounded-lg border border-light-outline-variant ${bg} ${pad} ${hover} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
