import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0B2421] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="w-8 h-8 text-[#6EE7B7] mb-3" strokeWidth={1.5} />
        <p className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle || 'CLASSYARI Classroom Technology'}
        </p>
        <p className="text-xs text-slate-300 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
