import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface OptimizedImageProps {
  src: string;
  alt: string;
  webpSrc?: string;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  priority?: boolean;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  fadeIn?: boolean;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function OptimizedImage({
  src,
  alt,
  webpSrc,
  fallbackSrc,
  width,
  height,
  className = '',
  loading = 'lazy',
  sizes = '100vw',
  priority = false,
  aspectRatio,
  objectFit = 'cover',
  fadeIn = true,
  placeholder = 'blur',
  blurDataURL,
  onLoad,
  onError,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);

  // Determine if browser supports WebP
  const [supportsWebP, setSupportsWebP] = useState(true);
  
  useEffect(() => {
    // Check WebP support
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      setSupportsWebP(webP.height === 2);
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  }, []);

  // Handle image loading
  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      onError?.();
    }
  };

  // Generate responsive srcset
  const generateSrcSet = (baseSrc: string) => {
    if (!baseSrc) return '';
    
    const baseExtension = baseSrc.split('.').pop()?.toLowerCase();
    const isWebP = baseExtension === 'webp';
    
    // Generate different sizes
    const sizes = [640, 768, 1024, 1280, 1536];
    return sizes
      .map(size => {
        // Replace extension in filename or add size parameter
        const sizeSrc = isWebP 
          ? baseSrc.replace(/(\.webp)$/, `_${size}w$1`)
          : baseSrc.replace(/(\.[^.]+)$/, `_${size}w$1`);
        return `${sizeSrc} ${size}w`;
      })
      .join(', ');
  };

  // Determine which source to use
  const imageSrc = supportsWebP && webpSrc ? webpSrc : currentSrc;

// Image animation variants
  const imageVariants = {
    hidden: { 
      opacity: placeholder === 'blur' ? 0.8 : 0,
      filter: placeholder === 'blur' ? 'blur(10px)' : 'none'
    },
    visible: { 
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }
    }
  };

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      style={{ 
        aspectRatio: aspectRatio || (width && height ? `${width}/${height}` : undefined),
      }}
    >
      {/* Placeholder */}
      {placeholder === 'blur' && blurDataURL && !isLoaded && (
        <img
          src={blurDataURL}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
        />
      )}

      {/* Main Image */}
      <motion.img
        ref={imgRef}
        src={imageSrc}
        srcSet={generateSrcSet(imageSrc)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : loading}
        decoding="async"
        className={`w-full h-full object-${objectFit} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        variants={fadeIn ? imageVariants : undefined}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
        onLoad={handleLoad}
        onError={handleError}
      />

      {/* Loading skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      )}

      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <div className="text-center p-4">
            <svg
              className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-500 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <p className="text-sm text-gray-600 dark:text-gray-400">Image not available</p>
          </div>
        </div>
      )}

      {/* SEO optimization: Add structured data for images */}
      {alt && !hasError && (
        <meta itemProp="image" content={imageSrc} />
      )}
    </div>
  );
}

// Preload critical images
export function preloadImage(src: string, priority: boolean = false) {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = priority ? 'preload' : 'prefetch';
  link.as = 'image';
  link.href = src;
  
  if (priority) {
    document.head.appendChild(link);
  } else {
    // Add to prefetch queue
    setTimeout(() => {
      document.head.appendChild(link);
    }, 2000);
  }
}

// Intersection Observer for lazy loading multiple images
export function useImagePreload() {
  const [observer, setObserver] = useState<IntersectionObserver | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.dataset.src;
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              observer?.unobserve(img);
            }
          }
        });
      },
      { rootMargin: '50px' }
    );

    setObserver(obs);

    return () => {
      obs.disconnect();
    };
  }, []);

  const observe = (element: HTMLElement) => {
    if (observer) {
      observer.observe(element);
    }
  };

  return { observe };
}