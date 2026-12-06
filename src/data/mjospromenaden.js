// Innholdet på Mjøspromenaden-siden. Lå tidligere som gjentakende markup i
// mjospromenaden.html — her ligger det som data, slik at JSX-en bare beskriver
// oppsettet én gang per seksjon.
//
// Datasettet bygges av en funksjon som tar imot t fra språkkonteksten:
// t('norsk', 'english'). Da står oversettelsen rett ved originalen, og bilder,
// farger og struktur finnes bare én gang — uansett hvor mange språk siden får.
export function mjospromenadenData(t) {
  return {
    processPhases: [
      {
        tag: t('Fase 01', 'Phase 01'),
        title: t('Forberede', 'Prepare'),
        accent: 'var(--coral)',
        methods: [
          t('Gantt-diagram', 'Gantt chart'),
          t('Aktøranalyse', 'Stakeholder analysis'),
          t('Kjernemodell', 'Core model'),
          t('Intervjuguide', 'Interview guide'),
        ],
      },
      {
        tag: t('Fase 02', 'Phase 02'),
        title: t('Forstå', 'Understand'),
        accent: 'var(--sky)',
        methods: [
          t('Brukerintervju', 'User interviews'),
          t('Konkurranseanalyse', 'Competitive analysis'),
          t('Kognitiv kartlegging', 'Cognitive mapping'),
          t('Tjenestesafari', 'Service safari'),
          t('Litteratursøk', 'Literature review'),
        ],
      },
      {
        tag: t('Fase 03', 'Phase 03'),
        title: t('Definere', 'Define'),
        accent: 'var(--orange)',
        methods: [
          t('Hvordan kan vi …?', 'How might we …?'),
          t('Personas', 'Personas'),
          t('Tjenestekart', 'Service map'),
        ],
      },
      {
        tag: t('Fase 04', 'Phase 04'),
        title: t('Ideere', 'Ideate'),
        accent: 'var(--pink)',
        methods: [
          t('Workshop / brainwriting', 'Workshop / brainwriting'),
          t('Effekt/innsats-matrise', 'Impact/effort matrix'),
          t('Prioriteringsskjema', 'Prioritisation matrix'),
          t('MoSCoW', 'MoSCoW'),
        ],
      },
      {
        tag: t('Fase 05', 'Phase 05'),
        title: t('Prototype & Test', 'Prototype & test'),
        accent: 'var(--yellow)',
        methods: [
          t('Konseptpresentasjon', 'Concept presentation'),
          t('Lavterskel prototyper', 'Low-fidelity prototypes'),
          t('Brukervennlighetstest', 'Usability testing'),
        ],
      },
    ],

    insights: [
      {
        icon: 'interview',
        color: 'var(--coral)',
        title: t('Brukerintervju', 'User interviews'),
        desc: t(
          'Vi gjennomførte fire intervjuer for å forstå bruk og behov for informasjon og navigering relatert til Mjøspromenaden.',
          'We ran four interviews to understand how the promenade is used, and what people need in terms of information and wayfinding.'
        ),
      },
      {
        icon: 'puzzle',
        color: 'var(--sky)',
        title: t('Kognitiv kartlegging', 'Cognitive mapping'),
        desc: t(
          'Intervjudeltakerne ble bedt om å tegne Mjøspromenaden som de definerte den — tegningene avdekket store variasjoner i oppfatning.',
          'Participants were asked to draw Mjøspromenaden as they themselves defined it — the drawings revealed just how differently people picture it.'
        ),
      },
      {
        icon: 'chart',
        color: 'var(--orange)',
        title: t('Konkurranseanalyse', 'Competitive analysis'),
        desc: t(
          'Vi undersøkte nærliggende reisemål for å avdekke fordeler og ulemper med informasjonen som presenteres for besøkende.',
          'We looked at nearby destinations to find the strengths and weaknesses in how they present information to visitors.'
        ),
      },
      {
        icon: 'compass',
        color: 'var(--pink)',
        title: t('Tjenestesafari', 'Service safari'),
        desc: t(
          'Vi undersøkte hvordan Mjøspromenaden opplevdes som besøkende, med utgangspunkt i navigering fra Gjøvik skysstasjon.',
          'We experienced the promenade as visitors would, starting from navigating our way out of Gjøvik transport hub.'
        ),
      },
      {
        icon: 'phone',
        color: 'var(--yellow)',
        title: t('Digital befaring', 'Digital site review'),
        desc: t(
          'Kartlegging av informasjon tilgjengelig via Google Maps, samt gjennomgang av informasjon på Gjøvik kommunes nettsider.',
          'A review of what information is available through Google Maps, alongside the content on the Gjøvik municipality website.'
        ),
      },
      {
        icon: 'book',
        color: 'var(--sky)',
        title: t('Litteratursøk', 'Literature review'),
        desc: t(
          'Gjennomgang av relevante forelesninger og litteratur for å få et dypere og mer nyansert bilde av temaet.',
          'Going through relevant lectures and literature to build a deeper and more nuanced picture of the subject.'
        ),
      },
    ],

    findings: [
      {
        label: t('Funn 01', 'Finding 01'),
        title: t('Uklare grenser for området', 'Unclear boundaries'),
        desc: t(
          'Det er stor variasjon i hva som oppfattes som Mjøspromenaden, og det er uklart hvor den egentlig starter og slutter.',
          'People disagree widely about what counts as Mjøspromenaden, and it is unclear where it actually begins and ends.'
        ),
      },
      {
        label: t('Funn 02', 'Finding 02'),
        title: t('Geografisk uoversiktlighet', 'Hard to grasp geographically'),
        desc: t(
          'Mjøspromenaden er vanskelig å få oversikt over og mangler markører som gjør det enkelt å identifisere og finne korrekt informasjon.',
          'The area is hard to get an overview of, and lacks the markers that would make it easy to identify and find the right information.'
        ),
      },
      {
        label: t('Funn 03', 'Finding 03'),
        title: t('Vanskelig å orientere seg', 'Difficult to orient yourself'),
        desc: t(
          'Det finnes lite eller ingen selvorientering på området. Studenter har behov for bekreftelse av sine omgivelser og opplever usikkerhet.',
          'There is little or no way to orient yourself on site. Students need their surroundings confirmed, and feel uncertain without it.'
        ),
      },
      {
        label: t('Funn 04', 'Finding 04'),
        title: t('Mangelfull informasjonsdeling', 'Information is not shared'),
        desc: t(
          'Det er lite informasjon om hva Mjøspromenaden er som et område, og hva den byr på for dem som benytter den.',
          'There is little information about what Mjøspromenaden is as an area, and what it offers the people who use it.'
        ),
      },
      {
        label: t('Funn 05', 'Finding 05'),
        title: t('Digitale kart fungerer ikke godt nok', 'Digital maps fall short'),
        desc: t(
          'Digitale kart er ofte lite hensiktsmessige for å navigere til og i området — informasjonen er mangelfull og funksjonelt begrenset.',
          'Digital maps are often poorly suited to navigating to and around the area — the information is incomplete and functionally limited.'
        ),
      },
      {
        label: t('Funn 06', 'Finding 06'),
        title: t('Utydelig navnebruk', 'Inconsistent naming'),
        desc: t(
          'Området omtales med ulike navn, både i Gjøvik kommune og i stedsnavn, noe som bidrar til en uklar identitet.',
          'The area goes by several different names, both within the municipality and in local place names, which blurs its identity.'
        ),
      },
    ],

    personas: [
      {
        variant: 'p1',
        portrait: '/bilder/emilie.svg',
        name: 'Emilie Møller',
        age: t('25 år — Student i Gjøvik', '25 — Student in Gjøvik'),
        needs: [
          t(
            'Kortfattet informasjon om hva som er på Mjøspromenaden',
            'Brief, to-the-point information about what is on the promenade'
          ),
          t(
            'Tydelig og lett navigering fra skysstasjonen',
            'Clear, easy wayfinding from the transport hub'
          ),
          t('Område som er mer adskilt', 'An area that feels more set apart'),
          t('Bilder av området på nett', 'Photos of the area online'),
        ],
        challenges: [
          t('Støy og mennesker gjør henne stresset', 'Noise and crowds stress her out'),
          t("Vet ikke om regler for området", 'Does not know the rules for the area'),
          t(
            'Blir lett forvirret og har dårlig oppmerksomhet',
            'Is easily confused and struggles to hold her attention'
          ),
          t(
            'Finner ikke info på Gjøvik kommune sin nettside',
            'Cannot find the information on the municipality website'
          ),
        ],
      },
      {
        variant: 'p2',
        portrait: '/bilder/wiliam.svg',
        name: 'William Pham',
        age: t('23 år — Student i Gjøvik', '23 — Student in Gjøvik'),
        needs: [
          t('Bekreftelse underveis i navigeringen', 'Confirmation along the way while navigating'),
          t(
            'Tilstrekkelig informasjon fra Google Maps',
            'Enough information in Google Maps to go on'
          ),
          t('En plass å henge med venner', 'Somewhere to hang out with friends'),
          t(
            'Informasjon og forutsigbare åpningstider',
            'Information and predictable opening hours'
          ),
        ],
        challenges: [
          t(
            'Vet lite om Gjøvik og er ikke kjent i byen',
            'Knows little about Gjøvik and does not know his way around'
          ),
          t(
            'Er avhengig/låst til telefonen for å navigere',
            'Depends entirely on his phone to navigate'
          ),
          t(
            'Er usikker på om det er lov å fiske ved Mjøspromenaden',
            'Is unsure whether fishing is allowed along the promenade'
          ),
          t('Vet ikke hvor toalettet ligger', 'Does not know where the toilets are'),
        ],
      },
    ],

    protoComponents: [
      {
        tab: t('Logo', 'Logo'),
        color: 'var(--coral)',
        image: '/bilder/Logo.svg',
        width: 460,
        height: 142,
        alt: t('Logo', 'Logo'),
        // Logoen og stedsnavnene er SVG-er uten egen luft rundt seg, så rammen
        // legger på litt padding for at de ikke skal gå kant i kant.
        padded: true,
        title: t('Logo', 'Logo'),
        desc: t(
          'En tydelig logo for Mjøspromenaden, med en visuell profil som matcher Gjøvik kommunes grafiske profil — bygger gjenkjennelse og styrker identiteten til området på tvers av alle flater.',
          'A distinct logo for Mjøspromenaden, visually aligned with the Gjøvik municipality brand — it builds recognition and strengthens the identity of the area across every surface.'
        ),
        tags: [
          t('Visuell identitet', 'Visual identity'),
          t('Merkevare', 'Branding'),
          t('Gjenkjennelse', 'Recognition'),
        ],
      },
      {
        tab: t('Stedsnavn og landemerke', 'Place names and landmarks'),
        color: 'var(--pink)',
        image: '/bilder/Stedsnavn.svg',
        width: 480,
        height: 280,
        alt: t('Stedsnavn og landemerke', 'Place names and landmarks'),
        padded: true,
        title: t('Stedsnavn & landemerke', 'Place names & landmarks'),
        desc: t(
          'Enhetlig bruk av stedsnavn for landemerkene langs Mjøspromenaden — Skibladnerbrygga, Gjøvikstranda, Fredvika, Pulsodden og Rambekkvika — gir området en tydelig identitet og gjør det lettere å referere til og finne frem mellom de ulike stedene.',
          'Consistent place names for the landmarks along the promenade — Skibladnerbrygga, Gjøvikstranda, Fredvika, Pulsodden and Rambekkvika — give the area a clear identity and make it easier to refer to and find your way between the different spots.'
        ),
        tags: [
          t('Stedsidentitet', 'Place identity'),
          t('Navnebruk', 'Naming'),
          t('Landemerker', 'Landmarks'),
        ],
      },
      {
        tab: t('Områdekart', 'Area map'),
        color: 'var(--sky)',
        image: '/bilder/omradekart.webp',
        width: 1400,
        height: 989,
        alt: t('Områdekart', 'Area map'),
        title: t('Områdekart', 'Area map'),
        desc: t(
          'Et tilgjengelig kart over Mjøspromenaden med tydelige stedsnavn og landemerker, designet for bruk i skiltstolper, brosjyrer og digitale flater.',
          'An accessible map of Mjøspromenaden with clear place names and landmarks, designed to work on signposts, in brochures and on digital surfaces.'
        ),
        tags: [
          t('Kartdesign', 'Map design'),
          t('Stedsnavn', 'Place names'),
          t('Tilgjengelighet', 'Accessibility'),
        ],
      },
      {
        tab: t('Skiltstolpe', 'Signpost'),
        color: 'var(--orange)',
        image: '/bilder/skiltstolpe.webp',
        width: 1000,
        height: 985,
        alt: t(
          'Skiltstolpe langs Mjøspromenaden med retning og avstand til Skibladnerbrygga, Rambekkvika, Pulsodden og Gjøvikstranda',
          'Signpost along Mjøspromenaden showing the direction and distance to Skibladnerbrygga, Rambekkvika, Pulsodden and Gjøvikstranda'
        ),
        title: t('Skiltstolpe', 'Signpost'),
        desc: t(
          'Fysisk infoskilt og veifinning plassert langs Mjøspromenaden viser avstand og retning til ulike deler på området. Tilgjengeliggjør og bekrefter navigering på Mjøspromenaden.',
          'Physical signage placed along the promenade shows the distance and direction to the different parts of the area — making wayfinding both possible and continually confirmed.'
        ),
        tags: [
          t('Fysisk skilting', 'Physical signage'),
          t('Wayfinding', 'Wayfinding'),
          t('Stedsidentitet', 'Place identity'),
        ],
      },
      {
        tab: t('Gjøvikkommune.no', 'Gjøvikkommune.no'),
        color: 'var(--yellow)',
        image: '/bilder/gjovikkommune.webp',
        width: 1400,
        height: 1400,
        alt: t('Gjøvikkommune.no', 'Gjøvikkommune.no'),
        title: t('Gjøvikkommune.no', 'Gjøvikkommune.no'),
        desc: t(
          'Alt på ett sted — informasjon om Mjøspromenaden samles og oppdateres jevnlig på kommunens nettside, slik at studenter har én pålitelig kilde å gå til for å lære om området, aktiviteter og fasiliteter.',
          'Everything in one place — information about the promenade is gathered and kept up to date on the municipality website, giving students one reliable source for the area, its activities and its facilities.'
        ),
        tags: [
          t('Nettside', 'Website'),
          t('Informasjonsarkitektur', 'Information architecture'),
          t('Oppdatert innhold', 'Up-to-date content'),
        ],
      },
      {
        tab: t('Google Maps', 'Google Maps'),
        color: 'var(--pink)',
        image: '/bilder/googlemaps.webp',
        width: 678,
        height: 678,
        alt: t(
          'Mobil som viser søk etter Mjøspromenaden i Google Maps',
          'Phone showing a search for Mjøspromenaden in Google Maps'
        ),
        title: t('Google Maps', 'Google Maps'),
        desc: t(
          'Alle informasjonspunkter — Skibladnerbrygga, Gjøvikstranda, Fredvika, Pulsodden og Rambekkvika — merkes med navn, kategori og beskrivelse, slik at brukere kan navigere både digitalt og fysisk med trygghet.',
          'Every point of interest — Skibladnerbrygga, Gjøvikstranda, Fredvika, Pulsodden and Rambekkvika — is tagged with a name, a category and a description, so people can navigate confidently both digitally and on foot.'
        ),
        tags: [
          t('Digitalt kart', 'Digital map'),
          t('Stedsmerking', 'Place tagging'),
          t('Navigasjon', 'Navigation'),
        ],
      },
      {
        tab: t('Brosjyre', 'Brochure'),
        color: 'var(--coral)',
        image: '/bilder/brosjyre.webp',
        width: 1400,
        height: 1050,
        alt: t('Brosjyre', 'Brochure'),
        title: t('Brosjyre', 'Brochure'),
        desc: t(
          'En kompakt og informativ brosjyre gir studenttilflyttere en rask oversikt over Mjøspromenaden, stedsnavn og hva de kan oppleve — distribueres via campus og kommunens informasjonskanaler.',
          'A compact, informative brochure gives newly arrived students a quick overview of the promenade, its place names and what there is to do — distributed through campus and the municipality information channels.'
        ),
        tags: [
          t('Print', 'Print'),
          t('Visuell identitet', 'Visual identity'),
          t('Distribusjon', 'Distribution'),
        ],
      },
    ],

    // De to som skrev bacheloroppgaven. `me` markerer meg og styrer «Meg»-merket,
    // på samme måte som på smArt- og Storebrand-siden.
    team: [
      { name: 'Charlotte Skråmestø', role: t('Tjenestedesigner', 'Service designer'), me: true },
      { name: 'Hedda S. Undseth', role: t('Tjenestedesigner', 'Service designer') },
    ],

    heroMeta: [
      { label: t('Rolle', 'Role'), value: t('Tjenestedesigner', 'Service designer') },
      { label: t('Tidsbruk', 'Duration'), value: t('4 måneder', '4 months') },
      { label: t('Kontekst', 'Context'), value: t('Bacheloroppgave', "Bachelor's thesis") },
      { label: t('Oppdragsgiver', 'Client'), value: t('Gjøvik kommune', 'Gjøvik municipality') },
    ],
  };
}
