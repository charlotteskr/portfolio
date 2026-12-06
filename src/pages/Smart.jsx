import { Fragment, useCallback, useMemo, useState } from 'react';
import { smartData } from '../data/smart';
import { Icon } from '../components/Icon';
import { useT } from '../i18n/LanguageProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLightbox } from '../hooks/useLightbox';
import { usePageClass } from '../hooks/usePageClass';
import { useReveal } from '../hooks/useReveal';

// Samme trappevise innanimering som på Mjøspromenaden: forsinkelsen følger
// posisjonen i lista, så kortene kommer inn etter hverandre.
function revealClass(index, cycle) {
  const step = index % cycle;
  return step === 0 ? 'reveal' : `reveal reveal-delay-${step}`;
}

export default function Smart() {
  const t = useT();
  const {
    brandColorGroups,
    brandIllustrations,
    brandLogos,
    brandType,
    competitors,
    controllers,
    findings,
    heroMeta,
    insights,
    moscow,
    myContribution,
    physical,
    posters,
    processPhases,
    team,
    walkthrough,
  } = useMemo(() => smartData(t), [t]);

  useDocumentTitle('smArt — Charlotte Skråmestø');
  usePageClass('case-smart');
  useReveal();

  const [activePhase, setActivePhase] = useState(0);
  const [zoomed, setZoomed] = useState(null);

  const phase = processPhases[activePhase];

  // Escape, scrollås og fokushåndtering ligger i useLightbox — se hooken.
  // Klikk i overlegget håndteres på elementet selv.
  const closeLightbox = useCallback(() => setZoomed(null), []);
  const lightboxRef = useLightbox(Boolean(zoomed), closeLightbox);

  return (
    <main className="sm-page">
      {/* HERO */}
      <section className="sm-hero">
        <div className="sm-hero-inner">
          <p className="sm-hero-tag">
            {t('Prosjekt — Interaksjonsdesign / UX', 'Project — Interaction design / UX')}
          </p>
          <h1 className="sm-hero-title">
            smArt
            <em>{t('en interaktiv AI-kunstutstilling', 'an interactive AI art exhibition')}</em>
          </h1>
          <p className="sm-hero-desc">
            {t(
              'For noen kan et museumsbesøk oppleves som kjedelig. smArt lar publikum ta del i selve kunstproduksjonen: du velger en kunststil, utstillingen tar et bilde av deg, og AI-en gjør deg om til et unikt kunstverk.',
              'For some people a trip to the museum is simply boring. smArt lets the audience take part in making the art: you pick an art style, the exhibition takes your photo, and the AI turns you into a one-off artwork.'
            )}
          </p>
        </div>
        <div className="sm-hero-meta">
          {heroMeta.map((item) => (
            <div className="sm-meta-item" key={item.label}>
              <span className="sm-meta-label">{item.label}</span>
              <span className="sm-meta-value">{item.value}</span>
            </div>
          ))}
        </div>
        <a href="#losning" className="sm-hero-cta">
          {t('Se løsningen', 'See the solution')}
          <span>↓</span>
        </a>
      </section>

      {/* PROBLEMSTILLING */}
      <section className="sm-problem">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">{t('Problemstilling', 'Problem statement')}</span>
        </div>
        <div className="sm-problem-grid">
          <div>
            <h2 className="sm-title reveal">
              {t('Hvordan gjøre kunst engasjerende?', 'How do you make art engaging?')}
            </h2>
          </div>
          <div>
            <p className="sm-body reveal">
              {t(
                'Hvordan kan vi gjøre kunstutstillinger interaktive og engasjerende, slik at de skaper et personlig og varig inntrykk hos unge voksne?',
                'How might we make art exhibitions interactive and engaging, so that they leave a personal and lasting impression on young adults?'
              )}
            </p>
            <p className="sm-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
              {t(
                'smArt var et gruppeprosjekt med seks personer. Mitt bidrag lå på UX-siden — innsiktsarbeid, konkurrentanalyse, prioritering av krav, wireframes og den visuelle identiteten.',
                'smArt was a group project with six people. My contribution was on the UX side — research, competitor analysis, prioritising requirements, wireframes and the visual identity.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="sm-team tinted">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">{t('Team', 'Team')}</span>
        </div>
        <h2 className="sm-title reveal">{t('Hvem gjorde hva', 'Who did what')}</h2>
        <p className="sm-body reveal">
          {t(
            'smArt ble utviklet av seks studenter — tre fra interaksjonsdesign og tre fra programvareutvikling.',
            'smArt was built by six students — three from interaction design and three from software engineering.'
          )}
        </p>

        <div className="sm-me reveal">
          <div className="sm-me-head">
            <span className="sm-me-name">Charlotte Skråmestø</span>
            <span className="sm-me-role">{t('UX-design', 'UX design')}</span>
          </div>
          {myContribution.map((paragraph) => (
            <p className="sm-me-text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <h3 className="sm-team-heading reveal">{t('Resten av teamet', 'The rest of the team')}</h3>
        <div className="sm-team-grid reveal">
          {team.map((member) => (
            <div className="sm-team-member" key={member.name}>
              <span className="sm-team-name">{member.name}</span>
              <span className="sm-team-role">{member.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROSESS */}
      <section className="sm-process sand">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">Double Diamond</span>
        </div>
        <h2 className="sm-title reveal">{t('Prosessen', 'The process')}</h2>
        <p className="sm-body reveal">
          {t(
            'Klikk på en fase for å se hva vi gjorde i den.',
            'Select a phase to see what we did in it.'
          )}
        </p>

        <div className="sm-process-track reveal">
          {processPhases.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={`sm-step${index === activePhase ? ' active' : ''}`}
              style={{ '--accent-color': item.accent }}
              onClick={() => setActivePhase(index)}
              aria-pressed={index === activePhase}
            >
              <div className="sm-step-node">{String(index + 1).padStart(2, '0')}</div>
              <div className="sm-step-label">{item.title}</div>
            </button>
          ))}
        </div>

        <div className="sm-process-panel reveal" style={{ '--accent-color': phase.accent }}>
          <div className="sm-panel-tag">{phase.tag}</div>
          <div className="sm-panel-title">{phase.title}</div>
          <p className="sm-panel-desc">{phase.desc}</p>
          <div className="sm-pills">
            {phase.methods.map((method) => (
              <span key={method}>{method}</span>
            ))}
          </div>
        </div>
      </section>

      {/* INNSIKT */}
      <section className="sm-research tinted">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">Discover</span>
        </div>
        <h2 className="sm-title reveal">
          {t('Slik samlet vi innsikt', 'How we gathered insight')}
        </h2>
        <p className="sm-body reveal">
          {t(
            'For å forstå brukerens perspektiv og behov var det avgjørende å gjøre grundig research og bygge empati med brukeren gjennom flere metoder.',
            'To understand the user perspective and their needs, it was essential to do thorough research and build empathy through several different methods.'
          )}
        </p>

        <div className="sm-insights-grid">
          {insights.map((item, index) => (
            <div className={`sm-insight-card ${revealClass(index, 3)}`} key={item.title}>
              {/* color styrer streken i ikonet, som tegnes i currentColor. */}
              <div
                className="sm-insight-icon"
                style={{
                  background: `color-mix(in srgb, ${item.color} 22%, transparent)`,
                  color: item.color,
                }}
              >
                <Icon name={item.icon} />
              </div>
              <div className="sm-insight-title">{item.title}</div>
              <p className="sm-insight-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOVEDFUNN */}
      <section className="sm-findings">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">{t('Hovedfunn', 'Key findings')}</span>
        </div>
        <h2 className="sm-title reveal">{t('Hva vi oppdaget', 'What we found')}</h2>
        <div className="sm-findings-grid">
          {findings.map((item, index) => (
            <div className={`sm-finding ${revealClass(index, 4)}`} key={item.label}>
              <span className="sm-finding-label">{item.label}</span>
              <div className="sm-finding-title">{item.title}</div>
              <p className="sm-finding-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KONKURRENTANALYSE */}
      <section className="sm-market tinted">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">Define</span>
        </div>
        <h2 className="sm-title reveal">{t('Hva finnes fra før?', 'What already exists?')}</h2>
        <p className="sm-body reveal">
          {t(
            'Vi kartla tre eksisterende løsninger for å forstå hvor smArt skilte seg fra det som allerede var på markedet. Et gjennomgående mønster: løsningene er morsomme, men lærer deg lite om selve kunsten.',
            'We mapped three existing solutions to work out where smArt differed from what was already on the market. One pattern ran through all of them: they are fun, but they teach you very little about the art itself.'
          )}
        </p>

        <div className="sm-competitors">
          {competitors.map((item, index) => (
            <div className={`sm-competitor ${revealClass(index, 3)}`} key={item.name}>
              <div className="sm-competitor-kind">{item.kind}</div>
              <div className="sm-competitor-name">{item.name}</div>
              <p className="sm-competitor-value">{item.value}</p>
              <div className="sm-proscons">
                <div>
                  <div className="sm-proscons-title pro">{t('Fordeler', 'Pros')}</div>
                  <ul className="pro-list">
                    {item.pros.map((pro) => (
                      <li key={pro}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="sm-proscons-title con">{t('Ulemper', 'Cons')}</div>
                  <ul className="con-list">
                    {item.cons.map((con) => (
                      <li key={con}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRIORITERING */}
      <section className="sm-requirements">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">Develop</span>
        </div>
        <h2 className="sm-title reveal">
          {t('Prioritering og valg', 'Prioritising and deciding')}
        </h2>
        <p className="sm-body reveal">
          {t(
            'Med MoSCoW-metoden sorterte vi kravene fra viktigst til minst viktig, slik at utviklingsteamet visste hva som måtte på plass først.',
            'Using the MoSCoW method we sorted the requirements from most to least important, so the development team knew what had to be in place first.'
          )}
        </p>

        <div className="sm-moscow">
          {moscow.map((group, index) => (
            <div
              className={`sm-moscow-col ${group.variant} ${revealClass(index, 4)}`}
              key={group.level}
            >
              <div className="sm-moscow-level">{group.level}</div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="sm-title reveal" style={{ fontSize: '1.6rem', marginTop: '4rem' }}>
          {t(
            'Hvordan skal brukeren styre utstillingen?',
            'How should people control the exhibition?'
          )}
        </h3>
        <p className="sm-body reveal">
          {t(
            'Fem alternativer ble vurdert opp mot hverandre, med universell utforming og installasjonsbehov som de tyngste kriteriene. Løsningen som ble bygget, endte på en berøringsbasert kontroller: en telefon i et eget stativ, med enkle piltaster på skjermen.',
            'Five options were weighed against each other, with accessibility and installation requirements as the heaviest criteria. What we ended up building was a touch-based controller: a phone in its own stand, with simple arrow keys on screen.'
          )}
        </p>

        <div className="sm-controllers">
          {controllers.map((item, index) => (
            <div
              className={`sm-controller${item.chosen ? ' chosen' : ''} ${revealClass(index, 3)}`}
              key={item.name}
            >
              <div className="sm-controller-name">
                {item.name}
                {item.chosen && <span className="sm-chosen-flag">{t('Valgt', 'Chosen')}</span>}
              </div>
              <div className="sm-proscons">
                <div>
                  <div className="sm-proscons-title pro">{t('Fordeler', 'Pros')}</div>
                  <ul className="pro-list">
                    {item.pros.map((pro) => (
                      <li key={pro}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="sm-proscons-title con">{t('Ulemper', 'Cons')}</div>
                  <ul className="con-list">
                    {item.cons.map((con) => (
                      <li key={con}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VISUELL IDENTITET */}
      <section className="sm-identity tinted">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">{t('Visuell identitet', 'Visual identity')}</span>
        </div>
        <h2 className="sm-title reveal">
          {t('Nøytralt uttrykk, organiske former', 'A neutral look, organic shapes')}
        </h2>
        <p className="sm-body reveal">
          {t(
            'Den visuelle identiteten bygger på en nøytral palett og organiske former, inspirert av tradisjonelle museer. smArt skulle kunne tilpasse seg alt fra klassiske museer til mer ekspressive installasjoner.',
            'The visual identity is built on a neutral palette and organic shapes, drawing on traditional museums. smArt had to be able to sit just as well in a classical museum as in a more expressive installation.'
          )}
        </p>

        <h3 className="sm-title sm-subtitle reveal">{t('Logo', 'Logo')}</h3>

        <div className="sm-logos">
          {brandLogos.map((logo, index) => (
            <figure className={`sm-logo ${revealClass(index, 2)}`} key={logo.name}>
              <div className="sm-logo-flate">
                <img
                  src={logo.image}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="sm-logo-name">{logo.name}</span>
                <p className="sm-logo-desc">{logo.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="sm-title sm-subtitle reveal">{t('Farge', 'Colour')}</h3>
        <p className="sm-body reveal">
          {t(
            'Paletten tar utgangspunkt i varme, innbydende og nedtonede farger. Hover state-fargene vises når musepekeren holdes over de ulike kunststilene på hjemsiden, og de går igjen i plakaten.',
            'The palette starts from warm, inviting, muted colours. The hover-state colours appear when you point at the different art styles on the start screen, and they come back in the poster.'
          )}
        </p>

        {brandColorGroups.map((group) => (
          <div className="sm-swatch-group reveal" key={group.title}>
            <h3 className="sm-swatch-group-title">{group.title}</h3>
            <div className="sm-swatches">
              {group.colors.map((color) => (
                <div className="sm-swatch" key={color.hex}>
                  <div
                    className="sm-swatch-chip"
                    style={{ background: color.hex, borderColor: color.border }}
                  />
                  <div className="sm-swatch-name">{color.name}</div>
                  <div className="sm-swatch-hex">{color.hex}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h3 className="sm-title sm-subtitle reveal">{t('Typografi', 'Typography')}</h3>
        <p className="sm-body reveal">
          {t(
            'Alle tre fontene er tilgjengelige fra Google Fonts.',
            'All three typefaces are available from Google Fonts.'
          )}
        </p>

        <ul className="sm-type-list reveal">
          {brandType.map((item) => (
            <li key={item.role}>
              <span className="sm-type-role">{item.role}</span>
              <span className="sm-type-font" style={{ fontFamily: item.stack }}>
                {item.font}
              </span>
              <span className="sm-type-weight">{item.weight}</span>
              <p className="sm-type-desc">{item.desc}</p>
            </li>
          ))}
        </ul>

        <h3 className="sm-title sm-subtitle reveal">{t('Illustrasjoner', 'Illustrations')}</h3>
        <p className="sm-body reveal">
          {t(
            'Fire illustrasjoner tegnet i Illustrator. De går igjen på sidene for hver kunststil, der tre av dem står som kjennetegnene ved stilen.',
            'Four illustrations drawn in Illustrator. They recur on the page for each art style, where three of them stand for the characteristics of that style.'
          )}
        </p>

        <div className="sm-illus">
          {brandIllustrations.map((item, index) => (
            <figure className={`sm-illus-card ${revealClass(index, 4)}`} key={item.name}>
              <div className="sm-illus-flate">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <figcaption>
                <span className="sm-illus-name">{item.name}</span>
                <p className="sm-illus-desc">{item.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* LØSNING */}
      <section className="sm-solution" id="losning">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">Deliver</span>
        </div>
        <h2 className="sm-title reveal">
          {t('Den ferdige utstillingen', 'The finished exhibition')}
        </h2>
        <p className="sm-body reveal">
          {t(
            'smArt er en interaktiv kunstutstilling der du lager unike kunstverk ved hjelp av kunstig intelligens. Utstillingen genererer bilder ut fra utseendet ditt og kunststilen du velger — et digitalt verk som blander teknologiens skaperkraft med din egen identitet.',
            'smArt is an interactive art exhibition where you make one-off artworks with the help of artificial intelligence. It generates images from how you look and the art style you pick — a digital work that blends the creative power of the technology with your own identity.'
          )}
        </p>
        <p className="sm-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
          {t(
            'Gjennom Web of Things (WoT) snakker enhetene sammen. Du navigerer med en kontroller, et webkamera fanger ansiktet ditt, og på skjermen ser du kunstverket bli til. Du er både kunstneren og motivet.',
            'The devices talk to each other through Web of Things (WoT). You navigate with a controller, a webcam captures your face, and on the screen you watch the artwork take shape. You are both the artist and the subject.'
          )}
        </p>

        <h3 className="sm-title reveal" style={{ fontSize: '1.6rem', marginTop: '4rem' }}>
          {t('Det brukeren møter i rommet', 'What you meet in the room')}
        </h3>
        <p className="sm-body reveal">
          {t(
            'Utstillingen er like mye et fysisk oppsett som et grensesnitt.',
            'The exhibition is as much a physical setup as it is an interface.'
          )}
        </p>

        <div className="sm-physical">
          {physical.map((item, index) => (
            <figure className={`sm-physical-card ${revealClass(index, 2)}`} key={item.title}>
              <div className="sm-physical-flate">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span className="sm-physical-title">{item.title}</span>
                <p className="sm-physical-desc">{item.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="sm-title reveal" style={{ fontSize: '1.6rem', marginTop: '4rem' }}>
          {t('Slik klikker brukeren seg gjennom', 'How you click your way through')}
        </h3>
        <p className="sm-body reveal">
          {t(
            'Seks skjermer fra den ferdige prototypen, koblet sammen i den rekkefølgen brukeren møter dem. Klikk på en skjerm for å se den i full størrelse.',
            'Six screens from the finished prototype, linked up in the order you meet them. Click a screen to see it full size.'
          )}
        </p>

        <div className="sm-map">
          {walkthrough.map((item, index) => (
            <Fragment key={item.title}>
              <figure className={`sm-map-card ${index % 2 === 0 ? 'left' : 'right'} reveal`}>
                <button
                  type="button"
                  className="sm-map-shot"
                  onClick={() => setZoomed({ image: item.image, alt: item.alt })}
                  aria-label={t(
                    `Åpne «${item.title}» i full størrelse`,
                    `Open “${item.title}” at full size`
                  )}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                  />
                </button>
                <figcaption className="sm-map-caption">
                  <span className="sm-map-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="sm-map-title">{item.title}</span>
                  <p className="sm-map-desc">{item.desc}</p>
                </figcaption>
              </figure>

              {item.trigger && (
                <div
                  className={`sm-map-link ${index % 2 === 0 ? 'to-right' : 'to-left'} reveal`}
                >
                  <span className="sm-map-trigger">{item.trigger}</span>
                  <i className="sm-map-arrow" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {/* PLAKATER */}
      <section className="sm-posters">
        <div className="sm-eyebrow reveal">
          <div className="sm-eyebrow-dot" />
          <span className="sm-eyebrow-text">{t('Plakater', 'Posters')}</span>
        </div>
        <h2 className="sm-title reveal">
          {t('To plakater til utstillingen', 'Two posters for the exhibition')}
        </h2>
        <p className="sm-body reveal">
          {t(
            'Som en del av utstillingen utformet vi to plakater: en teknisk plakat som dokumenterer løsningen, og en visuell plakat som forklarer opplevelsen. Klikk på en plakat for å se den i full størrelse.',
            'As part of the exhibition we designed two posters: a technical one documenting the solution, and a visual one explaining the experience. Click a poster to see it full size.'
          )}
        </p>

        <div className="sm-poster-grid">
          {posters.map((poster, index) => (
            <figure className={`sm-poster ${revealClass(index, 2)}`} key={poster.image}>
              <button
                type="button"
                className="sm-poster-shot"
                onClick={() => setZoomed({ image: poster.image, alt: poster.alt })}
                aria-label={t(
                  `Åpne «${poster.title}» i full størrelse`,
                  `Open “${poster.title}” at full size`
                )}
              >
                <img
                  src={poster.image}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  loading="lazy"
                />
              </button>
              <figcaption>
                <span className="sm-poster-title">{poster.title}</span>
                <p className="sm-poster-desc">{poster.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Felles lightbox for prototypeskjermene, flytdiagrammet og plakatene. */}
      {zoomed && (
        <div
          ref={lightboxRef}
          className="sm-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="sm-lightbox-close"
            aria-label={t('Lukk', 'Close')}
            onClick={closeLightbox}
          >
            ×
          </button>
          <img className="sm-lightbox-img" src={zoomed.image} alt={zoomed.alt} />
        </div>
      )}
    </main>
  );
}
