import { useEffect } from 'react'
import { type CountryConfig } from '../config/countries'

interface SEOMetaProps {
  country: CountryConfig
  city?: string
}

/**
 * Component to dynamically update SEO meta tags based on country/city
 * Similar to Bolt's country-specific SEO strategy
 */
export function SEOMeta({ country, city }: SEOMetaProps) {
  useEffect(() => {
    // Update title
    document.title = city 
      ? `${country.seo.title.replace(' | ', ` in ${city} | `)}`
      : country.seo.title

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      const description = city
        ? `${country.seo.description.replace('.', ` in ${city}.`)}`
        : country.seo.description
      metaDescription.setAttribute('content', description)
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (metaKeywords) {
      const cityKeywords = city ? [city, `${city} printers`] : []
      metaKeywords.setAttribute(
        'content', 
        [...country.seo.keywords, ...cityKeywords].join(', ')
      )
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', city 
        ? `${country.seo.title.replace(' | ', ` in ${city} | `)}`
        : country.seo.title
      )
    }

    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) {
      const description = city
        ? `${country.seo.description.replace('.', ` in ${city}.`)}`
        : country.seo.description
      ogDescription.setAttribute('content', description)
    }

    // Update language attribute
    const html = document.documentElement
    html.setAttribute('lang', country.locale.split('-')[0])

    // Update hreflang for SEO (for multi-country sites)
    updateHreflangTags(country)
  }, [country, city])

  return null
}

/**
 * Add hreflang tags for better SEO across countries
 */
function updateHreflangTags(currentCountry: CountryConfig) {
  // Remove existing hreflang links
  const existing = document.querySelectorAll('link[rel="alternate"][hreflang]')
  existing.forEach(link => link.remove())

  // Add hreflang for all supported countries
  const countries = [
    { code: 'GH', locale: 'en-gh' },
    { code: 'NG', locale: 'en-ng' },
    { code: 'ZA', locale: 'en-za' },
    { code: 'KE', locale: 'en-ke' },
  ]

  countries.forEach(({ locale }) => {
    const link = document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = locale.split('-')[0]
    link.href = `${window.location.origin}/${locale}${window.location.pathname.replace(/^\/([a-z]{2}-[a-z]{2})/, '') || '/'}`
    document.head.appendChild(link)
  })

  // Add x-default hreflang
  const defaultLink = document.createElement('link')
  defaultLink.rel = 'alternate'
  defaultLink.hreflang = 'x-default'
  defaultLink.href = `${window.location.origin}/${currentCountry.locale}`
  document.head.appendChild(defaultLink)
}

