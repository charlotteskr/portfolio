// Innholdet på KS Kunnskap-siden. Kildene er presentasjonen som ble laget for
// eksternt og internt bruk (18 slides), og tekst- og bildeseksjonene fra Figma.
// Formuleringene fra Figma er skrevet om fra notatform til brødtekst, men
// meningen er beholdt. Fargene under er hentet fra fargepaletten i profilen.
//
// Datasettet bygges av en funksjon som tar imot t fra språkkonteksten:
// t('norsk', 'english'). Se mjospromenaden.js for begrunnelsen.
export function ksKunnskapData(t) {
  return {
    heroMeta: [
      { label: t('Rolle', 'Role'), value: t('Fagrådgiver', 'Specialist adviser') },
      { label: t('Periode', 'Period'), value: t('Nov. 2025 – d.d.', 'Nov 2025 – present') },
      { label: t('Organisasjon', 'Organisation'), value: 'KS Digital' },
      { label: t('Team', 'Team'), value: t('Team KS Kunnskap', 'The KS Kunnskap team') },
    ],

    // De tre løftene tjenesten selges på — går igjen i presentasjonen og på flyeren.
    pillars: [
      {
        title: t('Delingsfellesskap', 'A sharing community'),
        desc: t(
          'Felles kurskatalog der hele sektoren kan dele innhold. Innhold utvikles én gang, sammen, og blir tilgjengelig for alle.',
          'A shared course catalogue where the whole sector can contribute content. Content is developed once, together, and made available to everyone.'
        ),
      },
      {
        title: t('Kompetanseheving', 'Building competence'),
        desc: t(
          'Innebygget forfatterverktøy, arrangementsmodul og kvalitetssikrede kurs fra nasjonale og kommunale samarbeidspartnere.',
          'A built-in authoring tool, an events module, and quality-assured courses from national and municipal partners.'
        ),
      },
      {
        title: t('Helhetlig oppfølging', 'Joined-up follow-up'),
        desc: t(
          'Individuell startside, rapporter og teamoversikt gir både ansatte og ledere kontroll på egen og andres progresjon.',
          'A personal start page, reports and a team overview give both employees and managers a grip on their own progress and that of others.'
        ),
      },
    ],

    // Fargepaletten slik den er definert i profilen. HEX-verdiene er lest av
    // fargekartet, og deles i en bærende del og en lys del brukt til flater.
    palette: {
      core: [
        {
          hex: '#001A58',
          name: t('Marineblå', 'Navy'),
          role: t('Grunnfarge — tekst og mørke flater', 'Base colour — text and dark surfaces'),
        },
        {
          hex: '#714EEA',
          name: t('Lilla', 'Purple'),
          role: t(
            'Aksent — lenker, markeringer og logo',
            'Accent — links, highlights and the logo'
          ),
        },
        { hex: '#07604F', name: t('Grønn', 'Green'), role: t('Kategorifarge', 'Category colour') },
        { hex: '#F3DDA2', name: t('Gul', 'Yellow'), role: t('Kategorifarge', 'Category colour') },
        { hex: '#F4ECDF', name: t('Sand', 'Sand'), role: t('Bakgrunn', 'Background') },
      ],
      soft: [
        { hex: '#D0AEF4', name: t('Lys lilla', 'Light purple') },
        { hex: '#E8F7EA', name: t('Lys grønn', 'Light green') },
        { hex: '#F7E5E4', name: t('Lys rosa', 'Light pink') },
        { hex: '#F1F0EE', name: t('Lys grå', 'Light grey') },
      ],
    },

    // Hva jeg har hatt ansvar for. Brukes som kortrekke rett under konteksten,
    // og hvert punkt får sin egen seksjon lenger ned på siden.
    workAreas: [
      {
        icon: 'sitemap',
        title: t('Ressurssenter', 'Resource centre'),
        desc: t(
          'Konseptualiserte og funksjonsdefinerte en oversiktsside som samler all produktinformasjon på ett sted, og satte den opp teknisk i plattformen.',
          'Conceived and specified an overview page that gathers all the product information in one place, and set it up technically in the platform.'
        ),
      },
      {
        icon: 'puzzle',
        title: t('Miniatyrbilder og banner', 'Thumbnails and banners'),
        desc: t(
          'Utformet et visuelt system for kurskortene, slik at brukeren skiller kursene fra hverandre uten å måtte lese overskriftene.',
          'Designed a visual system for the course cards, so people can tell the courses apart without having to read the headings.'
        ),
      },
      {
        icon: 'code',
        title: t('Koding i HTML og CSS', 'Coding in HTML and CSS'),
        desc: t(
          'Bygde om widgets og webinnhold fra minimale standardformater til noe som er ryddigere å lese og mer visuelt interessant.',
          'Rebuilt widgets and web content from bare default formats into something tidier to read and more visually interesting.'
        ),
      },
      {
        icon: 'image',
        title: t('Bildebibliotek', 'Image library'),
        desc: t(
          'Laget 20 visuelt nøytrale illustrasjoner som kan brukes på tvers av kommuner, kontekster og kurs.',
          'Made 20 visually neutral illustrations that work across municipalities, contexts and courses.'
        ),
      },
      {
        icon: 'flyer',
        title: t('Markedsmateriell', 'Marketing material'),
        desc: t(
          'Presentasjon og flyer som forklarer tjenesten for noen som aldri har hørt om den — med egne mockups av løsningen.',
          'A presentation and a flyer explaining the service to someone who has never heard of it — with mockups of the platform made for the purpose.'
        ),
      },
    ],

    // Skjermbildet av ressurssenteret slik det ser ut i drift.
    resourceCentre: {
      image: '/bilder/ks-kunnskap/ressurssenter.webp',
      alt: t(
        'Ressurssenteret i KS Kunnskap: banner øverst, velkomsttekst, drop-in-møter, informasjon om markedsmateriell, og en spalte med nyheter og support til høyre',
        'The resource centre in KS Kunnskap: a banner at the top, a welcome text, drop-in meetings, information about marketing material, and a column of news and support on the right'
      ),
      width: 1223,
      height: 1600,
    },

    thumbGrid: {
      image: '/bilder/ks-kunnskap/miniatyrbilder-grid.webp',
      alt: t(
        'Rutenett med fjorten kurskort i KS Kunnskap, der hvert kort har eget ikon, egen kategoritekst og fargeflate',
        'A grid of fourteen course cards in KS Kunnskap, each with its own icon, category label and colour field'
      ),
      width: 2000,
      height: 1817,
    },

    // Prøvekortet som brukes til å forklare oppbyggingen. Innholdsprodusent er
    // valgt fordi det er den eneste rollen med nummererte læringsløp, så alle seks
    // elementene er synlige samtidig. Markørene plasseres i prosent av bildet, som
    // har fast 16:9-format — da sitter de riktig i alle bredder.
    anatomySample: {
      image: '/bilder/ks-kunnskap/miniatyr-innholdsprodusent.webp',
      alt: t(
        'Miniatyrbilde for læringsløpet «Om rollen — Innholdsprodusent»: gråblå flate med marineblå bølgeformer, KS Digital-logo øverst til venstre, tallet 1 i en sirkel øverst til høyre, og et personikon over tittelen',
        'The thumbnail for the learning path “About the role — Content producer”: a grey-blue field with navy wave shapes, the KS Digital logo top left, the number 1 in a circle top right, and a person icon above the title'
      ),
      width: 1280,
      height: 720,
    },

    // Oppbyggingen av et miniatyrbilde. Hvert element bærer én bestemt opplysning,
    // og til sammen er det systemet som gjør at kortene kan skilles fra hverandre
    // uten at overskriften leses. x/y er markørens plassering på prøvekortet.
    thumbAnatomy: [
      {
        num: '01',
        part: t('Logo', 'Logo'),
        place: t('Øverst til venstre', 'Top left'),
        x: 14, y: 11.5,
        desc: t(
          'KS Digital-logoen står i samme hjørne på alle miniatyrbildene, og signaliserer kvalitet og eierskap.',
          'The KS Digital logo sits in the same corner on every thumbnail, signalling quality and ownership.'
        ),
      },
      {
        num: '02',
        part: t('Ikon', 'Icon'),
        place: t('Midt i flaten', 'Centre of the field'),
        x: 39, y: 34,
        desc: t(
          'Ikonet sier noe om innholdet. Her et personikon for en rolleintroduksjon — andre kort har studenthatt for opplæring eller sprøyte og hetteglass for legemiddelopplæring.',
          'The icon says something about the content. Here a person icon for a role introduction — other cards use a mortarboard for training, or a syringe and vial for medication training.'
        ),
      },
      {
        num: '03',
        part: t('Tittel', 'Title'),
        place: t('Under ikonet', 'Below the icon'),
        x: 70, y: 53,
        desc: t(
          'Hovedteksten forteller hva læringsløpet handler om. Den er satt i versaler, så den leses raskt i et lite format.',
          'The main text says what the learning path is about. It is set in capitals so it reads quickly at a small size.'
        ),
      },
      {
        num: '04',
        part: t('Undertittel', 'Subtitle'),
        place: t('Under tittelen', 'Below the title'),
        x: 74.5, y: 69,
        desc: t(
          'Undertittelen sier hvem læringsløpet er for — Ansatte, Leder, Fagansvarlig, Innholdsprodusent eller Områdeadministrator.',
          'The subtitle says who the learning path is for — Employee, Manager, Subject lead, Content producer or Area administrator.'
        ),
      },
      {
        num: '05',
        part: t('Farge', 'Colour'),
        place: t('Flaten og bølgene', 'The field and the waves'),
        x: 80, y: 89,
        desc: t(
          'Hver rolle er gitt en farge, slik at de er lett gjenkjennelige. Bølgen gir visuell interesse og brukes igjen i bannerne.',
          'Each role is given a colour, so they are easy to recognise. The wave adds visual interest and comes back in the banners.'
        ),
      },
      {
        num: '06',
        part: t('Nummer', 'Number'),
        place: t('Øverst til høyre', 'Top right'),
        x: 79, y: 13,
        desc: t(
          'Roller med flere læringsløp får dem nummerert i kronologisk rekkefølge, så det er tydelig hva man tar først. Innholdsprodusent har ni.',
          'Roles with several learning paths have them numbered in order, so it is clear which to take first. Content producer has nine.'
        ),
      },
    ],

    // Systemet brukt på hver rolle. Miniatyrbildet møter deg i kurskatalogen,
    // banneret på toppen av rollens egen inngang — samme farge begge steder.
    roleSets: [
      {
        role: t('Ansatte', 'Employees'),
        tint: '#714EEA',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-ansatt.webp',
          alt: t(
            'Miniatyrbilde i lilla med studenthatt-ikon, tittelen «Opplæring» og undertittelen «Ansatte»',
            'Purple thumbnail with a mortarboard icon, the title “Training” and the subtitle “Employees”'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-ansatt.webp',
          alt: t(
            'Bredt banner med bølgeformer i to lilla toner',
            'A wide banner with wave shapes in two shades of purple'
          ),
        },
      },
      {
        role: t('Leder', 'Manager'),
        tint: '#F3DDA2',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-leder.webp',
          alt: t(
            'Miniatyrbilde i gult med personikon, tittelen «Opplæring» og undertittelen «Leder»',
            'Yellow thumbnail with a person icon, the title “Training” and the subtitle “Manager”'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-leder.webp',
          alt: t(
            'Bredt banner med bølgeformer i gult og off-white',
            'A wide banner with wave shapes in yellow and off-white'
          ),
        },
      },
      {
        role: t('Fagansvarlig', 'Subject lead'),
        tint: '#D0AEF4',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-fagansvarlig.webp',
          alt: t(
            'Miniatyrbilde i lys lilla med personikon, tittelen «Opplæring» og undertittelen «Fagansvarlig»',
            'Light purple thumbnail with a person icon, the title “Training” and the subtitle “Subject lead”'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-fagansvarlig.webp',
          alt: t(
            'Bredt banner med bølgeformer i lys lilla og lavendel',
            'A wide banner with wave shapes in light purple and lavender'
          ),
        },
      },
      {
        role: t('Innholdsprodusent', 'Content producer'),
        tint: '#001A58',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-innholdsprodusent.webp',
          alt: t(
            'Miniatyrbilde i gråblå med personikon, tittelen «Om rollen», undertittelen «Innholdsprodusent» og tallet 1',
            'Grey-blue thumbnail with a person icon, the title “About the role”, the subtitle “Content producer” and the number 1'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-innholdsprodusent.webp',
          alt: t(
            'Bredt banner med bølgeformer i marineblå og gråblå',
            'A wide banner with wave shapes in navy and grey-blue'
          ),
        },
      },
      {
        role: t('Områdeadministrator', 'Area administrator'),
        tint: '#07604F',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-omradeadmin.webp',
          alt: t(
            'Miniatyrbilde i grønt med personikon, tittelen «Opplæring» og undertittelen «Områdeadministrator»',
            'Green thumbnail with a person icon, the title “Training” and the subtitle “Area administrator”'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-omradeadmin.webp',
          alt: t(
            'Bredt banner med bølgeformer i to grønne toner',
            'A wide banner with wave shapes in two shades of green'
          ),
        },
      },
      {
        role: t('Generell', 'General'),
        tint: '#A8A499',
        thumb: {
          image: '/bilder/ks-kunnskap/miniatyr-generell.webp',
          alt: t(
            'Miniatyrbilde i varmgrå med ikon av sprøyte og hetteglass, tittelen «Legemiddelopplæring» og undertittelen «Håndtering»',
            'Warm grey thumbnail with a syringe and vial icon, the title “Medication training” and the subtitle “Handling”'
          ),
        },
        banner: {
          image: '/bilder/ks-kunnskap/banner-generell.webp',
          alt: t(
            'Bredt banner med bølgeformer i varmgrå og off-white',
            'A wide banner with wave shapes in warm grey and off-white'
          ),
        },
      },
    ],

    // Illustrasjonene fra bildebiblioteket. Levert som SVG, så de holder seg
    // skarpe uansett hvor de brukes.
    illustrations: [
      {
        image: '/bilder/ks-kunnskap/avatarer.svg',
        alt: t(
          'Fire tegnede avatarer med ulike ansiktsuttrykk: en som peker, en som tenker, en som gir tommel opp, og en som holder en mobil',
          'Four drawn avatars with different expressions: one pointing, one thinking, one giving a thumbs up, and one holding a phone'
        ),
        caption: t(
          'Mennesker med ulike ansiktsuttrykk, til bruk i kursdialoger og eksempler.',
          'People with a range of expressions, for use in course dialogue and examples.'
        ),
      },
      {
        image: '/bilder/ks-kunnskap/illustrasjon-1.svg',
        alt: t(
          'To illustrasjoner: en gruppe mennesker med rullestol, førerhund og et hjerte, og en husrekke med tre',
          'Two illustrations: a group of people with a wheelchair, a guide dog and a heart, and a row of houses with a tree'
        ),
        caption: t(
          'Situasjoner fra kommunale tjenesteområder — helse, omsorg og lokalsamfunn.',
          'Situations from municipal service areas — health, care and local community.'
        ),
      },
      {
        image: '/bilder/ks-kunnskap/illustrasjon-2.svg',
        alt: t(
          'Tre illustrasjoner av gjenstander: en åpen bok, en bærbar datamaskin og en studenthatt',
          'Three illustrations of objects: an open book, a laptop and a mortarboard'
        ),
        caption: t(
          'Gjenstander og symboler til bruk i leksjoner laget i leksjonsstudio.',
          'Objects and symbols for use in lessons built in the lesson studio.'
        ),
      },
    ],

    // Flyeren i to sider. Innholdet fra presentasjonen strukturert om til ett ark.
    flyer: [
      {
        image: '/bilder/ks-kunnskap/flyer-side1.webp',
        alt: t(
          'Flyer side 1: bilde av en person med mobil, mockup av plattformen, tittelen KS Kunnskap og en kort beskrivelse med QR-kode',
          'Flyer page 1: a photo of someone with a phone, a mockup of the platform, the title KS Kunnskap and a short description with a QR code'
        ),
        label: t('Side 1', 'Page 1'),
        note: t(
          'Forsiden svarer på det første spørsmålet: hva er dette, og hvem er det for?',
          'The front answers the first question: what is this, and who is it for?'
        ),
        width: 840,
        height: 1190,
      },
      {
        image: '/bilder/ks-kunnskap/flyer-side2.webp',
        alt: t(
          'Flyer side 2: åtte punkter med ikoner, gruppert rundt to fargede sirkler med temaene helhetlig oppfølging og engasjerende læring',
          'Flyer page 2: eight points with icons, grouped around two coloured circles for the themes joined-up follow-up and engaging learning'
        ),
        label: t('Side 2', 'Page 2'),
        note: t(
          'Baksiden bryter funksjonaliteten ned i åtte korte punkter, gruppert i to temaer.',
          'The back breaks the functionality into eight short points, grouped under two themes.'
        ),
        width: 840,
        height: 1190,
      },
    ],

    // Tittelbildet fra presentasjonen. Ligger over mockupene som en forsmak på
    // hva lenka til PDF-en åpner.
    presentationCover: {
      image: '/bilder/ks-kunnskap/presentasjon-forside.webp',
      alt: t(
        'Forsidelysbildet i presentasjonen: KS Kunnskap med undertittelen «Læringsplattform for kommuner og fylkeskommuner», en mockup av plattformen på bærbar datamaskin og mobil over et foto av en person med hodetelefoner, og stikkordene Delingsfellesskap, Kompetanseheving og Helhetlig oppfølging nederst',
        'The title slide of the presentation: KS Kunnskap with the subtitle “Learning platform for municipalities and county authorities”, a mockup of the platform on a laptop and a phone over a photo of someone wearing headphones, and the keywords sharing community, building competence and joined-up follow-up along the bottom'
      ),
      width: 1406,
      height: 787,
    },

    // Mockupene som ble laget for presentasjonen for å vise løsningen i bruk.
    mockups: [
      {
        image: '/bilder/ks-kunnskap/mockup-forside.webp',
        alt: t(
          'Mockup av KS Kunnskap: innloggingssiden på en bærbar datamaskin, med startsiden og Mine læringsløp i et vindu foran',
          'Mockup of KS Kunnskap: the login page on a laptop, with the start page and My learning paths in a window in front'
        ),
        title: t('Forsiden', 'The front page'),
        desc: t(
          'Innlogging og startside — det første brukeren møter i plattformen.',
          'Login and start page — the first thing anyone meets in the platform.'
        ),
        width: 1800,
        height: 1063,
      },
      {
        image: '/bilder/ks-kunnskap/mockup-kurskatalog.webp',
        alt: t(
          'Mockup på bærbar datamaskin av felles kurskatalog med kurskort i rutenett',
          'Laptop mockup of the shared course catalogue, with course cards in a grid'
        ),
        title: t('Felles kurskatalog', 'Shared course catalogue'),
        desc: t(
          'Kvalitetssikrede kurs fra hele sektoren, samlet ett sted.',
          'Quality-assured courses from across the sector, gathered in one place.'
        ),
        width: 1800,
        height: 1225,
      },
      {
        image: '/bilder/ks-kunnskap/mockup-legemiddel.webp',
        alt: t(
          'To mockups av legemiddelhåndteringskurset: modulliste på bærbar datamaskin og en åpen leksjon i nettleservindu',
          'Two mockups of the medication handling course: the module list on a laptop, and an open lesson in a browser window'
        ),
        title: t('Legemiddelhåndtering', 'Medication handling'),
        desc: t(
          'Kurset med tilhørende passeringstest, vist som modulliste og åpen leksjon.',
          'The course and its qualifying test, shown as a module list and as an open lesson.'
        ),
        width: 1800,
        height: 1058,
      },
      {
        image: '/bilder/ks-kunnskap/mockup-leksjonsstudio.webp',
        alt: t(
          'Mockup av leksjonsstudio med lysbildeliste til venstre og en åpen leksjon under redigering',
          'Mockup of the lesson studio, with a slide list on the left and a lesson open for editing'
        ),
        title: t('Leksjonsstudio', 'Lesson studio'),
        desc: t(
          'Forfatterverktøyet der kommunene bygger egne kurs av tekst, bilde, video og oppgaver.',
          'The authoring tool where municipalities build their own courses from text, images, video and exercises.'
        ),
        width: 1800,
        height: 1290,
      },
      {
        image: '/bilder/ks-kunnskap/mockup-mobil.webp',
        alt: t(
          'Mockup på mobil av mine læringsløp i KS Kunnskap',
          'Phone mockup of My learning paths in KS Kunnskap'
        ),
        title: t('På mobil', 'On a phone'),
        desc: t(
          'Plattformen fungerer på PC, nettbrett og mobil.',
          'The platform works on computer, tablet and phone.'
        ),
        width: 444,
        height: 900,
        narrow: true,
      },
    ],
  };
}
