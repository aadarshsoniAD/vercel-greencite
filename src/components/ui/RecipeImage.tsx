import React, { useState } from 'react';
import { RECIPE_IMAGES } from '../../data/recipes';

interface RecipeImageProps {
  imgKey: keyof typeof RECIPE_IMAGES;
  alt: string;
  className?: string;
}

export const RecipeImage: React.FC<RecipeImageProps> = ({ imgKey, alt, className = '' }) => {
  const asset = RECIPE_IMAGES[imgKey];
  const [src, setSrc] = useState<string>(asset.local);
  const [failedAll, setFailedAll] = useState(false);

  if (failedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-light-surface-variant text-light-primary font-label text-label-sm p-3 text-center ${className}`}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        if (src === asset.local) {
          setSrc(asset.fallback);
        } else {
          setFailedAll(true);
        }
      }}
    />
  );
};
