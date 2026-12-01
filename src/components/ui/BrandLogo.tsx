import React from 'react';
import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  to?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  to = '/',
  size = 'md',
  label = 'GreenBite',
}) => {
  const badgeSize =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';
  const iconSize = size === 'sm' ? 15 : size === 'lg' ? 19 : 17;
  const textClass =
    size === 'lg'
      ? 'font-headline text-headline-md text-light-on-surface tracking-tight'
      : 'font-headline text-title-lg text-light-on-surface tracking-tight';

  const inner = (
    <>
      <span
        className={`${badgeSize} rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0`}
      >
        <Leaf size={iconSize} className="fill-current" aria-hidden="true" />
      </span>
      <span className={textClass}>{label}</span>
    </>
  );

  if (!to) {
    return <div className="flex items-center gap-gutter-sm">{inner}</div>;
  }

  return (
    <Link
      to={to}
      className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
    >
      {inner}
    </Link>
  );
};
