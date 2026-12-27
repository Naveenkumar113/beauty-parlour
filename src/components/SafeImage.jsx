import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  decoding,
  fetchPriority,
  width,
  height,
  fallbackTitle = 'Bridal & Beauty Demo',
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(loading === 'eager');

  const resolvedDecoding = decoding || (loading === 'eager' ? 'sync' : 'async');

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF7F9] via-white to-[#F7E4E8] text-[#9F5A66] p-6 text-center ${containerClassName} ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-white/85 shadow-sm flex items-center justify-center mb-3 border border-[#EED6DB]">
          <Sparkles className="w-5 h-5 text-[#C87D87]" />
        </div>
        <span className="font-display text-sm font-semibold tracking-wide text-[#1E293B]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#64748B] mt-1 max-w-[18ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FFF0F3] ${!isLoaded ? 'animate-pulse' : ''} ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={resolvedDecoding}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
