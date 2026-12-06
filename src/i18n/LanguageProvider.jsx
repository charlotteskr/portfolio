import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Siden finnes på norsk og engelsk. Norsk er kildespråket — all tekst er
// skrevet på norsk først og oversatt ved siden av, med t('norsk', 'english').
// Det holder bilder, farger, tall og struktur på ett sted, og gjør at en
// oversettelse alltid står rett ved originalen sin.
export const LANGUAGES = ['no', 'en'];

const STORAGE_KEY = 'lang';

// Egen tekst til <html lang>, så skjermlesere bytter stemme med siden.
const HTML_LANG = { no: 'nb', en: 'en' };

// Har brukeren valgt før, gjelder valget. Ellers: norsk til alle som har
// norsk i nettleserens språkliste, engelsk til resten.
function initialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(stored)) return stored;
  } catch {
    // Privat nettlesing kan nekte tilgang til localStorage. Da faller vi
    // tilbake på språklista i stedet for å krasje.
  }

  const preferred = navigator.languages ?? [navigator.language ?? ''];
  return preferred.some((tag) => /^(no|nb|nn)\b/i.test(tag)) ? 'no' : 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Se initialLanguage: valget gjelder da bare for denne økta.
    }
  }, [lang]);

  // Stabil per språk, slik at sidene kan bygge datasettene sine i en useMemo
  // på [t] og bare regne dem om når språket faktisk endres.
  const t = useCallback((no, en) => (lang === 'en' ? en : no), [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage må brukes innenfor en LanguageProvider');
  return value;
}

// Snarvei for det vanligste tilfellet: komponenter som bare skal ha teksten.
export function useT() {
  return useLanguage().t;
}
