import * as React from 'react';
import { GH, NG, ZA, KE } from 'country-flag-icons/react/3x2';

interface CountryFlagProps {
  countryCode: string;
  size?: number | string;
  className?: string;
  title?: string;
}

/**
 * Country Flag Component
 * Renders country flag icons using the country-flag-icons library
 */
export function CountryFlag({ 
  countryCode, 
  size = 20, 
  className = '',
  title,
}: CountryFlagProps) {
  // Use a more permissive type to match the library's actual type signature
  const flagMap: Record<string, React.ComponentType<any>> = {
    'GH': GH,
    'NG': NG,
    'ZA': ZA,
    'KE': KE,
  };

  const FlagComponent = flagMap[countryCode.toUpperCase()];

  if (!FlagComponent) {
    // Fallback to emoji if flag component not found
    const emojiMap: Record<string, string> = {
      'GH': '🇬🇭',
      'NG': '🇳🇬',
      'ZA': '🇿🇦',
      'KE': '🇰🇪',
    };
    return (
      <span 
        className={`inline-block ${className}`}
        style={{ fontSize: size, lineHeight: 1 }}
        role="img"
        aria-label={title || countryCode}
        title={title || countryCode}
      >
        {emojiMap[countryCode.toUpperCase()] || '🏳️'}
      </span>
    );
  }

  const sizeValue = typeof size === 'number' ? `${size}px` : size;
  const ariaLabel = title || countryCode;

  return (
    <FlagComponent
      className={`inline-block ${className}`}
      style={{ width: sizeValue, height: 'auto' }}
      aria-label={ariaLabel}
      role="img"
    />
  );
}

