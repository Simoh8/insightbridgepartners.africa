import { useState } from 'react'

/**
 * Optimized image component with:
 * - Responsive srcset for different screen sizes
 * - Lazy loading (can be disabled for critical images)
 * - fetchpriority for critical images
 * - Proper width/height to prevent layout shift
 * - Optional fade-in animation
 */
export default function OptimizedImage({
  src,
  srcset,
  alt,
  width,
  height,
  loading = 'lazy',
  fetchpriority = 'auto',
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  style,
  priority = false,
}) {
  const [isLoaded, setIsLoaded] = useState(false)

  const handleLoad = () => {
    setIsLoaded(true)
  }

  return (
    <img
      src={src}
      srcSet={srcset}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : loading}
      fetchPriority={priority ? 'high' : fetchpriority}
      className={className}
      style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'opacity 0.3s ease-in-out',
        ...style,
      }}
      onLoad={handleLoad}
    />
  )
}
