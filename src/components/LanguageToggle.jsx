import { Icon } from './Icon';
import { LANGUAGES, useLanguage } from '../i18n/LanguageProvider';

// Språkvalget står i nav-en på alle sider. To knapper framfor én bryter:
// da er begge språkene synlige, og det er alltid tydelig hvilket som er valgt
// — en enkelt bryter krever at man gjetter hva den bytter til.
const LABELS = {
  no: { short: 'no', full: 'Norsk' },
  en: { short: 'en', full: 'English' },
};

export default function LanguageToggle({ className = '' }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`lang-switch${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={t('Velg språk', 'Choose language')}
    >
      {/* Globusen sier at dette er språkvalg før man rekker å lese kodene.
          Den er rent dekorativ — aria-label på gruppa sier det samme til
          skjermlesere, og Icon setter aria-hidden selv. */}
      <Icon name="globe" />

      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-option${code === lang ? ' active' : ''}`}
          // lang på knappen gjør at «English» leses på engelsk også når
          // resten av siden er norsk.
          lang={code === 'no' ? 'nb' : 'en'}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          <span aria-hidden="true">{LABELS[code].short}</span>
          {/* Skjermlesere får hele språknavnet; i flaten holder koden. */}
          <span className="visually-hidden">{LABELS[code].full}</span>
        </button>
      ))}
    </div>
  );
}
