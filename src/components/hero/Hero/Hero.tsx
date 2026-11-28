import { useLang } from '@/contexts/LangContext'
import AppStoreBadge from '@/components/ui/AppStoreBadge/AppStoreBadge'
import Tester from '@/components/tester/Tester/Tester'
import './Hero.css'

export default function Hero() {
  const { t } = useLang()
  return (
    <header className="hero">
      <div className="hero-copy">
        <p className="brand-intro">{t('brand_intro')}</p>
        <span className="eyebrow">✦ {t('badge')}</span>
        <h1 className="hero-headline">
          <span className="hero-headline-first">
            {t('hero_h1a_pre')}
            <span className="hw mark">{t('hero_h1a_hl')}</span>
            {t('hero_h1a_post')}
          </span>
          <span className="hero-headline-second">
            {t('hero_h1b_pre')}
            <span className="mark">{t('hero_h1b_hl')}</span>
            {t('hero_h1b_post')}
          </span>
        </h1>
        <p className="sub">{t('hero_sub')}</p>

        <div className="hero-cta">
          <AppStoreBadge />
          <a className="demo-link" href="#demo">
            ▶ {t('cta_demo')}
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <Tester />
      </div>
      <a className="gallery-jump" href="#howto">
        <img
          className="gallery-jump-mascot"
          src="/assets/hero-tappy-icon.webp"
          alt=""
          width={320}
          height={320}
        />
        <span className="gallery-jump-label-desktop">{t('how_label')}</span>
        <span className="gallery-jump-label-mobile">{t('how_title')}</span>
        <span aria-hidden="true">↓</span>
      </a>
    </header>
  )
}
