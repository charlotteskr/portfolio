import { useCallback, useMemo, useState } from 'react';
import { mjospromenadenData } from '../data/mjospromenaden';
import { Icon } from '../components/Icon';
import { useT } from '../i18n/LanguageProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLightbox } from '../hooks/useLightbox';
import { usePageClass } from '../hooks/usePageClass';
import { useReveal } from '../hooks/useReveal';

// De originale kortene syklet gjennom reveal-delay-1..3 for å gi en trappevis
// innanimering; denne regner ut samme klasse ut fra posisjonen i lista.
function revealClass(index, cycle) {
  const step = index % cycle;
  return step === 0 ? 'reveal' : `reveal reveal-delay-${step}`;
}

export default function Mjospromenaden() {
  const t = useT();
  const { findings, heroMeta, insights, personas, processPhases, protoComponents, team } = useMemo(
    () => mjospromenadenData(t),
    [t]
  );

  useDocumentTitle('Mjøspromenaden — Charlotte Skråmestø');
  usePageClass('case-mjos');
  useReveal();

  const [activePhase, setActivePhase] = useState(0);
  const [activeProto, setActiveProto] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const phase = processPhases[activePhase];
  const proto = protoComponents[activeProto];

  // Escape, scrollås og fokushåndtering ligger i useLightbox — se hooken.
  // Den deles med de tre andre case-sidene.
  const closeLightbox = useCallback(() => setZoomed(false), []);
  const lightboxRef = useLightbox(zoomed, closeLightbox);

  return (
    <main className="mjos-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-tag">
            {t('Prosjekt — Tjenestedesign / UX', 'Project — Service design / UX')}
          </p>
          <h1 className="hero-title">
            {/* Egen span rundt ordet: det skal aldri brytes midt i. */}
            <span className="hero-title-word">Mjøspromenaden</span>
            <em>{t('en blågrønn byoase', 'a blue-green urban oasis')}</em>
          </h1>
          <p className="hero-desc">
            {t(
              'Utredning av informasjon om Mjøspromenaden og forslag til hvordan informasjonen skal kommuniseres til studenttilflyttere i Gjøvik kommune.',
              'A study of the information available about Mjøspromenaden, and a proposal for how that information should be communicated to students moving to Gjøvik.'
            )}
          </p>
        </div>
        <div className="hero-meta">
          {heroMeta.map((item) => (
            <div className="meta-item" key={item.label}>
              <span className="meta-label">{item.label}</span>
              <span className="meta-value">{item.value}</span>
            </div>
          ))}
        </div>
        <a href="#prototype" className="scroll-hint-btn">
          {t('Se løsning & prototype', 'See the solution & prototype')}
          <span className="scroll-hint-arrow">↓</span>
        </a>
      </section>

      {/* PROBLEM */}
      <section className="problem-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--coral)' }}></div>
          <span className="eyebrow-text">{t('Problemstilling', 'Problem statement')}</span>
        </div>
        <div className="problem-grid">
          <div>
            <h2 className="section-title reveal">
              {t('Hvilke barrierer eksisterer?', 'What barriers are in the way?')}
            </h2>
          </div>
          <div>
            <p className="section-body reveal">
              {t(
                'Hvilke barrierer eksisterer for at studenttilflyttere skal få tilstrekkelig informasjon om Mjøspromenaden, og hvilke tiltak kan iverksettes for å gjøre det lettere å finne frem til og oppsøke Mjøspromenaden?',
                'What is stopping students who move to Gjøvik from getting enough information about Mjøspromenaden, and what could be done to make the promenade easier to find and visit?'
              )}
            </p>
            <p className="section-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
              {t(
                'Mitt bidrag var gjennom ulike metoder for innsiktsinnsamling, analyse, idéutvikling, semi-prototyping og testing — presentert som en rekke anbefalinger og idéer med mål om å redusere forvirring, øke bevisstheten om området og fremme Mjøspromenaden som et mer attraktivt sted.',
                'My contribution ran through the whole process — research methods, analysis, ideation, semi-prototyping and testing — and came out as a set of recommendations and ideas meant to reduce confusion, raise awareness of the area and make the promenade a more appealing place to go.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* PROSESS */}
      <section className="process-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--coral)' }}></div>
          <span className="eyebrow-text">
            {t('Tjenesteløpet — Double Diamond', 'The service process — Double Diamond')}
          </span>
        </div>
        <h2 className="section-title reveal">{t('Prosessen', 'The process')}</h2>
        <p className="section-body reveal">
          {t(
            'Klikk på et trinn for å se metodene som ble brukt i den fasen.',
            'Select a step to see the methods used in that phase.'
          )}
        </p>

        <div className="process-track reveal">
          {processPhases.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={`process-step${index === activePhase ? ' active' : ''}`}
              style={{ '--accent-color': item.accent }}
              onClick={() => setActivePhase(index)}
              aria-pressed={index === activePhase}
            >
              <div className="process-node">{String(index + 1).padStart(2, '0')}</div>
              <div className="process-label">{item.title}</div>
            </button>
          ))}
        </div>

        <div
          className="process-panel reveal"
          id="processPanel"
          style={{ '--accent-color': phase.accent }}
        >
          <div className="process-panel-content active">
            <div className="process-panel-tag">{phase.tag}</div>
            <div className="process-panel-title">{phase.title}</div>
            <div className="process-panel-items">
              {phase.methods.map((method) => (
                <span className="process-tag-pill" key={method}>
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INNSIKTSMETODER */}
      <section className="insights-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--sky)' }}></div>
          <span className="eyebrow-text">{t('Innsiktsmetoder', 'Research methods')}</span>
        </div>
        <h2 className="section-title reveal">
          {t('Slik samlet vi innsikt', 'How we gathered insight')}
        </h2>
        <p className="section-body reveal">
          {t(
            'Over 4 måneder ble det gjennomført en rekke metodiske tilnærminger for å forstå brukernes opplevelse av Mjøspromenaden.',
            'Over four months we worked through a range of methods to understand how people actually experience Mjøspromenaden.'
          )}
        </p>
        <div className="insights-grid" style={{ marginTop: '3rem' }}>
          {insights.map((item, index) => (
            <div className={`insight-card ${revealClass(index, 4)}`} key={item.title}>
              {/* color styrer selve streken i ikonet, som tegnes i currentColor. */}
              <div
                className="insight-icon"
                style={{
                  background: `color-mix(in srgb, ${item.color} 22%, transparent)`,
                  color: item.color,
                }}
              >
                <Icon name={item.icon} />
              </div>
              <div className="insight-title">{item.title}</div>
              <p className="insight-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOVEDFUNN */}
      <section className="findings-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--sky)' }}></div>
          <span className="eyebrow-text">{t('Hovedfunn', 'Key findings')}</span>
        </div>
        <h2 className="section-title reveal">{t('Hva vi oppdaget', 'What we found')}</h2>
        <div className="findings-grid">
          {findings.map((item, index) => (
            <div className={`finding-item ${revealClass(index, 3)}`} key={item.label}>
              <span className="finding-label" style={{ background: 'var(--sky)' }}>
                {item.label}
              </span>
              <div className="finding-title">{item.title}</div>
              <p className="finding-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PERSONAS */}
      <section className="personas-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--pink)' }}></div>
          <span className="eyebrow-text">{t('Personas', 'Personas')}</span>
        </div>
        <h2 className="section-title reveal">
          {t('Brukerne vi designet for', 'The people we designed for')}
        </h2>
        <p className="section-body reveal">
          {t(
            'Med utgangspunkt i innsiktsmetoder og refleksjon ble to personas utformet — begge studenter i Gjøvik med behov og utfordringer knyttet til informasjon om Mjøspromenaden.',
            'Drawing on the research and our own reflection, we built two personas — both students in Gjøvik, each with their own needs and frustrations around information about the promenade.'
          )}
        </p>
        <div className="personas-grid" style={{ marginTop: '2.5rem' }}>
          {personas.map((persona, index) => (
            <div
              className={`persona-card ${persona.variant} ${revealClass(index, 2)}`}
              key={persona.name}
            >
              <div className="persona-header">
                {/* Tegningen legges på som maske, se persona-portrait i CSS-en. */}
                <div className={`persona-avatar ${persona.variant}`}>
                  <span
                    className="persona-portrait"
                    style={{ '--portrait': `url(${persona.portrait})` }}
                  />
                </div>
                <div>
                  <div className="persona-name">{persona.name}</div>
                  <div className="persona-age">{persona.age}</div>
                </div>
              </div>
              <div className="persona-cols">
                <div>
                  <div className="persona-col-title">{t('Behov', 'Needs')}</div>
                  <ul className="persona-list">
                    {persona.needs.map((need) => (
                      <li key={need}>{need}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="persona-col-title">{t('Utfordringer', 'Challenges')}</div>
                  <ul className="persona-list">
                    {persona.challenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SITAT */}
      <div className="quote-section">
        <div className="quote-inner reveal">
          <div className="quote-mark">"</div>
          <p className="quote-text">
            {t(
              'Gjennom ulike metoder for innsiktsinnsamling, analyse, idéutvikling, semi-prototyping og testing presenterer vi anbefalinger med mål om å redusere forvirring og fremme Mjøspromenaden som et mer attraktivt sted.',
              'Through research, analysis, ideation, semi-prototyping and testing we present a set of recommendations aimed at reducing confusion and making Mjøspromenaden a more appealing place to go.'
            )}
          </p>
          <span className="quote-source">{t('— Prosjektsammendrag', '— Project abstract')}</span>
        </div>
      </div>

      {/* LØSNING / PROTOTYPE */}
      <section className="solution-section" id="prototype">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--yellow)' }}></div>
          <span className="eyebrow-text">
            {t('Løsning og prototype', 'Solution and prototype')}
          </span>
        </div>
        <h2 className="section-title reveal">
          {t('Kommunikasjonsstrategi', 'Communication strategy')}
        </h2>
        <p className="section-body reveal" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {t(
            'Løsningen består av syv komponenter som tilsammen kommuniserer informasjon om Mjøspromenaden til studenter — med en klar logisk sammenheng som gir brukeren mulighet til å navigere i området og finne informasjon på en tydelig og tilgjengelig måte. Velg en komponent for å se mer. Klikk inn på bildene for å se mer detaljer',
            'The solution is made up of seven components that together communicate information about Mjøspromenaden to students — connected by a clear logic that lets people navigate the area and find what they need in a plain, accessible way. Select a component to see more, and click an image for the details.'
          )}
        </p>

        <div className="proto-intro">
          <div className="proto-tabs reveal">
            {protoComponents.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                className={`proto-tab${index === activeProto ? ' active' : ''}`}
                style={{ '--tab-color': item.color }}
                onClick={() => setActiveProto(index)}
                aria-pressed={index === activeProto}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="proto-display reveal">
            {/* --ratio gir rammen bildets eget format, så bildet fyller den
                helt. width/height reserverer plassen før bildet er lastet. */}
            <button
              type="button"
              className={`proto-visual${proto.padded ? ' padded' : ''}`}
              id="protoVisual"
              style={{ '--ratio': proto.width / proto.height }}
              onClick={() => setZoomed(true)}
              aria-label={t(
                `Vis ${proto.title} i større format`,
                `View ${proto.title} at a larger size`
              )}
            >
              <img
                className="proto-visual-img"
                src={proto.image}
                alt={proto.alt}
                width={proto.width}
                height={proto.height}
              />
            </button>

            <div>
              <div className="proto-content active">
                <div className="proto-content-title">{proto.title}</div>
                <p className="proto-content-desc">{proto.desc}</p>
                <div className="proto-content-tags">
                  {proto.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Klikk på komponentbildet åpner det i full bredde. Klikk hvor som
            helst i overlegget — eller Escape — lukker det igjen. */}
        {zoomed && (
          <div
            ref={lightboxRef}
            className="proto-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={proto.title}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="proto-lightbox-close"
              aria-label={t('Lukk', 'Close')}
              onClick={closeLightbox}
            >
              ×
            </button>
            <img
              className={`proto-lightbox-img${proto.padded ? ' padded' : ''}`}
              src={proto.image}
              alt={proto.alt}
            />
          </div>
        )}
      </section>

      {/* REFLEKSJON */}
      <section className="reflection-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--yellow)' }}></div>
          <span className="eyebrow-text">{t('Oppsummering', 'In summary')}</span>
        </div>
        <h2 className="section-title reveal">
          {t('Refleksjon over prosessen', 'Reflecting on the process')}
        </h2>
        <p className="section-body reveal">
          {t(
            'Prosjektet utfordret oss til å se helheten av brukeropplevelsen, og bryte det ned til konkrete deler og hente ut hva som var viktigst. Oppgaven utfordret meg som interaksjonsdesigner ved å se på hvordan flere deler av løsningen jobber sammen for å skape en helhetlig løsning.',
            'The project pushed us to see the user experience as a whole, break it down into concrete parts and pull out what mattered most. It challenged me as an interaction designer to look at how several parts of a solution work together to form one coherent whole.'
          )}
        </p>
      </section>

      {/* TEAM */}
      <section className="team-section">
        <div className="section-eyebrow reveal">
          <div className="eyebrow-dot" style={{ background: 'var(--coral)' }}></div>
          <span className="eyebrow-text">{t('Team', 'Team')}</span>
        </div>
        <h2 className="section-title reveal">{t('Teamet bak', 'The team behind it')}</h2>
        <p className="section-body reveal">
          {t(
            'Bacheloroppgaven ble gjennomført av to tjenestedesignere.',
            'The thesis was carried out by two service designers.'
          )}
        </p>
        <div className="team-grid reveal">
          {team.map((member) => (
            <div className={`team-member${member.me ? ' me' : ''}`} key={member.name}>
              <span className="team-name">{member.name}</span>
              <span className="team-role">{member.role}</span>
              {member.me && <span className="team-flag">{t('Meg', 'Me')}</span>}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
