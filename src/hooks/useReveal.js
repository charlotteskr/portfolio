import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';

// Legger .visible på alle .reveal-elementer når de scrolles inn i viewet.
// Kjøres per side, siden elementene byttes ut ved navigering.
export function useReveal() {
  // Språkbytte bytter ut tekstnodene — og flere av kortene har oversatt tekst
  // som React-key, så de monteres på nytt og mister .visible. Uten lang i
  // avhengighetene ble de nye elementene aldri observert, og alt som alt var
  // avslørt ble liggende usynlig på opacity 0.
  const { lang } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
}
