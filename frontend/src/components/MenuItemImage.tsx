'use client';

import { useState } from 'react';
import { PLACEHOLDER_IMAGE } from '@/lib/constants';

interface MenuItemImageProps {
  src: string;
  alt: string;
  className?: string;
}

/** Renders `src`, but swaps to a local placeholder if the image URL fails to load. */
export default function MenuItemImage({ src, alt, className }: MenuItemImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src || PLACEHOLDER_IMAGE);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote menu images come from arbitrary owner-supplied URLs
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => setCurrentSrc(PLACEHOLDER_IMAGE)}
    />
  );
}
