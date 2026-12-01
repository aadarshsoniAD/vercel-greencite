import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

export const PublicHeader: React.FC = () => {
  const { session } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-md">
        <BrandLogo to="/" size="lg" />

        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#personalize"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            Personalize
          </a>
          <a
            href="#pantry"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            Indian Pantry
          </a>
          <a
            href="#recipes"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            Recipes
          </a>
          {session && (
            <Link
              to="/nutrition-log"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Nutrition Log
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          {session ? (
            <Button
              variant="primary"
              to="/nutrition-log"
              className="px-5 py-2.5 md:px-6 md:py-3 text-label-md md:text-label-lg"
            >
              Open App
            </Button>
          ) : (
            <>
              <Button variant="secondary" to="/login" className="px-4 py-2.5 md:px-6 md:py-3 text-label-md md:text-label-lg">
                Log in
              </Button>
              <Button
                variant="primary"
                to="/signup"
                className="hidden sm:inline-flex px-5 py-2.5 md:px-6 md:py-3 text-label-md md:text-label-lg"
              >
                Start free plan
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
