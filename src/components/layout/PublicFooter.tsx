import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-12">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <BrandLogo to="/" size="sm" />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Personalized vegetarian protein and nutrition tracking built for Indian home kitchens.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md text-light-on-surface">Product</h4>
          <a
            href="#personalize"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Macro planner
          </a>
          <Link
            to="/ingredients"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Kitchen pantry
          </Link>
          <Link
            to="/recipes"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Veg recipes
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md text-light-on-surface">Cuisines</h4>
          <a
            href="#personalize"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            North Indian
          </a>
          <a
            href="#personalize"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            South Indian
          </a>
          <a
            href="#personalize"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Gujarati &amp; Jain
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-label text-label-md text-light-on-surface">Account</h4>
          <Link
            to="/signup"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Create free account
          </Link>
          <Link
            to="/nutrition-log"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            Daily Nutrition Log
          </Link>
        </div>
      </div>
    </footer>
  );
};
