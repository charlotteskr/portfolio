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

      {/* Kolofon. Siden er en arbeidsprøve i seg selv, så det er verdt å si
          hvordan den er laget. */}
      <section className="colophon">
        <h2 className="colophon-title">{t('hvordan siden er bygget', 'how this site is built')}</h2>

        <dl className="colophon-specs">
          <div>
            <dt>{t('Metode', 'Method')}</dt>
            <dd>
              {t(
                'Vibekodet med Claude Code i terminalen, mot filene i repoet. Den er koblet til nettleseren og sjekker endringene selv. Jeg går gjennom koden og committer.',
                'Vibe-coded with Claude Code in the terminal, working on the files in the repo. It is connected to the browser and checks its own changes. I review the code and commit.'
              )}
            </dd>
          </div>
          <div>
            <dt>{t('Kode', 'Code')}</dt>
            <dd>
              {t(
                'React og Vite, med React Router for rutene. Lite kode er lånt utenfra. All CSS er skrevet for hånd, uten rammeverk eller ferdige komponenter.',
                'React and Vite, with React Router for the routes. Little code is borrowed from elsewhere. Every style is written by hand, with no framework or ready-made components.'
              )}
            </dd>
          </div>
          <div>
            <dt>{t('Drift', 'Hosting')}</dt>
            <dd>
              {t(
                'Hostet på Vercel. Hver push til main bygger og publiserer automatisk. Koden ligger åpent på GitHub.',
                'Hosted on Vercel. Every push to main builds and publishes automatically. The source is public on GitHub.'
              )}
            </dd>
          </div>
          <div>
            <dt>{t('Tilgjengelighet', 'Accessibility')}</dt>
            <dd>
              {t(
                'Liten tekst har minst 4,5:1 i kontrast. Lenker og knapper er minst 44 × 44 px. Forstørrede bilder lukkes med Escape. Følger systeminnstillingen for redusert bevegelse.',
                'Small text has at least 4.5:1 contrast. Links and buttons are at least 44 × 44 px. Enlarged images close with Escape. Follows the system setting for reduced motion.'
              )}
            </dd>
          </div>
          <div>
            <dt>{t('Oppsett', 'Layout')}</dt>
            <dd>
              {t(
                'Mobile first, med de samme fem bruddpunktene i alle stilarkene. Bildene oppgir høyde og bredde, så siden ikke hopper mens de laster.',
                'Mobile first, with the same five breakpoints in every stylesheet. Images declare their height and width, so the page does not jump while they load.'
              )}
            </dd>
          </div>
          <div>
            <dt>{t('Språk', 'Languages')}</dt>
            <dd>
              {t(
                'Norsk og engelsk. Oversettelsen står ved siden av originalen i koden, så de to versjonene ikke kommer i utakt.',
                'Norwegian and English. The translation sits next to the original in the code, so the two versions do not drift apart.'
              )}
            </dd>
          </div>
        </dl>

        <a
          className="colophon-link"
          href="https://github.com/charlotteskr/portfolio"
          target="_blank"
          rel="noopener"
        >
          {t('Se koden på GitHub', 'See the code on GitHub')}
          <span aria-hidden="true">↗</span>
        </a>
      </section>

    </main>
  );
}
