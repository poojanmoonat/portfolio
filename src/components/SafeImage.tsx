import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

/**
 * Resilient image component with lazy loading by default and
 * a clean styled fallback if an asset fails to load.
 */
export function SafeImage({ src, alt, className = '', eager = false }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-zinc-100 p-6 text-center text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 ${className}`}
      >
        <ImageOff className="h-5 w-5 opacity-60" aria-hidden="true" />
        <span className="max-w-xs text-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
