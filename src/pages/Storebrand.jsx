import { useCallback, useMemo, useState } from 'react';
import { storebrandData } from '../data/storebrand';
import { Icon } from '../components/Icon';
import { useT } from '../i18n/LanguageProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLightbox } from '../hooks/useLightbox';
import { usePageClass } from '../hooks/usePageClass';
import { useReveal } from '../hooks/useReveal';

// Samme trappevise innanimering som på smArt og Mjøspromenaden: forsinkelsen
// følger posisjonen i lista, så kortene kommer inn etter hverandre.
function revealClass(index, cycle) {
  const step = index % cycle;
  return step === 0 ? 'reveal' : `reveal reveal-delay-${step}`;
}

export default function Storebrand() {
  const t = useT();
  const {
    citedDomains,
    contributions,
    currentArticle,
    expertPrototypes,
    heroMeta,
    iaAfter,
    iaPrinciples,
    measures,
    searchShift,
    team,
    wikipedia,
  } = useMemo(() => storebrandData(t), [t]);

  useDocumentTitle('Storebrand — Charlotte Skråmestø');
  usePageClass('case-storebrand');
  useReveal();

  const [activeProto, setActiveProto] = useState(0);
  const [activeIa, setActiveIa] = useState(0);
  const [zoomed, setZoomed] = useState(null);

  const proto = expertPrototypes[activeProto];
  const iaPrinciple = iaPrinciples[activeIa];

  // Escape, scrollås og fokushåndtering ligger i useLightbox — se hooken.
  // Klikk i overlegget håndteres på elementet selv.
  const closeLightbox = useCallback(() => setZoomed(null), []);
  const lightboxRef = useLightbox(Boolean(zoomed), closeLightbox);

  return (
    <main className="sb-page">
      {/* HERO */}
      <section className="sb-hero">
        <div className="sb-hero-inner">
          <p className="sb-hero-tag">
            {t('Prosjekt — UX-design og research', 'Project — UX design and research')}
          </p>
          <h1 className="sb-hero-title">
            Storebrand
            <em>
              {t(
                'å bli synlig, nevnt og anbefalt i AI-svar',
                'becoming visible, mentioned and recommended in AI answers'
              )}
            </em>
          </h1>
          <p className="sb-hero-desc">
            {t(
              'På Sandbox 2026 undersøkte vi hva som skal til for at Storebrand havner i AI-svaret — og leverte sju konkrete tiltak og et verktøy for å måle effekten.',
              'At Sandbox 2026 we looked into what it takes for Storebrand to end up in the AI answer — and delivered seven concrete measures plus a tool for measuring the effect.'
            )}
          </p>
        </div>
        <div className="sb-hero-meta">
          {heroMeta.map((item) => (
            <div className="sb-meta-item" key={item.label}>
              <span className="sb-meta-label">{item.label}</span>
              <span className="sb-meta-value">{item.value}</span>
            </div>
          ))}
        </div>
        <a href="#tiltak" className="sb-hero-cta">
          {t('Se tiltakene', 'See the measures')}
          <span>↓</span>
        </a>
      </section>

      {/* PROBLEMSTILLING */}
      <section className="sb-problem">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Problemstilling', 'Problem statement')}</span>
        </div>
        <div className="sb-problem-grid">
          <div>
            <h2 className="sb-title reveal">
              {t(
                'Språkmodeller er kilden til kunders vurdering og valg',
                'Language models are now the source customers judge and choose from'
              )}
            </h2>
          </div>
          <div>
            <p className="sb-body reveal">
              {t(
                'En kunde som spør «Hvilken forsikring er best?» får ikke lenger ti lenker å velge mellom. Kunden får én grundig vurdert anbefaling.',
                'A customer asking “which insurance is best?” no longer gets ten links to choose between. They get one carefully weighed recommendation.'
              )}
            </p>
            <p className="sb-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
              {t(
                'Det flytter konkurransen fra søkeresultatet til selve vurderingen bak søket.',
                'That moves the competition from the search result to the judgement behind the search.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* SKIFTET: FØR OG NÅ */}
      <section className="sb-shift">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Innsikt', 'Insight')}</span>
        </div>
        <h2 className="sb-title reveal">{t('Ett spørsmål, mange søk', 'One question, many searches')}</h2>
        <p className="sb-body reveal">
          {t(
            'Der du før måtte gjøre et titalls søk selv for å finne fram til beste forsikring, gjør AI-en jobben for deg i bakgrunnen. Ett spørsmål brytes opp i mange delspørsmål og settes sammen igjen til ett svar. Troverdighet, fakta og vurdering er noen av de tingene en språkmodell — eller AI, som det ofte kalles — ser på for å gi kunden best mulig svar.',
            'Where you used to run a dozen searches yourself to work out the best insurance, the AI now does that work for you in the background. One question is broken into many sub-questions and reassembled into a single answer. Credibility, facts and judgement are some of the things a language model — or AI, as it is usually called — weighs up to give the customer the best possible answer.'
          )}
        </p>

        <div className="sb-compare">
          {[searchShift.before, searchShift.after].map((side, index) => (
            <div
              className={`sb-compare-card${index === 1 ? ' now' : ''} ${revealClass(index, 2)}`}
              key={side.kind}
            >
              <div className="sb-compare-kind">{side.kind}</div>
              <div className="sb-compare-query">{side.query}</div>
              <ol className="sb-compare-steps">
                {side.steps.map((step) => (
                  <li key={step.label}>
                    <strong className="sb-step-label">{step.label}</strong>
                    <span className="sb-step-desc">{step.desc}</span>
                  </li>
                ))}
              </ol>
              <p className="sb-compare-note">{side.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MIN ROLLE */}
      <section className="sb-role">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Min rolle', 'My role')}</span>
        </div>
        <h2 className="sb-title reveal">{t('Hva jeg gjorde', 'What I did')}</h2>

        <div className="sb-contrib-grid">
          {contributions.map((item, index) => (
            <div className={`sb-contrib ${revealClass(index, 3)}`} key={item.title}>
              <div className="sb-contrib-icon">
                <Icon name={item.icon} />
              </div>
              <div className="sb-contrib-title">{item.title}</div>
              <p className="sb-contrib-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DE SJU TILTAKENE */}
      <section className="sb-measures" id="tiltak">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Løsning', 'Solution')}</span>
        </div>
        <h2 className="sb-title reveal">
          {t('Sju konkrete tiltak', 'Seven concrete measures')}
        </h2>
        <p className="sb-body reveal">
          {t(
            'Hvert tiltak svarer på noe AI-en foretrekker: struktur, konsistens, tydelig avsender og kilder utenfor eget nettsted. De uthevede er dem jeg jobbet med.',
            'Each measure answers something the AI prefers: structure, consistency, a clear author, and sources beyond your own site. The highlighted ones are those I worked on.'
          )}
        </p>

        <div className="sb-measure-grid">
          {measures.map((item, index) => (
            <div
              className={`sb-measure${item.mine ? ' mine' : ''} ${revealClass(index, 3)}`}
              key={item.num}
            >
              <div className="sb-measure-num">{item.num}</div>
              <div className="sb-measure-title">{item.title}</div>
              <div className="sb-measure-lead">{item.lead}</div>
              <p className="sb-measure-desc">{item.desc}</p>
              {item.mine && (
                <span className="sb-measure-flag">{t('Mitt bidrag', 'My contribution')}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* INFORMASJONSARKITEKTUR */}
      <section className="sb-ia">
        <div className="sb-chapter reveal">
          <span className="sb-chapter-num">02</span>
          <span>
            <span className="sb-chapter-kicker">{t('Tiltak', 'Measure')}</span>
            <span className="sb-chapter-name">
              {t('Informasjonsarkitektur', 'Information architecture')}
            </span>
          </span>
        </div>
        <h2 className="sb-title reveal">
          {t('Hvordan ser det ut i dag?', 'How does it look today?')}
        </h2>
        <p className="sb-body reveal">
          {t(
            'Jeg gikk gjennom hvordan innholdet på storebrand.no er bygget opp. Artiklene er lange og tettpakkede, med informasjonen liggende spredt nedover siden. Det gjør det tungt å finne ett konkret svar — for kunden som skanner, og for modellen som skal hente ut en påstand den kan sitere.',
            'I went through how the content on storebrand.no is put together. The articles are long and densely packed, with the information scattered down the page. That makes one concrete answer hard to find — for the customer skimming, and for the model trying to pull out a claim it can cite.'
          )}
        </p>

        <figure className="sb-figure reveal">
          <button
            type="button"
            className="sb-shot tall"
            onClick={() =>
              setZoomed({ image: currentArticle.image, alt: currentArticle.zoomAlt })
            }
            aria-label={t(
              'Vis hele dagens artikkelside i større format',
              'View the whole of today’s article page at a larger size'
            )}
          >
            <img
              src={currentArticle.image}
              alt={currentArticle.alt}
              width={currentArticle.width}
              height={currentArticle.height}
              loading="lazy"
            />
            <span className="sb-shot-hint">
              {t('Klikk for hele siden', 'Click for the whole page')}
            </span>
          </button>
          <figcaption>
            <span className="sb-ba-label">
              {t('Slik er artikkelen i dag', 'The article as it stands today')}
            </span>
            {t(
              'En typisk artikkelside i full lengde. Alt innholdet finnes — men det er lite som skiller ett svar fra resten, og ingenting som forteller modellen hvilken bit som svarer på hva.',
              'A typical article page at full length. All the content is there — but little sets one answer apart from the rest, and nothing tells the model which piece answers what.'
            )}
          </figcaption>
        </figure>

        <h3 className="sb-sub reveal">
          {t(
            'Åtte grep som gjør innholdet lesbart for AI',
            'Eight techniques that make content readable for AI'
          )}
        </h3>
        <p className="sb-body reveal">
          {t(
            'Gjennomgangen av informasjonsarkitekturen resulterte i åtte grep som kan bidra positivt til at innholdet blir strukturert på en slik måte som er til fordel for AI-modeller. Det er derimot ingen fasit på om det ene grepet er bedre enn det andre, og det vil variere ut fra kontekst i innholdet. Under vises grepene tatt i bruk i praksis.',
            'The information architecture review produced eight techniques that help structure content in ways that work in favour of AI models. There is no definitive answer as to whether one technique beats another — it depends on the context of the content. Below, each one is shown in practice.'
          )}
        </p>

        {/* Ett grep per fane: forklaringen og utsnittet står samlet i rammen,
            framfor å gjentas i et rutenett over. Grep 05 har to utsnitt. */}
        <div className="sb-ia-example reveal">
          <div className="sb-proto-tabs">
            {iaPrinciples.map((item, index) => (
              <button
                key={item.num}
                type="button"
                className={`sb-proto-tab${index === activeIa ? ' active' : ''}`}
                onClick={() => setActiveIa(index)}
                aria-pressed={index === activeIa}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="sb-ia-example-body">
            <div className="sb-ia-example-num">
              {t(`Grep ${iaPrinciple.num}`, `Technique ${iaPrinciple.num}`)}
            </div>
            <div className="sb-ia-example-title">{iaPrinciple.title}</div>
            <p className="sb-ia-example-lead">{iaPrinciple.lead}</p>
            <p className="sb-ia-example-desc">{iaPrinciple.desc}</p>
          </div>

          {iaPrinciple.examples.map((example) => (
            <figure className="sb-ia-shot" key={example.image + example.title}>
              <button
                type="button"
                className="sb-ia-example-visual"
                onClick={() => setZoomed({ image: example.image, alt: example.alt })}
                aria-label={t(
                  `Vis ${example.title} i større format`,
                  `View ${example.title} at a larger size`
                )}
              >
                <img
                  src={example.image}
                  alt={example.alt}
                  width={example.width}
                  height={example.height}
                  loading="lazy"
                />
              </button>
              <figcaption>
                <span className="sb-ia-shot-title">{example.title}</span>
                {example.desc}
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="sb-sub reveal">
          {t('De åtte grepene satt sammen', 'The eight techniques put together')}
        </h3>
        <p className="sb-body reveal">
          {t(
            'Innholdet er det samme som i skjermdumpen øverst i seksjonen — men det er delt opp i nummererte spørsmål, med faktaboks, punktlister, interne lenker, dekningstabell, en FAQ og navngitte eksperter til slutt.',
            'The content is the same as in the screenshot at the top of this section — but it is broken into numbered questions, with a fact box, bullet lists, internal links, a cover table, an FAQ, and named experts at the end.'
          )}
        </p>

        <figure className="sb-figure reveal">
          <button
            type="button"
            className="sb-shot tall"
            onClick={() => setZoomed({ image: iaAfter.image, alt: iaAfter.alt })}
            aria-label={t(
              'Vis det omstrukturerte forslaget i større format',
              'View the restructured proposal at a larger size'
            )}
          >
            <img
              src={iaAfter.image}
              alt={iaAfter.alt}
              width={iaAfter.width}
              height={iaAfter.height}
              loading="lazy"
            />
            <span className="sb-shot-hint">
              {t('Klikk for hele siden', 'Click for the whole page')}
            </span>
          </button>
          <figcaption>
            <span className="sb-ba-label">{t('Forslag', 'Proposal')}</span>
            {t(
              'Kortere side, seks nummererte spørsmål og navngitte eksperter til slutt — hvert svar står for seg selv.',
              'A shorter page, six numbered questions and named experts at the end — each answer standing on its own.'
            )}
          </figcaption>
        </figure>
      </section>

      {/* EKSPERTPROFILER */}
      <section className="sb-experts">
        <div className="sb-chapter reveal">
          <span className="sb-chapter-num">05</span>
          <span>
            <span className="sb-chapter-kicker">{t('Tiltak', 'Measure')}</span>
            <span className="sb-chapter-name">{t('Ekspertprofiler', 'Expert profiles')}</span>
          </span>
        </div>
        <h2 className="sb-title reveal">
          {t(
            'Fra spredte kontaktkort til et ekspertunivers',
            'From scattered contact cards to an expert universe'
          )}
        </h2>
        <p className="sb-body reveal">
          {t(
            'Storebrand har ekspertene, men profilene finnes bare som spredte, statiske kort med lite innhold. AI-modeller vektlegger erfaring, ekspertise, autoritet og tillit, og ekspertprofilene gjøres lesbare for AI gjennom schema-markup og sameAs-koblinger i koden.',
            'Storebrand has the experts, but their profiles exist only as scattered, static cards with little content. AI models weigh experience, expertise, authority and trust — so the expert profiles are made readable for AI through schema markup and sameAs links in the code.'
          )}
        </p>

        {/* Hvert forslag står ved siden av det det erstatter, i rammer av samme
            høyde. Skjermdumpene beskjæres nedover framfor å skaleres ned — se
            .sb-pair-visual. Plusset signaliserer at klikk åpner hele bildet. */}
        <div className="sb-proto">
          <div className="sb-proto-tabs reveal">
            {expertPrototypes.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                className={`sb-proto-tab${index === activeProto ? ' active' : ''}`}
                onClick={() => setActiveProto(index)}
                aria-pressed={index === activeProto}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="sb-pair reveal">
            <figure>
              <span className="sb-ba-label">{t('I dag', 'Today')}</span>
              <button
                type="button"
                className="sb-pair-visual"
                onClick={() =>
                  setZoomed({ image: proto.before.image, alt: proto.before.alt })
                }
                aria-label={t(
                  `Vis ${proto.before.title} i større format`,
                  `View ${proto.before.title} at a larger size`
                )}
              >
                <img
                  src={proto.before.image}
                  alt={proto.before.alt}
                  width={proto.before.width}
                  height={proto.before.height}
                  loading="lazy"
                />
                <span className="sb-pair-zoom" aria-hidden="true" />
              </button>
              <figcaption>
                <span className="sb-pair-title">{proto.before.title}</span>
                {proto.before.note}
              </figcaption>
            </figure>

            <figure>
              <span className="sb-ba-label">{t('Forslag', 'Proposal')}</span>
              <button
                type="button"
                className="sb-pair-visual"
                onClick={() => setZoomed({ image: proto.image, alt: proto.alt })}
                aria-label={t(
                  `Vis ${proto.title} i større format`,
                  `View ${proto.title} at a larger size`
                )}
              >
                <img
                  src={proto.image}
                  alt={proto.alt}
                  width={proto.width}
                  height={proto.height}
                  loading="lazy"
                />
                <span className="sb-pair-zoom" aria-hidden="true" />
              </button>
              <figcaption>
                <span className="sb-pair-title">{proto.title}</span>
                {proto.desc}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* WIKIPEDIA */}
      <section className="sb-wikipedia">
        <div className="sb-chapter reveal">
          <span className="sb-chapter-num">07</span>
          <span>
            <span className="sb-chapter-kicker">{t('Tiltak', 'Measure')}</span>
            <span className="sb-chapter-name">Wikipedia</span>
          </span>
        </div>
        <h2 className="sb-title reveal">
          {t('Den nest mest siterte kilden', 'The second most cited source')}
        </h2>
        <p className="sb-body reveal">
          {t(
            'Da jeg så på hvilke domener AI-tjenestene faktisk siterer, lå Wikipedia på andreplass — og Storebrands egen artikkel oppga forvaltningskapital fra 2019 og en styreleder som hadde gått av. Modellene hentet altså utdaterte tall om selskapet fra en side hvem som helst kan rette.',
            'When I looked at which domains the AI services actually cite, Wikipedia came second — and Storebrand’s own article listed assets under management from 2019 and a chair of the board who had already stepped down. The models were pulling out-of-date figures about the company from a page anyone can correct.'
          )}
        </p>

        <div className="sb-domains reveal">
          {citedDomains.map((domain) => (
            <div
              className={`sb-domain${domain.highlight ? ' highlight' : ''}`}
              key={domain.name}
            >
              <span className="sb-domain-name">{domain.name}</span>
              <span className="sb-domain-bar">
                <span style={{ width: `${(domain.share / 40.1) * 100}%` }} />
              </span>
              <span className="sb-domain-share">{domain.share} %</span>
            </div>
          ))}
          <p className="sb-domains-source">
            {t(
              'Andel AI-svar som siterer domenet. Kilde: Semrush, januar 2026.',
              'Share of AI answers citing the domain. Source: Semrush, January 2026.'
            )}
          </p>
        </div>

        {/* Før og etter lå tidligere som to nesten identiske figure-blokker i
            JSX-en. De er nå ett datasett, så den oversatte teksten står samlet
            med bildene den hører til. */}
        <div className="sb-before-after two reveal">
          {wikipedia.map((shot) => (
            <figure key={shot.image}>
              <button
                type="button"
                className="sb-ba-shot"
                onClick={() => setZoomed({ image: shot.image, alt: shot.alt })}
                aria-label={shot.zoomLabel}
              >
                <img
                  src={shot.image}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                />
              </button>
              <figcaption>
                <span className="sb-ba-label">{shot.label}</span>
                {shot.note}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ANALYSEVERKTØY */}
      <section className="sb-tool">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Leveranse 2', 'Deliverable 2')}</span>
        </div>
        <h2 className="sb-title reveal">
          {t(
            'Et verktøy for å måle synlighet i AI-søk',
            'A tool for measuring visibility in AI search'
          )}
        </h2>
        <p className="sb-body reveal">
          {t(
            'Tiltakene er lite verdt uten en måte å se om de virker. Teamet bygget derfor et analyseverktøy med vibe-koding: det stiller AI-tjenestene de samme spørsmålene som kundene stiller, og måler hvor ofte Storebrand nevnes, hvordan selskapet omtales, og hvem som vinner oppmerksomheten i stedet.',
            'The measures are worth little without a way to see whether they work. So the team vibe-coded an analytics tool: it asks the AI services the same questions customers ask, and measures how often Storebrand is mentioned, how the company is described, and who wins the attention instead.'
          )}
        </p>

        <figure className="sb-figure reveal">
          <video
            className="sb-video"
            src="/video/analyseverktoy.mp4"
            poster="/bilder/storebrand/analyseverktoy-poster.webp"
            controls
            playsInline
            preload="none"
            width={1280}
            height={720}
          />
          <figcaption>{t('Demo av analyseverktøyet', 'Demo of the analytics tool')}</figcaption>
        </figure>
      </section>

      {/* TEAM */}
      <section className="sb-team">
        <div className="sb-eyebrow reveal">
          <div className="sb-eyebrow-dot" />
          <span className="sb-eyebrow-text">{t('Team', 'Team')}</span>
        </div>
        <h2 className="sb-title reveal">{t('Hvem gjorde hva', 'Who did what')}</h2>
        <p className="sb-body reveal">
          {t(
            'Team AI-søk var et tverrfaglig team bestående av fem studenter.',
            'Team AI Search was a cross-disciplinary team of five students.'
          )}
        </p>
        <div className="sb-team-grid reveal">
          {team.map((member) => (
            <div className={`sb-team-member${member.me ? ' me' : ''}`} key={member.name}>
              <span className="sb-team-name">{member.name}</span>
              <span className="sb-team-role">{member.role}</span>
              {member.me && <span className="sb-team-flag">{t('Meg', 'Me')}</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Felles lightbox for alle skjermbildene som kan klikkes opp. */}
      {zoomed && (
        <div
          ref={lightboxRef}
          className="sb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="sb-lightbox-close"
            aria-label={t('Lukk', 'Close')}
            onClick={closeLightbox}
          >
            ×
          </button>
          <img className="sb-lightbox-img" src={zoomed.image} alt={zoomed.alt} />
        </div>
      )}
    </main>
  );
}
