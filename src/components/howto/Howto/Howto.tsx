import { useLang } from '@/contexts/LangContext'
import type { TranslationKey } from '@/i18n/config'
import Section from '@/components/ui/Section/Section'
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading'
import './Howto.css'

interface Feature {
  asset: string
  titleKey: TranslationKey
  descKey: TranslationKey
  altKey: TranslationKey
}

const FEATURES: Feature[] = [
  { asset: 'photo', titleKey: 'how_photo_t', descKey: 'how_photo_p', altKey: 'how_photo_alt' },
  { asset: 'glyphs', titleKey: 'how_glyphs_t', descKey: 'how_glyphs_p', altKey: 'how_glyphs_alt' },
  { asset: 'edit', titleKey: 'how_edit_t', descKey: 'how_edit_p', altKey: 'how_edit_alt' },
  { asset: 'install', titleKey: 'how_install_t', descKey: 'how_install_p', altKey: 'how_install_alt' },
]

export default function Howto() {
  const { t } = useLang()
  return (
    <Section id="howto" tabIndex={-1}>
      <SectionHeading label={t('how_label')} title={t('how_title')} sub={t('how_sub')} />
      <div className="stories">
        {FEATURES.map((feature) => (
          <figure className="story" key={feature.asset}>
            <div className="frame">
              <img
                src={`/assets/app-feature-${feature.asset}.webp`}
                alt={t(feature.altKey)}
                loading="lazy"
                decoding="async"
                width={828}
                height={1792}
              />
            </div>
            <figcaption className="body">
              <h3>{t(feature.titleKey)}</h3>
              <p>{t(feature.descKey)}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
