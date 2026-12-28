import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export function PhotoFrame({
  src,
  alt,
  className = '',
  objectPosition = 'center',
  fallbackTitle,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#111D31] text-slate-300 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 mb-2 text-[#fec606]" aria-hidden="true" />
        <p className="text-sm font-medium text-white">{fallbackTitle ?? alt}</p>
        <p className="text-xs text-slate-400 mt-1">Sree Sai Transport Togo</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
