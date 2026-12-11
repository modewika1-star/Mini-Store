'use client';

import { useEffect, useState } from 'react';

export default function ProductImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
    setFailed(false);
  }, [src, fallbackSrc]);

  function handleImageError() {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  }

  if (failed || !currentSrc) {
    return (
      <div
        className={'product-image__fallback ' + className}
        role="img"
        aria-label={alt}
      >
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={handleImageError}
    />
  );
}
