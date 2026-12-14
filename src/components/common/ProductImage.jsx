import React, { useState } from 'react';

export default function ProductImage({
  src,
  alt = '',
  containerClassName = '',
  imgClassName = '',
  aspectRatio = 'aspect-[4/3]',
  bgClassName = 'bg-white',
  paddingClassName = 'p-3 sm:p-4',
  loading = 'lazy',
  decoding = 'async',
}) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  return (
    <div
      className={`relative flex w-full ${aspectRatio} items-center justify-center overflow-hidden ${bgClassName} ${paddingClassName} ${containerClassName}`}
    >
      {showFallback ? (
        <span className="text-sm font-medium text-gray-400 select-none">No Image</span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          onError={() => setHasError(true)}
          className={`block h-full w-full object-contain object-center ${imgClassName}`}
        />
      )}
    </div>
  );
}
