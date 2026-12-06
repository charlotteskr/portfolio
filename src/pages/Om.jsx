import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useT } from '../i18n/LanguageProvider';

// Erstatter den gamle kontaktsiden. E-post og LinkedIn ligger nå i footeren,
// så denne siden handler bare om hvem som står bak.
export default function Om() {
  const t = useT();

  useDocumentTitle(t('Om — Charlotte Skråmestø', 'About — Charlotte Skråmestø'));

  return (
    <main>
      <h1 className="hero-name">{t('om', 'about')}</h1>

      <section className="about">
        <div className="about-text">
          <h2 className="about-role">
            {t(
              'interaksjonsdesigner | kjønnsviter',
              'interaction designer | gender studies scholar'
            )}
          </h2>
          <p className="about-place">{t('Oslo, Norge', 'Oslo, Norway')}</p>

          <p className="about-line">
            {t(
              'Opptatt av helhetlige tjeneste- og systemperspektiv som utretter en forskjell!',
              'Driven by holistic service and systems thinking that actually makes a difference!'
            )}
          </p>
          <p className="about-line">
            {t(
              'Motiveres av nysgjerrighet og læringslyst.',
              'Motivated by curiosity and an appetite for learning.'
            )}
          </p>
        </div>

        <div className="about-portrait">
          <img
            src="/bilder/charlotte.webp"
            alt="Charlotte Skråmestø"
            width={1400}
            height={933}
          />
        </div>
      </section>
    </main>
  );
}
