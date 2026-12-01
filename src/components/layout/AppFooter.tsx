import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';

export const AppFooter: React.FC = () => {
  return (
    <footer className="hidden md:block bg-light-surface-container-low border-t border-light-outline-variant py-10">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <BrandLogo to="/" size="sm" />
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <Link
            to="/nutrition-log"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Nutrition Log
          </Link>
          <Link
            to="/ingredients"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Ingredients Library
          </Link>
          <Link
            to="/recipes"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Recipes
          </Link>
          <Link
            to="/ai-logger"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            AI Logger
          </Link>
          <Link
            to="/weekly-progress"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Weekly Insights
          </Link>
        </div>
      </div>
    </footer>
  );
};
