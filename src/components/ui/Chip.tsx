import React from 'react';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  tone?: 'primary' | 'subtle';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({
  active = false,
  tone = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const sizeCls = size === 'sm' ? 'px-3.5 py-1.5 text-label-md' : 'px-4 py-2 text-label-md';
  const stateCls = active
    ? tone === 'subtle'
      ? 'bg-light-surface-variant text-light-primary border border-transparent'
      : 'bg-light-primary text-light-on-primary border border-light-primary'
    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container';

  return (
    <button
      type="button"
      aria-pressed={active}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-label transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${sizeCls} ${stateCls} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
};
