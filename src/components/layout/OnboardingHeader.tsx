import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';

export const OnboardingHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-md">
        <div className="hidden md:block">
          <BrandLogo to="/" size="lg" />
        </div>
        <div className="md:hidden">
          <BrandLogo to="/" size="md" label="Goal Setup" />
        </div>

        <div className="flex items-center gap-gutter-md">
          <span className="hidden sm:inline font-label text-label-md text-light-on-surface-variant">
            Step 1 of 1 • Personalize your plan
          </span>
          <Link
            to="/nutrition-log"
            className="font-label text-label-md md:text-label-lg text-light-primary hover:underline"
          >
            <span className="sm:hidden">Skip</span>
            <span className="hidden sm:inline">Skip to Nutrition Log</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
