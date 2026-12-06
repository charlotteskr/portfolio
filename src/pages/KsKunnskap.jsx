import { useCallback, useMemo, useState } from 'react';
import { ksKunnskapData } from '../data/ks-kunnskap';
import { Icon } from '../components/Icon';
import { useT } from '../i18n/LanguageProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLightbox } from '../hooks/useLightbox';
import { usePageClass } from '../hooks/usePageClass';
import { useReveal } from '../hooks/useReveal';

// Samme trappevise innanimering som på de andre case-sidene: forsinkelsen
// følger posisjonen i lista, så kortene kommer inn etter hverandre.
function revealClass(index, cycle) {
  const step = index % cycle;
  return step === 0 ? 'reveal' : `reveal reveal-delay-${step}`;
}

export default function KsKunnskap() {
  const t = useT();
  const {
    anatomySample,
    flyer,
    heroMeta,
    illustrations,
    mockups,
    palette,
    pillars,
    presentationCover,
    resourceCentre,
    roleSets,
    thumbAnatomy,
    thumbGrid,
    workAreas,
  } = useMemo(() => ksKunnskapData(t), [t]);

  // Mockupene som hører til presentasjonen. Den første ligger alene i kapittel
  // 01 og er derfor ikke med her.
  const presentationMockups = mockups.slice(1);

  useDocumentTitle('KS Kunnskap — Charlotte Skråmestø');
  usePageClass('case-ks');
  useReveal();

  const [activeMockup, setActiveMockup] = useState(0);
  const [zoomed, setZoomed] = useState(null);

  const mockup = presentationMockups[activeMockup];

  // Escape, scrollås og fokushåndtering ligger i useLightbox — se hooken.
  // Klikk i overlegget håndteres på elementet selv.
  const closeLightbox = useCallback(() => setZoomed(null), []);
  const lightboxRef = useLightbox(Boolean(zoomed), closeLightbox);

  return (
    <main className="ks-page">
      {/* HERO */}
      <section className="ks-hero">
        <div className="ks-hero-inner">
          <p className="ks-hero-tag">
            {t(
              'Prosjekt — Grafisk design og innholdsstruktur',
              'Project — Graphic design and content structure'
            )}
          </p>
          <h1 className="ks-hero-title">
            KS Kunnskap
            <em>
              {t(
                'å gjøre en læringsplattform lett å finne fram i',
                'making a learning platform easy to find your way around'
              )}
            </em>
          </h1>
          <p className="ks-hero-desc">
            {t(
              'KS Kunnskap er den felles læringsplattformen for norske kommuner og fylkeskommuner. Som fagrådgiver i produktteamet jobber jeg med det visuelle uttrykket og med hvordan innholdet er strukturert — fra ressurssenteret og kursbildene inne i løsningen, til materiellet som forklarer tjenesten utad.',
              'KS Kunnskap is the shared learning platform for Norwegian municipalities and county authorities. As a specialist adviser on the product team I work on the visual language and on how the content is structured — from the resource centre and the course imagery inside the platform, to the material that explains the service to the outside world.'
            )}
          </p>
        </div>
        <div className="ks-hero-meta">
          {heroMeta.map((item) => (
            <div className="ks-meta-item" key={item.label}>
              <span className="ks-meta-label">{item.label}</span>
              <span className="ks-meta-value">{item.value}</span>
            </div>
          ))}
        </div>
        <a href="#ressurssenter" className="ks-hero-cta">
          {t('Se arbeidet', 'See the work')}
          <span>↓</span>
        </a>
      </section>

      {/* KONTEKST */}
      <section className="ks-context">
        <div className="ks-eyebrow reveal">
          <div className="ks-eyebrow-dot" />
          <span className="ks-eyebrow-text">{t('Konteksten', 'The context')}</span>
        </div>
        <div className="ks-context-grid">
          <div>
            <h2 className="ks-title reveal">
              {t(
                'Ett kunnskapsløft for hele Kommune-Norge',
                'One push for competence across every Norwegian municipality'
              )}
            </h2>
          </div>
          <div>
            <p className="ks-body reveal">
              {t(
                'KS Kunnskap er en delings- og læringsplattform levert av det finske selskapet Valamis. Plattformen er en SaaS-løsning (Software as a Service), der strukturen bygges opp av moduler og widgets.',
                'KS Kunnskap is a sharing and learning platform delivered by the Finnish company Valamis. It is a SaaS product (Software as a Service), where the structure is assembled from modules and widgets.'
              )}
            </p>
            <p className="ks-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
              {t(
                'Målgruppen er alle ansatte i kommuner og fylkeskommuner, fra ledere til assistenter, på tvers av sektorer. Brukergruppen varierer stort i alder og teknisk kompetanse, og bruksmønsteret varierer like mye: noen er innom plattformen daglig, andre en sjelden gang.',
                'The audience is every employee in municipalities and county authorities, from managers to assistants, across every sector. They vary enormously in age and technical confidence, and their usage varies just as much: some are in the platform daily, others once in a blue moon.'
              )}
            </p>
            <p className="ks-body reveal reveal-delay-2" style={{ marginTop: '1rem' }}>
              {t(
                'Hovedoppgaven til plattformen er å fasilitere og drive fram kvalitetssikrede kurs til alle brukerne, bygget på tanken om deling av innhold — det utvikles én gang, sammen, og deles med hele sektoren.',
                'The platform’s main job is to enable and drive quality-assured courses out to every user, built on the idea of shared content — developed once, together, and shared with the whole sector.'
              )}
            </p>
            <p className="ks-body reveal reveal-delay-3" style={{ marginTop: '1rem' }}>
              {t(
                'Utfordringene ligger i de samme forskjellene: ulike behov, ulik teknisk kompetanse og begrenset tid hos brukerne. Derfor er det særlig viktig at innhold, informasjon og kurs er lett tilgjengelig og strukturert på en måte som krever mindre kognitiv belastning av sluttbrukeren.',
                'The challenges lie in those same differences: different needs, different technical confidence and very little spare time. That makes it especially important that content, information and courses are easy to reach and structured in a way that asks less cognitive effort of the end user.'
              )}
            </p>
          </div>
        </div>

        <h3 className="ks-sub reveal">{t('Hovedfunksjoner', 'Core features')}</h3>
        <div className="ks-pillars">
          {pillars.map((item, index) => (
            <div className={`ks-pillar ${revealClass(index, 3)}`} key={item.title}>
              <div className="ks-pillar-title">{item.title}</div>
              <p className="ks-pillar-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <figure className="ks-figure reveal">
          <button
            type="button"
            className="ks-mockup-visual"
            onClick={() =>
              setZoomed({ image: mockups[0].image, alt: mockups[0].alt })
            }
            aria-label={t(
              'Vis forsiden i større format',
              'View the front page at a larger size'
            )}
          >
            <img
              src={mockups[0].image}
              alt={mockups[0].alt}
              width={mockups[0].width}
              height={mockups[0].height}
              loading="lazy"
            />
          </button>
          <figcaption>
            {t(
              'Slik møter brukeren KS Kunnskap: innlogging på maskinen, og startsiden foran, der hver ansatt får sin egen oversikt over pågående læringsløp, attester og arrangementer de er påmeldt.',
              'This is how KS Kunnskap meets you: the login on the computer, and the start page in front, where each employee gets their own overview of learning paths in progress, certificates, and events they have signed up for.'
            )}
          </figcaption>
        </figure>
      </section>

      {/* MIN ROLLE */}
      <section className="ks-role">
        <div className="ks-eyebrow reveal">
          <div className="ks-eyebrow-dot" />
          <span className="ks-eyebrow-text">{t('Min rolle', 'My role')}</span>
        </div>
        <h2 className="ks-title reveal">{t('Fem områder', 'Five areas')}</h2>
        <p className="ks-body reveal">
          {t(
            'Arbeidet spenner fra det visuelle uttrykket til den tekniske oppsettingen av sider i plattformen. Under er de fem områdene jeg har hatt ansvar for — hvert av dem er utdypet videre nedover på siden.',
            'The work spans everything from the visual language to setting pages up technically inside the platform. Below are the five areas I have been responsible for — each one is covered in more depth further down the page.'
          )}
        </p>

        <div className="ks-work-grid">
          {workAreas.map((item, index) => (
            <div className={`ks-work ${revealClass(index, 3)}`} key={item.title}>
              <div className="ks-work-icon">
                <Icon name={item.icon} />
              </div>
              <div className="ks-work-title">{item.title}</div>
              <p className="ks-work-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GRAFISK PROFIL */}
      <section className="ks-profile">
        <div className="ks-eyebrow reveal">
          <div className="ks-eyebrow-dot" />
          <span className="ks-eyebrow-text">{t('Grunnlaget', 'The foundation')}</span>
        </div>
        <h2 className="ks-title reveal">
          {t(
            'Bygget på KS Digitals designmanual',
            'Built on the KS Digital design guidelines'
          )}
        </h2>
        <p className="ks-body reveal">
          {t(
            'Tjenester og produkter levert av KS Digital følger samme designmanual for å skape et helhetlig uttrykk og koble dem sammen.',
            'Every service and product delivered by KS Digital follows the same design guidelines, to create one coherent look and tie them together.'
          )}
        </p>
        <div className="ks-swatches reveal">
          {palette.core.map((colour) => (
            <div className="ks-swatch" key={colour.hex}>
              <span className="ks-swatch-chip" style={{ background: colour.hex }} />
              <span className="ks-swatch-name">{colour.name}</span>
              <span className="ks-swatch-hex">{colour.hex}</span>
              <span className="ks-swatch-role">{colour.role}</span>
            </div>
          ))}
        </div>

        <div className="ks-swatches soft reveal">
          {palette.soft.map((colour) => (
            <div className="ks-swatch" key={colour.hex}>
              <span className="ks-swatch-chip" style={{ background: colour.hex }} />
              <span className="ks-swatch-name">{colour.name}</span>
              <span className="ks-swatch-hex">{colour.hex}</span>
            </div>
          ))}
        </div>

      </section>

      {/* RESSURSSENTER */}
      <section className="ks-resource" id="ressurssenter">
        <div className="ks-chapter reveal">
          <span className="ks-chapter-num">01</span>
          <span>
            <span className="ks-chapter-kicker">{t('Område', 'Area')}</span>
            <span className="ks-chapter-name">{t('Ressurssenter', 'Resource centre')}</span>
          </span>
        </div>
        <h2 className="ks-title reveal">
          {t('All produktinformasjon på ett sted', 'All the product information in one place')}
        </h2>
        <p className="ks-body reveal">
          {t(
            'Informasjonen om KS Kunnskap lå spredt: noe på selve plattformen, noe på ksdigital.no, og noe ble formidlet på e-post eller i drop-in-møter. Jeg konseptualiserte og funksjonsdefinerte en oversiktsside som samler alt på ett sted, og gir sluttbrukeren ett felles område å finne oppdateringer og informasjon.',
            'Information about KS Kunnskap was scattered: some on the platform itself, some on ksdigital.no, and some passed on by email or in drop-in meetings. I conceived and specified an overview page that gathers it all in one place, giving end users one shared space to find updates and information.'
          )}
        </p>
        <p className="ks-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
          {t(
            'Struktureringen av sitemapet gikk gjennom flere iterasjoner. Det viktige var å konkretisere hvilke behov de ulike ansatte i kommunen faktisk har, og formidle svaret så enkelt som mulig.',
            'Structuring the sitemap went through several iterations. What mattered was pinning down what the different municipal employees actually need, and conveying the answer as simply as possible.'
          )}
        </p>
        <p className="ks-body reveal reveal-delay-2" style={{ marginTop: '1rem' }}>
          {t(
            'Jeg var også ansvarlig for å sette opp de tekniske elementene på siden, i form av sites og widgets i Valamis. LMS-et er en skybasert SaaS-løsning utviklet av Valamis, og teamet i KS Digital står nokså fritt til å sette sammen innhold og opprette sider innenfor rammene av det.',
            'I was also responsible for setting up the technical elements on the page, as sites and widgets in Valamis. The LMS is a cloud-based SaaS product built by Valamis, and the KS Digital team is reasonably free to assemble content and create pages within its limits.'
          )}
        </p>

        <figure className="ks-figure reveal">
          <button
            type="button"
            className="ks-shot tall"
            onClick={() =>
              setZoomed({ image: resourceCentre.image, alt: resourceCentre.alt })
            }
            aria-label={t(
              'Vis hele ressurssenteret i større format',
              'View the whole resource centre at a larger size'
            )}
          >
            <img
              src={resourceCentre.image}
              alt={resourceCentre.alt}
              width={resourceCentre.width}
              height={resourceCentre.height}
              loading="lazy"
            />
            <span className="ks-shot-hint">
              {t('Klikk for hele siden', 'Click for the whole page')}
            </span>
          </button>
          <figcaption>
            {t(
              'Ressurssenteret i drift. Velkomsttekst og drop-in-møter i hovedspalten, nyheter og support i sidespalten — og en egen inngang til markedsmateriell.',
              'The resource centre in use. The welcome text and drop-in meetings in the main column, news and support in the sidebar — and its own entry point for marketing material.'
            )}
          </figcaption>
        </figure>
      </section>

      {/* MINIATYRBILDER OG BANNER */}
      <section className="ks-thumbs">
        <div className="ks-chapter reveal">
          <span className="ks-chapter-num">02</span>
          <span>
            <span className="ks-chapter-kicker">{t('Område', 'Area')}</span>
            <span className="ks-chapter-name">
              {t('Miniatyrbilder og banner', 'Thumbnails and banners')}
            </span>
          </span>
        </div>
        <h2 className="ks-title reveal">
          {t('Visuelt skille kursene', 'Telling the courses apart visually')}
        </h2>
        <p className="ks-body reveal">
          {t(
            'Kursene i KS Kunnskap vises som kort i et rutenett — både på startsiden og på undersider for ulike behov. Slike rutenett avhenger i stor grad av visuell forskjell: klarer ikke brukeren å skille kortene fra hverandre, må hver eneste overskrift leses. Og kurstitlene kan være lange, som krever enda mer kognitiv belastning.',
            'Courses in KS Kunnskap appear as cards in a grid — on the start page and on sub-pages for different needs. A grid like that leans heavily on visual difference: if people cannot tell the cards apart, every single heading has to be read. And course titles can be long, which asks even more cognitive effort.'
          )}
        </p>

        <h3 className="ks-sub reveal">{t('Oppbygging', 'Anatomy')}</h3>

        <div className="ks-anatomy reveal">
          {/* Markørene ligger som prosentkoordinater oppå bildet. Bildet har fast
              16:9-format, så de treffer riktig element i alle skjermbredder. */}
          <figure className="ks-anatomy-shot">
            <button
              type="button"
              className="ks-anatomy-visual"
              onClick={() =>
                setZoomed({ image: anatomySample.image, alt: anatomySample.alt })
              }
              aria-label={t(
                'Vis miniatyrbildet i større format',
                'View the thumbnail at a larger size'
              )}
            >
              <img
                src={anatomySample.image}
                alt={anatomySample.alt}
                width={anatomySample.width}
                height={anatomySample.height}
                loading="lazy"
              />
              {thumbAnatomy.map((item) => (
                <span
                  className="ks-ac-pin"
                  key={item.num}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  aria-hidden="true"
                >
                  {item.num}
                </span>
              ))}
            </button>
            <figcaption>
              {t(
                'Læringsløpet «Om rollen» for innholdsprodusenter. Det er den eneste rollen med nummererte løp, så alle seks elementene er synlige på ett kort.',
                'The “About the role” learning path for content producers. It is the only role with numbered paths, so all six elements are visible on one card.'
              )}
            </figcaption>
          </figure>

          <ol className="ks-anatomy-list">
            {thumbAnatomy.map((item) => (
              <li key={item.num}>
                <span className="ks-an-num">{item.num}</span>
                <div>
                  <span className="ks-an-part">
                    {item.part}
                    <span className="ks-an-place">{item.place}</span>
                  </span>
                  <p className="ks-an-desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="ks-sub reveal">{t('Én farge per rolle', 'One colour per role')}</h3>
        <p className="ks-body reveal">
          {t(
            'Det ble viktig å skille rollene fra hverandre på en måte som gjør dem lett gjenkjennelige, og som gjør det enkelt å se hvilke kurs som hører til hvilken rolle. Samtidig skal alle bildene oppleves som en helhet, og som at de alle handler om opplæring i KS Kunnskap. Miniatyrbildet og banneret kobles sammen med samme primær- og sekundærfarge, samt gjenbruk av bølgen.',
            'It mattered to separate the roles in a way that makes them easy to recognise, and makes it obvious which courses belong to which role. At the same time every image should read as part of one whole, and as being about training in KS Kunnskap. The thumbnail and the banner are tied together by the same primary and secondary colour, and by reusing the wave.'
          )}
        </p>

        <div className="ks-roles">
          {roleSets.map((item, index) => (
            <div className={`ks-role-set ${revealClass(index, 2)}`} key={item.role}>
              <div className="ks-role-head">
                <span className="ks-role-chip" style={{ background: item.tint }} />
                {item.role}
              </div>
              <div className="ks-role-pair">
                <button
                  type="button"
                  className="ks-role-visual"
                  onClick={() =>
                    setZoomed({ image: item.thumb.image, alt: item.thumb.alt })
                  }
                  aria-label={t(
                    `Vis miniatyrbildet for ${item.role} i større format`,
                    `View the ${item.role} thumbnail at a larger size`
                  )}
                >
                  <img
                    src={item.thumb.image}
                    alt={item.thumb.alt}
                    width={1280}
                    height={720}
                    loading="lazy"
                  />
                </button>
                <button
                  type="button"
                  className="ks-role-visual"
                  onClick={() =>
                    setZoomed({ image: item.banner.image, alt: item.banner.alt })
                  }
                  aria-label={t(
                    `Vis banneret for ${item.role} i større format`,
                    `View the ${item.role} banner at a larger size`
                  )}
                >
                  <img
                    src={item.banner.image}
                    alt={item.banner.alt}
                    width={2000}
                    height={489}
                    loading="lazy"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        <figure className="ks-figure reveal">
          <button
            type="button"
            className="ks-shot"
            onClick={() => setZoomed({ image: thumbGrid.image, alt: thumbGrid.alt })}
            aria-label={t(
              'Vis kursrutenettet i større format',
              'View the course grid at a larger size'
            )}
          >
            <img
              src={thumbGrid.image}
              alt={thumbGrid.alt}
              width={thumbGrid.width}
              height={thumbGrid.height}
              loading="lazy"
            />
          </button>
          <figcaption>
            {t(
              'Opplæringssiden med kurskortene i bruk. Alle kortene deler oppbygging, men ikon, kategoritekst og farge gjør at de er mulige å skille fra hverandre i periferisynet.',
              'The training page with the course cards in use. Every card shares the same anatomy, but the icon, category label and colour make them distinguishable in peripheral vision.'
            )}
          </figcaption>
        </figure>
      </section>

      {/* KODING */}
      <section className="ks-code">
        <div className="ks-chapter reveal">
          <span className="ks-chapter-num">03</span>
          <span>
            <span className="ks-chapter-kicker">{t('Område', 'Area')}</span>
            <span className="ks-chapter-name">
              {t('Koding i HTML og CSS', 'Coding in HTML and CSS')}
            </span>
          </span>
        </div>
        <h2 className="ks-title reveal">
          {t(
            'Fra standardformat til noe som kan leses',
            'From default formatting to something readable'
          )}
        </h2>
        <p className="ks-body reveal">
          {t(
            'Widgets og webinnhold er kjernen i oppbyggingen av KS Kunnskap, og ble levert i standardformater som er nokså minimale. Jeg fikk i oppgave å bygge om innholdet med HTML og CSS, slik at det ble presentert ryddigere og mer visuelt interessant.',
            'Widgets and web content are the building blocks of KS Kunnskap, and they arrived in default formats that are fairly bare. I was asked to rebuild the content in HTML and CSS, so that it was presented more tidily and with more visual interest.'
          )}
        </p>
        <p className="ks-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
          {t(
            'Enkelte widgets, som accordion og nyheter, ble kodet ved hjelp av M365 Copilot og iterert på til de var brukervennlige og viste innholdet med hensikt. Resultatet ser du i ressurssenteret over — nyhetsspalten, seksjonskortene og innholdsblokkene er alle bygget på denne måten.',
            'Some widgets, such as the accordion and the news feed, were coded with the help of M365 Copilot and iterated on until they were usable and showed the content with intent. You can see the result in the resource centre above — the news column, the section cards and the content blocks are all built this way.'
          )}
        </p>
      </section>

      {/* BILDEBIBLIOTEK */}
      <section className="ks-library">
        <div className="ks-chapter reveal">
          <span className="ks-chapter-num">04</span>
          <span>
            <span className="ks-chapter-kicker">{t('Område', 'Area')}</span>
            <span className="ks-chapter-name">{t('Bildebibliotek', 'Image library')}</span>
          </span>
        </div>
        <h2 className="ks-title reveal">
          {t(
            'Tjue illustrasjoner som passer overalt',
            'Twenty illustrations that fit anywhere'
          )}
        </h2>
        <p className="ks-body reveal">
          {t(
            'Til bruk i kurs og som miniatyrbilder laget jeg et bildebibliotek på 20 illustrasjoner, med Microsoft Copilot og Adobe Illustrator. Kravet var at de skulle være visuelt nøytrale: de må fungere for alle kommuner og alle kontekster, og representere ulike bruksbehov for et kurs.',
            'For use inside courses and as thumbnails I built an image library of 20 illustrations, using Microsoft Copilot and Adobe Illustrator. The requirement was that they be visually neutral: they have to work for every municipality and every context, and cover the different things a course might need.'
          )}
        </p>
        <p className="ks-body reveal reveal-delay-1" style={{ marginTop: '1rem' }}>
          {t(
            'Flere av illustrasjonene er mennesker med ulike ansiktsuttrykk, i ulike situasjoner og jobber. Resten er gjenstander og symboler som er aktuelle å bruke i kurs laget i leksjonsstudio. Biblioteket ligger tilgjengelig som en zip-fil nederst i ressurssenteret, slik at kommunene kan bruke det selv.',
            'Several of the illustrations are people with different expressions, in different situations and jobs. The rest are objects and symbols likely to come up in courses built in the lesson studio. The library sits as a zip file at the bottom of the resource centre, so municipalities can use it themselves.'
          )}
        </p>

        <div className="ks-illus">
          {illustrations.map((item, index) => (
            <figure className={`ks-illu ${revealClass(index, 3)}`} key={item.image}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* MARKEDSMATERIELL */}
      <section className="ks-market">
        <div className="ks-chapter reveal">
          <span className="ks-chapter-num">05</span>
          <span>
            <span className="ks-chapter-kicker">{t('Område', 'Area')}</span>
            <span className="ks-chapter-name">{t('Markedsmateriell', 'Marketing material')}</span>
          </span>
        </div>
        <h2 className="ks-title reveal">{t('Hva er KS Kunnskap?', 'What is KS Kunnskap?')}</h2>
        <p className="ks-body reveal">
          {t(
            'En presentasjon og en flyer ble utformet for å informere om kjernefunksjonene i KS Kunnskap, til eksternt og internt bruk. Forutsetningen var at leseren ikke har noe kjennskap til tjenesten fra før, og likevel skal sitte igjen med et overblikk over hva den tilbyr og hvilke problemer den løser for kommunene.',
            'A presentation and a flyer were designed to explain the core features of KS Kunnskap, for use both externally and internally. The premise was that the reader knows nothing about the service beforehand, and should still come away with an overview of what it offers and which problems it solves for municipalities.'
          )}
        </p>

        <h3 className="ks-sub reveal">{t('Presentasjonen', 'The presentation')}</h3>
        <p className="ks-body reveal">
          {t(
            'Presentasjonen forklarer hva KS Kunnskap er, gevinstene ved å ta løsningen i bruk, og hvordan tjenesten er bygget opp. Jeg laget mockups som visualiserer løsningen i bruk, og ikoner for å bryte opp innholdet og gi visuell interesse for seeren.',
            'The presentation explains what KS Kunnskap is, the benefits of adopting it, and how the service is put together. I made mockups that show the platform in use, and icons to break up the content and give the viewer something to look at.'
          )}
        </p>

        <p className="ks-body reveal" style={{ marginTop: '1rem' }}>
          {t(
            'Vil du se hele presentasjonen, ligger den offentlig tilgjengelig hos KS Digital.',
            'If you want to see the whole presentation, it is publicly available from KS Digital.'
          )}
        </p>
        <a
          className="ks-cta reveal"
          href="https://ksdigital.no/wp-content/uploads/2026/08/Markedsmateriell_innslag-til-beslutningstakere-i-kommuner-og-fylkeskommuner.pdf"
          target="_blank"
          rel="noopener"
        >
          {t('Se hele presentasjonen (PDF)', 'See the full presentation (PDF)')}
          <span aria-hidden="true">↗</span>
        </a>

        <figure className="ks-figure reveal">
          <button
            type="button"
            className="ks-shot"
            onClick={() =>
              setZoomed({ image: presentationCover.image, alt: presentationCover.alt })
            }
            aria-label={t(
              'Vis forsidelysbildet i større format',
              'View the title slide at a larger size'
            )}
          >
            <img
              src={presentationCover.image}
              alt={presentationCover.alt}
              width={presentationCover.width}
              height={presentationCover.height}
              loading="lazy"
            />
          </button>
          <figcaption>
            {t(
              'Forsidelysbildet setter tonen for resten av presentasjonen: navnet, hvem plattformen er for, og de tre gevinstene som går igjen videre.',
              'The title slide sets the tone for the rest of the presentation: the name, who the platform is for, and the three benefits that recur throughout.'
            )}
          </figcaption>
        </figure>

        {/* Én mockup per fane, samme grep som på Storebrand-siden: teksten
            forklarer bildet som står under den, og bildet får hele rammens
            bredde i stedet for en halv rutenettspalte. */}
        <div className="ks-showcase reveal">
          <div className="ks-tabs">
            {presentationMockups.map((item, index) => (
              <button
                key={item.image}
                type="button"
                className={`ks-tab${index === activeMockup ? ' active' : ''}`}
                onClick={() => setActiveMockup(index)}
                aria-pressed={index === activeMockup}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="ks-showcase-body">
            <div className="ks-showcase-title">{mockup.title}</div>
            <p className="ks-showcase-desc">{mockup.desc}</p>
          </div>

          <button
            type="button"
            className={`ks-showcase-visual${mockup.narrow ? ' narrow' : ''}`}
            onClick={() => setZoomed({ image: mockup.image, alt: mockup.alt })}
            aria-label={t(
              `Vis ${mockup.title} i større format`,
              `View ${mockup.title} at a larger size`
            )}
          >
            <img
              src={mockup.image}
              alt={mockup.alt}
              width={mockup.width}
              height={mockup.height}
              loading="lazy"
            />
          </button>
        </div>

        <h3 className="ks-sub reveal">{t('Flyeren', 'The flyer')}</h3>
        <p className="ks-body reveal">
          {t(
            'Innholdet i presentasjonen ble omstrukturert til en flyer, som var etterspurt av kommunene. Her ble det viktig å bruke korte og konsise setninger som forklarte funksjonene. Klarspråk og visuell interesse var særlig aktuelt: en flyer leses stående, i forbifarten, av noen som ikke har bestemt seg for å sette seg inn i noe.',
            'The content of the presentation was restructured into a flyer, which the municipalities had asked for. Here it mattered to use short, concise sentences to explain the features. Plain language and visual interest were especially relevant: a flyer is read standing up, in passing, by someone who has not decided to engage with anything yet.'
          )}
        </p>

        <div className="ks-flyer">
          {flyer.map((page, index) => (
            <figure className={`ks-flyer-page ${revealClass(index, 2)}`} key={page.image}>
              <span className="ks-tag">{page.label}</span>
              <button
                type="button"
                className="ks-flyer-visual"
                onClick={() => setZoomed({ image: page.image, alt: page.alt })}
                aria-label={t(
                  `Vis ${page.label} av flyeren i større format`,
                  `View ${page.label} of the flyer at a larger size`
                )}
              >
                <img
                  src={page.image}
                  alt={page.alt}
                  width={page.width}
                  height={page.height}
                  loading="lazy"
                />
              </button>
              <figcaption>{page.note}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Felles lightbox for alle bildene som kan klikkes opp. */}
      {zoomed && (
        <div
          ref={lightboxRef}
          className="ks-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="ks-lightbox-close"
            aria-label={t('Lukk', 'Close')}
            onClick={closeLightbox}
          >
            ×
          </button>
          <img className="ks-lightbox-img" src={zoomed.image} alt={zoomed.alt} />
        </div>
      )}
    </main>
  );
}
