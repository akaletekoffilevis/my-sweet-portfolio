import { useEffect } from 'react'
import { useActiveDesign } from '../lib/design'
import { useSite } from '../lib/site'

interface SEOProps {
  title: string
  description: string
  image?: string
  person?: boolean
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function absoluteUrl(value: string): string {
  try {
    return new URL(value, window.location.origin).toString()
  } catch {
    return value
  }
}

export function SEO({ title, description, image = '/og-image.png', person = false }: SEOProps) {
  const { content, lang } = useSite()
  const { settings } = useActiveDesign()

  useEffect(() => {
    const origin = window.location.origin
    const params = new URLSearchParams(window.location.search)
    params.delete('design')
    if (lang === 'fr') params.delete('lang')
    else params.set('lang', lang)
    const query = params.toString()
    const canonical = `${origin}${window.location.pathname}${query ? `?${query}` : ''}`
    const imageUrl = absoluteUrl(image)

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'author', content.profile[lang].name)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertMeta('name', 'theme-color', '#fffdf0')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:site_name', settings.siteTitle)
    upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical
  }, [title, description, image, lang, settings.siteTitle])

  useEffect(() => {
    const profile = content.profile[lang]
    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: title,
      url: window.location.origin,
      description: description,
      inLanguage: lang === 'fr' ? 'fr-FR' : 'en-US',
      author: {
        '@type': 'Person',
        name: profile.name,
      },
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'website-jsonld'
    script.textContent = JSON.stringify(websiteSchema)
    // Remove previous
    document.getElementById('website-jsonld')?.remove()
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [title, description, content, lang])

  useEffect(() => {
    if (!person) return
    const profile = content.profile[lang]
    const skills = content.skills[lang]
    const certifications = content.certifications[lang]
    const socials = profile.socials

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: profile.bio,
      url: window.location.origin,
      image: absoluteUrl(profile.avatarUrl),
      email: socials.email ? `mailto:${socials.email}` : undefined,
      telephone: profile.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: profile.location.split(',')[0]?.trim() || 'Niamey',
        addressCountry: 'NE',
      },
      sameAs: [socials.github, socials.linkedin].filter(
        (value): value is string => typeof value === 'string' && value.length > 0,
      ),
      knowsAbout: skills.map((skill) => skill.name),
      hasCredential: certifications.map((certification) => ({
        '@type': 'EducationalOccupationalCredential',
        name: certification.title,
        credentialCategory: 'certificate',
        recognizedBy: {
          '@type': 'Organization',
          name: certification.issuer,
        },
        url: certification.url,
      })),
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'person-jsonld'
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [person, content, lang])

  return null
}
