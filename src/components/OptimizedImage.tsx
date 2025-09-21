import React from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Optimized Image Component for Performance
 * Automatically serves WebP format with fallback
 * Implements responsive images based on screen size
 */
const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false
}) => {
  // Extract filename without extension
  const getImageName = (src: string) => {
    const parts = src.split('/');
    const filename = parts[parts.length - 1];
    return filename.split('.')[0];
  };

  // Generate srcSet for responsive images
  const generateSrcSet = (baseSrc: string, width: number) => {
    const imageName = getImageName(baseSrc);
    const isExternal = baseSrc.startsWith('http');
    
    if (isExternal) {
      // For external images (like Pexels), modify URL parameters
      if (baseSrc.includes('pexels.com')) {
        const baseUrl = baseSrc.split('?')[0];
        return `
          ${baseUrl}?w=${width}&h=${height}&fit=crop&format=webp ${width}w,
          ${baseUrl}?w=${width * 2}&h=${height * 2}&fit=crop&format=webp ${width * 2}w
        `.trim();
      }
      return baseSrc;
    }
    
    // For local images, generate multiple sizes
    return `
      /assets/img/${imageName}-${width}w.webp ${width}w,
      /assets/img/${imageName}-${width * 2}w.webp ${width * 2}w
    `.trim();
  };

  // Generate fallback src
  const getFallbackSrc = (baseSrc: string, width: number) => {
    const imageName = getImageName(baseSrc);
    const isExternal = baseSrc.startsWith('http');
    
    if (isExternal) {
      if (baseSrc.includes('pexels.com')) {
        return `${baseSrc.split('?')[0]}?w=${width}&h=${height}&fit=crop&format=webp`;
      }
      return baseSrc;
    }
    
    return `/assets/img/${imageName}-${width}w.webp`;
  };

  const srcSet = generateSrcSet(src, width);
  const fallbackSrc = getFallbackSrc(src, width);

  return (
    <picture className={className}>
      {/* WebP source for modern browsers */}
      <source
        srcSet={srcSet}
        sizes={sizes}
        type="image/webp"
      />
      
      {/* Fallback for older browsers */}
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-full object-cover"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{
          aspectRatio: `${width} / ${height}`,
        }}
      />
    </picture>
  );
};

export default OptimizedImage;