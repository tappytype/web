import { Head } from 'vite-react-ssg'
import { useLang } from '@/contexts/LangContext'
import { LINKS, SITE } from '@/lib/constants/links'

interface SeoProps {
  // 현재 페이지의 ko/en 경로 쌍 (canonical·hreflang 생성용)
  path: { ko: string; en: string }
}

export default function Seo({ path }: SeoProps) {
  const { lang, t } = useLang()
  const canonical = SITE.origin + path[lang]
  const koUrl = SITE.origin + path.ko
  const enUrl = SITE.origin + path.en
  const locale = lang === 'ko' ? 'ko_KR' : 'en_US'

  const brand = { name: 'TappyType', alternateName: '태피타입' }
  const website = {
    '@type': 'WebSite',
    '@id': SITE.origin + '/#website',
    url: SITE.origin + '/',
    ...brand,
    inLanguage: ['ko', 'en'],
    about: { '@id': SITE.origin + '/#app' },
  }
  const app = {
    '@type': 'SoftwareApplication',
    '@id': SITE.origin + '/#app',
    ...brand,
    description: t('seo_desc'),
    applicationCategory: 'DesignApplication',
    operatingSystem: 'iOS, iPadOS',
    url: canonical,
    image: SITE.ogImage,
    screenshot: [SITE.origin + '/assets/shot-main.png', SITE.origin + '/assets/shot-onboarding.png'],
    inLanguage: ['ko', 'en'],
    downloadUrl: LINKS.appStore,
    sameAs: [LINKS.appStore, LINKS.instagram],
    isAccessibleForFree: true,
    featureList: [
      'Handwriting photo import',
      'AI fill for 2,350 Hangul syllables',
      'Manual character editor for 11,172 Hangul syllables',
      'Font preview',
      'Light, regular, and bold TTF export (in-app purchase)',
    ],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: {
      '@type': 'Organization',
      name: 'TappyType',
      url: SITE.origin + '/',
      sameAs: ['https://www.instagram.com/tappytype/'],
    },
  }

  return (
    <Head>
      <html lang={lang} />
      {/* charset은 가장 먼저 — react-helmet이 정적 <meta charset>을 1024바이트 밖으로 밀어내
          Lighthouse Best Practices의 charset 검사가 실패하던 문제를 해결한다. */}
      <meta charSet="utf-8" />
      <title>{t('seo_title')}</title>
      <meta name="description" content={t('seo_desc')} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="ko" href={koUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={koUrl} />

      <meta property="og:site_name" content={brand.name} />
      <meta property="og:title" content={t('og_title')} />
      <meta property="og:description" content={t('og_desc')} />
      <meta property="og:image" content={SITE.ogImage} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={t('og_alt')} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={locale} />
      <meta
        property="og:locale:alternate"
        content={lang === 'ko' ? 'en_US' : 'ko_KR'}
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t('og_title')} />
      <meta name="twitter:description" content={t('og_desc')} />
      <meta name="twitter:image" content={SITE.ogImage} />
      <meta name="twitter:image:alt" content={t('og_alt')} />

      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': [website, app] })}</script>
    </Head>
  )
}
