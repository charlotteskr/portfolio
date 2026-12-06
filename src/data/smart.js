// Innholdet på smArt-siden. Kilden er de seks plakatene fra prosjektet, som
// er skrevet på engelsk. Teksten ble først oversatt til norsk for å være
// konsistent med resten av porteføljen, og den engelske versjonen her ligger
// tett opp mot plakatenes egne formuleringer igjen.
//
// Datasettet bygges av en funksjon som tar imot t fra språkkonteksten:
// t('norsk', 'english'). Se mjospromenaden.js for begrunnelsen.
export function smartData(t) {
  return {
    heroMeta: [
      { label: t('Rolle', 'Role'), value: t('UX-designer', 'UX designer') },
      { label: t('Tidsbruk', 'Duration'), value: t('4 måneder', '4 months') },
      { label: t('Kontekst', 'Context'), value: t('Skoleoppgave i IoT', 'IoT course project') },
      {
        label: t('Leveranse', 'Deliverable'),
        value: t('Interaktiv utstilling', 'Interactive exhibition'),
      },
    ],

    // Mitt eget bidrag står for seg selv over lista, så teamtabellen bare er de
    // fem andre.
    myContribution: [
      t(
        'Arbeidet mitt besto av research og innsiktsarbeid, brainstorming, fasilitering av workshoper og strukturering av funnene.',
        'My work covered research and insight gathering, brainstorming, facilitating workshops and structuring what we found.'
      ),
      t(
        'Hovedvekten lå på det visuelle og grafiske i prosjektet og produktet. Jeg laget moodboards og la fram ulike fargekombinasjoner, typografi og sammensetninger av elementer som designteamet kunne ta stilling til.',
        'The main emphasis was the visual and graphic side of both the project and the product. I built moodboards and put forward colour combinations, typography and layouts for the design team to decide on.'
      ),
      t(
        'I tillegg laserkuttet jeg en bilderamme og 3D-printet en mobilholder til utstillingen. Til selve utstillingen designet jeg to plakater, tegnet egne illustrasjoner og andre visuelle elementer som forklarer prosjektet, og utviklet prototypen for galleriveggen.',
        'I also laser-cut a picture frame and 3D-printed a phone holder for the exhibition. For the exhibition itself I designed two posters, drew the illustrations and other visual elements that explain the project, and built the prototype for the gallery wall.'
      ),
    ],

    team: [
      { name: 'Jakob W. Putkowski', role: t('UX-design', 'UX design') },
      { name: 'Hedda S. Undseth', role: t('UX-design', 'UX design') },
      { name: 'Andreas Christiansen', role: t('Fullstack', 'Full stack') },
      { name: 'Christopher Ngo', role: t('Frontend', 'Front end') },
      { name: 'Ola Nikolai Skjeret', role: t('Backend', 'Back end') },
    ],

    processPhases: [
      {
        tag: t('Fase 01', 'Phase 01'),
        title: 'Discover',
        accent: 'var(--phase-discover)',
        desc: t(
          'Forstå brukerens perspektiv og behov gjennom research og innsiktsmetoder.',
          'Understand the user perspective and their needs through research and insight methods.'
        ),
        methods: [
          t('Brukerintervju', 'User interviews'),
          t('Affinitetsdiagram', 'Affinity diagram'),
          t('Ekspertintervju', 'Expert interview'),
          t('Hypotesebygger', 'Hypothesis building'),
        ],
      },
      {
        tag: t('Fase 02', 'Phase 02'),
        title: 'Define',
        accent: 'var(--phase-define)',
        desc: t(
          'Ramme inn problemet på nytt og definere brukerflyten for løsningen.',
          'Reframe the problem and define the user flow for the solution.'
        ),
        methods: [
          t('Hovedfunn', 'Key findings'),
          t('Problemstilling', 'Problem statement'),
          t('Brukerflyt', 'User flow'),
          t('Konkurrentanalyse', 'Competitor analysis'),
          t('Brainstorming', 'Brainstorming'),
          t('Kunstbefaring', 'Art field trip'),
        ],
      },
      {
        tag: t('Fase 03', 'Phase 03'),
        title: 'Develop',
        accent: 'var(--phase-develop)',
        desc: t(
          'Prioritere krav, vurdere styringsalternativer og utvikle wireframes.',
          'Prioritise requirements, weigh up the control options and develop wireframes.'
        ),
        methods: [
          t('MoSCoW', 'MoSCoW'),
          t('Kontrollervurdering', 'Controller assessment'),
          t('Wireframes', 'Wireframes'),
          t('Visuell identitet', 'Visual identity'),
        ],
      },
      {
        tag: t('Fase 04', 'Phase 04'),
        title: 'Deliver',
        accent: 'var(--phase-deliver)',
        desc: t(
          'Bygge og sette sammen den ferdige utstillingen med AI og Web of Things.',
          'Build and assemble the finished exhibition using AI and Web of Things.'
        ),
        methods: [
          t('Ferdig grensesnitt', 'Finished interface'),
          t('Fysiske elementer', 'Physical elements'),
          t('WoT-oppsett', 'WoT setup'),
          t('Plakater', 'Posters'),
        ],
      },
    ],

    // Seks kort i tre spalter. Fargene sykler gjennom de fire fasefargene i
    // rekkefølge, slik at ingen naboer i rutenettet får samme farge.
    insights: [
      {
        icon: 'notes',
        color: 'var(--phase-discover)',
        title: t('Brainstorming og hypoteser', 'Brainstorming and hypotheses'),
        desc: t(
          'Teamet satte seg sammen og skrev ned antakelsene våre om prosjektet på post-it-lapper. Det ga oss ett felles utgangspunkt og gjorde tydelig hva vi faktisk måtte finne ut.',
          'The team sat down together and wrote our assumptions about the project onto sticky notes. That gave us a shared starting point, and made it obvious what we actually needed to find out.'
        ),
      },
      {
        icon: 'interview',
        color: 'var(--phase-define)',
        title: t('Brukerintervju', 'User interviews'),
        desc: t(
          'Seks personer ble intervjuet om sitt forhold til smartspeil og kunst. Svarene ble sortert i et affinitetsdiagram.',
          'We interviewed six people about their relationship with smart mirrors and with art. The answers were sorted into an affinity diagram.'
        ),
      },
      {
        icon: 'puzzle',
        color: 'var(--phase-develop)',
        title: t('Affinitetsdiagram', 'Affinity diagram'),
        desc: t(
          'Utsagnene fra intervjuene ble gruppert i ti temaer som viste hvor stor variasjon det var i kunstkunnskap og forventninger.',
          'Statements from the interviews were grouped into ten themes, which showed just how much knowledge of art and expectations varied.'
        ),
      },
      {
        icon: 'hand',
        color: 'var(--phase-deliver)',
        title: t('Innlandet Vitensenter', 'Innlandet Science Centre'),
        desc: t(
          'Vi fikk omvisning og prøvde de interaktive utstillingene selv. Å stå i rommet viste hva som faktisk holder på oppmerksomheten, og hva som bare ser bra ut på papiret.',
          'We were given a tour and tried the interactive exhibits ourselves. Standing in the room showed us what actually holds attention, and what only looks good on paper.'
        ),
      },
      {
        icon: 'compass',
        color: 'var(--phase-discover)',
        title: t('Ekspertintervju', 'Expert interview'),
        desc: t(
          'Vi snakket med designlederen ved Innlandet Vitensenter om hva interaktive utstillinger krever, og hvilke fallgruver vi burde unngå.',
          'We spoke to the head of design at Innlandet Science Centre about what interactive exhibits demand, and the pitfalls we ought to avoid.'
        ),
      },
      {
        icon: 'chart',
        color: 'var(--phase-define)',
        title: t('Konkurrentanalyse', 'Competitor analysis'),
        desc: t(
          'Tre eksisterende løsninger ble kartlagt for å forstå hva smArt måtte gjøre annerledes enn det som allerede fantes.',
          'We mapped three existing solutions to understand what smArt would have to do differently from what was already out there.'
        ),
      },
    ],

    findings: [
      {
        label: t('Funn 01', 'Finding 01'),
        title: t('Læring skal være gøy', 'Learning should be fun'),
        desc: t(
          'Folk vil ha en interaktiv og morsom måte å lære om kunst på, ikke en passiv formidling.',
          'People want an interactive, enjoyable way to learn about art — not to be talked at.'
        ),
      },
      {
        label: t('Funn 02', 'Finding 02'),
        title: t('Enkel og tilgjengelig informasjon', 'Simple, accessible information'),
        desc: t(
          'Informasjonen må være lett å ta inn. Terskelen mellom for lite og for mye tekst er lav.',
          'The information has to be easy to take in. The margin between too little text and too much is narrow.'
        ),
      },
      {
        label: t('Funn 03', 'Finding 03'),
        title: t('Å se seg selv i kunsten', 'Seeing yourself in the art'),
        desc: t(
          'Brukerne liker tanken på å gjenkjenne seg selv gjennom kunstverket — det skaper en personlig kobling.',
          'People like the idea of recognising themselves in the artwork — it creates a personal connection.'
        ),
      },
      {
        label: t('Funn 04', 'Finding 04'),
        title: t('Skepsis til AI og kunst', 'Scepticism about AI and art'),
        desc: t(
          'Det er en generell bekymring for forholdet mellom kunstig intelligens og kunst som løsningen må ta på alvor.',
          'There is a general unease about the relationship between artificial intelligence and art, and the solution has to take it seriously.'
        ),
      },
    ],

    competitors: [
      {
        name: 'Gallery One',
        kind: t('Interaktiv kunst', 'Interactive art'),
        value: t(
          'Ansiktsgjenkjenning matcher den besøkendes uttrykk mot ett av 189 kunstverk i samlingen, og resultatet vises som fotostriper ved inngangen. Besøkende blir også bedt om å imitere positurer fra skulpturer og får tilbakemelding på hvor treffsikre de er.',
          'Facial recognition matches a visitor’s expression against one of 189 works in the collection, and the result is shown as photo strips by the entrance. Visitors are also asked to imitate poses from sculptures, and get feedback on how close they came.'
        ),
        pros: [
          t('Stort utvalg kunstverk å imitere', 'A large selection of works to imitate'),
          t(
            'Personlig kobling gjennom likhet i ansiktstrekk',
            'A personal connection through resemblance in facial features'
          ),
          t(
            'Eierskap til resultatet — bildet kan sendes på e-post',
            'Ownership of the result — the image can be emailed to you'
          ),
          t('Umiddelbar belønning', 'Immediate reward'),
        ],
        cons: [
          t(
            'Kan gi overflatisk engasjement framfor dypere forståelse',
            'Risks shallow engagement rather than deeper understanding'
          ),
          t(
            'Lite kontekst om kunstverkene som etterlignes',
            'Little context about the works being imitated'
          ),
        ],
      },
      {
        name: 'Google Arts & Culture',
        kind: t('Kunstfilter i app', 'Art filter in an app'),
        value: t(
          'Art Filter lar brukeren virtuelt «ha på seg» kjente kunstverk og historiske gjenstander med utvidet virkelighet (AR). I stedet for å se på kunsten kan man oppleve seg selv som ikoniske skikkelser, som Van Gogh eller Frida Kahlo.',
          'Art Filter lets you virtually “wear” famous works and historical objects using augmented reality. Instead of looking at the art, you get to experience yourself as iconic figures such as Van Gogh or Frida Kahlo.'
        ),
        pros: [
          t(
            'Tilgjengelig for alle med en smarttelefon',
            'Available to anyone with a smartphone'
          ),
          t(
            'Gir tilgang til museer man aldri ville besøkt fysisk',
            'Opens up museums you would never visit in person'
          ),
          t(
            'Høy teknisk kvalitet på ansiktsgjenkjenning og AR',
            'High technical quality in both facial recognition and AR'
          ),
          t('Lett å dele — selfies og korte videoer', 'Easy to share — selfies and short videos'),
        ],
        cons: [
          t(
            'Man lærer ikke nødvendigvis noe om originalverket',
            'You do not necessarily learn anything about the original work'
          ),
          t(
            'Ansiktsgjenkjenning reiser personvernspørsmål',
            'Facial recognition raises privacy questions'
          ),
          t(
            'Penselstrøk, tekstur og materialbruk går tapt',
            'Brushwork, texture and materials are lost'
          ),
          t('Brukes ofte én gang og glemmes', 'Often used once and then forgotten'),
        ],
      },
      {
        name: 'Théâtre des Lumières',
        kind: t('Immersiv utstilling', 'Immersive exhibition'),
        value: t(
          'Kunstverk projiseres på vegger, gulv og tak i stor skala, med spesialkomponert musikk og lyd. Publikum beveger seg fritt i rommet og opplever verkene fra ulike vinkler.',
          'Works are projected at large scale onto walls, floors and ceilings, with specially composed music and sound. The audience moves freely through the room and experiences the works from different angles.'
        ),
        pros: [
          t(
            'Teknologi og kunstnerskap smelter sammen til noe nytt',
            'Technology and artistry merge into something new'
          ),
          t(
            'Moderne, digitalt format som treffer et bredere publikum',
            'A modern, digital format that reaches a wider audience'
          ),
          t(
            'Innholdet kan enkelt byttes ut med nye temaer og kunstnere',
            'The content is easy to swap for new themes and artists'
          ),
        ],
        cons: [
          t(
            'Originalens penselstrøk og materialitet forsvinner',
            'The brushwork and materiality of the original disappear'
          ),
          t(
            'Vekten på sanseinntrykk kan gi en overflatisk forståelse',
            'The emphasis on sensory impact can leave a shallow understanding'
          ),
          t(
            'Tekniske feil forringer hele opplevelsen',
            'Technical faults degrade the whole experience'
          ),
        ],
      },
    ],

    moscow: [
      {
        level: t('Må ha', 'Must have'),
        variant: 'must',
        items: [
          t('Skjerm', 'Screen'),
          t('Kamera for å ta bilde', 'Camera to take the photo'),
          t('AI-generert bilde', 'AI-generated image'),
          t('Informasjon om hvor lenge bildene lagres', 'Information on how long images are kept'),
          t('Personvern og samtykke', 'Privacy and consent'),
          t('Fjernkontroll', 'Remote control'),
          t('Utvalg av kunststiler', 'A selection of art styles'),
        ],
      },
      {
        level: t('Bør ha', 'Should have'),
        variant: 'should',
        items: [
          t('Forklaring av kunststilen', 'An explanation of the art style'),
          t('Kjennetegn ved kunststilen', 'The characteristics of the art style'),
          t('Norsk og engelsk språk', 'Norwegian and English'),
          t('Bilder fra relevante kjente kunstnere', 'Images by relevant well-known artists'),
          t(
            'GDPR-informasjon og mulighet for å ikke lagre bildet',
            'GDPR information and the option not to store the image'
          ),
        ],
      },
      {
        level: t('Kan ha', 'Could have'),
        variant: 'could',
        items: [
          t('To skjermer', 'Two screens'),
          t('Fun fact', 'Fun fact'),
          t('Bilderamme', 'Picture frame'),
          t('Historikk over genererte bilder', 'A history of generated images'),
          t(
            'Mulighet for å kjøpe bildet (magnet o.l.)',
            'The option to buy the image (as a magnet and so on)'
          ),
          t('Mulighet for å redigere prompten', 'The option to edit the prompt'),
        ],
      },
      {
        level: t('Ikke nå', 'Won’t have'),
        variant: 'wont',
        items: [
          t('AR', 'AR'),
          t('Kontrollpanel med taktile knapper', 'Control panel with tactile buttons'),
          t('Berøringsskjerm', 'Touchscreen'),
          t('Stemmestyring', 'Voice control'),
        ],
      },
    ],

    controllers: [
      {
        name: t('Fysiske knapper', 'Physical buttons'),
        pros: [
          t(
            'Taktil tilbakemelding gir bedre universell utforming',
            'Tactile feedback makes it more accessible'
          ),
          t('Mer robuste knapper', 'Sturdier buttons'),
          t(
            'Kan plasseres bort fra skjermen, så brukeren stiller seg riktig for bildet',
            'Can sit away from the screen, so people position themselves correctly for the photo'
          ),
        ],
        cons: [
          t('Begrenset funksjonalitet', 'Limited functionality'),
          t('Krevende å implementere', 'Demanding to implement'),
        ],
      },
      {
        name: t('Stemmestyring', 'Voice control'),
        pros: [
          t('Bedre universell utforming', 'More accessible'),
          t('Berøringsfri og intuitiv', 'Touch-free and intuitive'),
        ],
        cons: [
          t('Krever et stille miljø', 'Needs a quiet environment'),
          t(
            'Kan oppleves ubehagelig å bruke offentlig',
            'Can feel uncomfortable to use in public'
          ),
        ],
      },
      {
        name: t('Berøringsskjerm', 'Touchscreen'),
        pros: [
          t('Intuitiv for brukeren', 'Intuitive for the user'),
          t('Støtter multitouch som sveip og zoom', 'Supports multi-touch such as swipe and zoom'),
        ],
        cons: [
          t('Må rengjøres for fingeravtrykk', 'Has to be cleaned of fingerprints'),
          t('Krever berøringsskjerm', 'Requires a touchscreen'),
          t('Krevende å implementere', 'Demanding to implement'),
          t('Svakere universell utforming', 'Less accessible'),
        ],
      },
      {
        name: t('QR-kode til telefon', 'QR code to your phone'),
        pros: [
          t('Enkel å implementere', 'Simple to implement'),
          t('Støtter multitouch som sveip og zoom', 'Supports multi-touch such as swipe and zoom'),
        ],
        cons: [
          t(
            'Krever en telefon som kan skanne QR-kode',
            'Requires a phone that can scan a QR code'
          ),
          t(
            'Ikke alle har eller vil bruke telefonen sin',
            'Not everyone has a phone, or wants to use it'
          ),
          t(
            'Én bruker kan overstyre andres opplevelse',
            'One person can override everyone else’s experience'
          ),
          t('Svakere universell utforming', 'Less accessible'),
        ],
      },
      {
        name: t('Enkel fjernkontroll', 'Simple remote control'),
        pros: [
          t('Krever minimal installasjon', 'Needs minimal installation'),
          t('Intuitiv', 'Intuitive'),
          t('Taktil og bedre universelt utformet', 'Tactile and more accessible'),
        ],
        cons: [
          t('Krevende å implementere', 'Demanding to implement'),
          t('Kan bli borte', 'Can go missing'),
        ],
      },
    ],

    // Logoene fra designmanualen. Begge er tegnet i samme mørke blekk uten egen
    // bakgrunn, og står derfor på hvit flate i seksjonen.
    brandLogos: [
      {
        image: '/bilder/smart/primaerlogo.svg',
        name: t('Primærlogo', 'Primary logo'),
        desc: t(
          'Navnet er et ordspill: «smart» peker på AI-funksjonene, «Art» på kunsten. Ordmerket er satt i en serif for et stilrent og klassisk uttrykk, og tverrstreken i A-en er byttet ut med et glimt — ikonet som har blitt synonymt med AI.',
          'The name is a pun: “smart” points at the AI, “Art” at the art. The wordmark is set in a serif for a clean, classical feel, and the crossbar of the A is replaced with a sparkle — the icon that has become shorthand for AI.'
        ),
        alt: t(
          'Primærlogoen: ordmerket smArt mellom to streker, der tverrstreken i A-en er et firestrålet glimt, med underteksten «An interactive Ai art exibition»',
          'The primary logo: the smArt wordmark between two rules, with a four-pointed sparkle as the crossbar of the A, above the strapline “An interactive Ai art exibition”'
        ),
        width: 256,
        height: 87,
      },
      {
        image: '/bilder/smart/sekundaerlogo.svg',
        name: t('Sekundærlogo', 'Secondary logo'),
        desc: t(
          'Logoen blir brukt for å skille galleriet, der de AI-genererte bildene blir delt og vist.',
          'This logo sets apart the gallery, where the AI-generated images are shared and displayed.'
        ),
        alt: t(
          'Sekundærlogoen: ordmerket smArt på én linje, etterfulgt av et firestrålet glimt og ordet Gallery',
          'The secondary logo: the smArt wordmark on one line, followed by a four-pointed sparkle and the word Gallery'
        ),
        width: 260,
        height: 65,
      },
    ],

    // Merkevaren er definert i prosjektet selv — verdiene er hentet rett fra
    // designmanualen på plakat 5 og gjenbrukes som sidens palett.
    brandColorGroups: [
      {
        title: t('Primærfarge', 'Primary colours'),
        colors: [
          // Den lyse beigen forsvinner mot papirflata, så prøven får grå ramme i
          // stedet for den tonede --line.
          { name: t('Bakgrunn', 'Background'), hex: '#F0E8D9', border: '#A8A8A8' },
          { name: t('Tekst', 'Text'), hex: '#2D2C29' },
          { name: t('Modal', 'Modal'), hex: '#D4BD91' },
          { name: t('Knapp', 'Button'), hex: '#7A0B0B' },
          { name: t('Knapp', 'Button'), hex: '#3B6246' },
        ],
      },
      {
        // De seks tonene grensesnittet bruker på hover. Verdiene er de samme som
        // --phase-* og --tone-* i smart.css.
        title: t('Hover state', 'Hover state'),
        colors: [
          { name: t('Lilla', 'Purple'), hex: '#D8A7E4' },
          { name: t('Blå', 'Blue'), hex: '#9D9FC5' },
          { name: t('Rød', 'Red'), hex: '#E28585' },
          { name: t('Oransje', 'Orange'), hex: '#DF8E53' },
          { name: t('Gul', 'Yellow'), hex: '#F2D759' },
          { name: t('Grønn', 'Green'), hex: '#7DBF68' },
        ],
      },
    ],

    // De fire illustrasjonene fra designmanualen, tegnet i Illustrator. De går
    // igjen på sidene for hver kunststil — tre av dem som kjennetegnene ved
    // stilen, slik infosiden i flytkartet lenger ned viser.
    //
    // Filene er SVG-er som pakker inn et punktbilde, ikke ekte vektorstrek. De
    // vises derfor i én fast høyde og skaleres ikke opp over den.
    brandIllustrations: [
      {
        image: '/bilder/smart/fakta.svg',
        name: t('Fakta', 'Fact'),
        desc: t(
          'Lyspæra markerer det korte du bør vite om stilen.',
          'The lightbulb marks the short version of what you should know about the style.'
        ),
        alt: t(
          'Håndtegnet lyspære med stråler ut til sidene, fylt i oransje',
          'A hand-drawn lightbulb with rays to the sides, filled in orange'
        ),
      },
      {
        image: '/bilder/smart/farge.svg',
        name: t('Farge', 'Colour'),
        desc: t(
          'Paletten står for fargebruken stilen bygger på.',
          'The palette stands for the use of colour the style is built on.'
        ),
        alt: t(
          'Håndtegnet malerpalett med seks fargeklatter',
          'A hand-drawn paint palette with six blobs of colour'
        ),
      },
      {
        image: '/bilder/smart/komposisjon.svg',
        name: t('Komposisjon', 'Composition'),
        desc: t(
          'Trekantene i vifte viser vinkler, linjer og hvordan flata deles.',
          'The fanned triangles stand for angles, lines and how the surface is divided.'
        ),
        alt: t(
          'Håndtegnede trekanter lagt i vifte som en spiral',
          'Hand-drawn triangles fanned out like a spiral'
        ),
      },
      {
        image: '/bilder/smart/foelelse.svg',
        name: t('Følelse', 'Feeling'),
        desc: t(
          'To ansikter i samme strek, ett glad og ett trist, for stemningen.',
          'Two faces in the same line, one happy and one sad, for the mood of the style.'
        ),
        alt: t(
          'To håndtegnede ansikter som overlapper hverandre, det ene smiler og det andre er trist',
          'Two overlapping hand-drawn faces, one smiling and one sad'
        ),
      },
    ],

    // Fontene er lastet fra Google Fonts i index.html. `stack` brukes til å sette
    // navnet på hver font i fonten den beskriver, slik at lista blir en prøve.
    // Beskrivelsene er kortet ned fra fontenes egne tekster på Google Fonts.
    brandType: [
      {
        role: t('Overskrift 1', 'Heading 1'),
        font: 'Albert Sans',
        weight: 'Regular',
        stack: "'Albert Sans', sans-serif",
        desc: t(
          'Geometrisk grotesk av Andreas Rasmussen, inspirert av skandinaviske arkitekter og formgivere fra tidlig 1900-tall. Ti vekter, fra Thin til Black.',
          'A geometric sans by Andreas Rasmussen, inspired by early twentieth-century Scandinavian architects and designers. Ten weights, from Thin to Black.'
        ),
      },
      {
        role: t('Overskrift 2', 'Heading 2'),
        font: 'Aboreto',
        weight: 'Regular',
        stack: "'Aboreto', serif",
        desc: t(
          'Display-font bygget på renessansens majuskler, etter bokstavene til den florentinske billedhuggeren Luca della Robbia. Finnes i én vekt.',
          'A display face built on Renaissance capitals, after the lettering of the Florentine sculptor Luca della Robbia. One weight only.'
        ),
      },
      {
        role: t('Brødtekst', 'Body text'),
        font: 'Akatab',
        weight: 'Regular / Bold',
        stack: "'Akatab', sans-serif",
        desc: t(
          'Laget av SIL for tifinagh-skrift, men dekker også det latinske alfabetet i seks vekter fra Regular til Black.',
          'Made by SIL for the Tifinagh script, but it also covers the Latin alphabet in six weights from Regular to Black.'
        ),
      },
    ],

    // De to plakatene fra utstillingen. Kildefilene er SVG-er fra Figma som
    // pakker inn store punktbilder — plakat 1 alene er 56 MB — så de er rastrert
    // til webp i 1200 px bredde for visning her.
    posters: [
      {
        image: '/bilder/smart/poster-1.webp',
        title: t('Plakat 1 — teknisk', 'Poster 1 — technical'),
        desc: t(
          'Dokumenterer løsningen: innsikt og metoder, sensorene og skjermen, hvordan Web of Things-oppsettet henger sammen, og hva vi ville gjort videre.',
          'Documents the solution: insight and methods, the sensors and the display, how the Web of Things setup fits together, and what we would do next.'
        ),
        alt: t(
          'Teknisk plakat for smArt med seksjonene Abstract, Insight and methods, Sensors and display, Technology composition, Solution og Future improvements, hver med en fargebjelke som overskrift',
          'The technical smArt poster, with the sections Abstract, Insight and methods, Sensors and display, Technology composition, Solution and Future improvements, each headed by a colour bar'
        ),
        width: 1200,
        height: 1702,
      },
      {
        image: '/bilder/smart/poster-2.webp',
        title: t('Plakat 2 — visuell', 'Poster 2 — visual'),
        desc: t(
          'Forklarer opplevelsen steg for steg med håndtegnede illustrasjoner: velg kunststil, ta bildet, la AI-en jobbe, og få ditt eget verk.',
          'Explains the experience step by step with hand-drawn illustrations: pick an art style, take the photo, let the AI work, and get your own artwork.'
        ),
        alt: t(
          'Visuell plakat for smArt med håndtegnede figurer som viser stegene «Select art style», «Take a picture», «AI is doing its magic» og «Tada! Personal artwork», avsluttet med teksten «Art just got a lot more fun»',
          'The visual smArt poster, with hand-drawn figures showing the steps “Select art style”, “Take a picture”, “AI is doing its magic” and “Tada! Personal artwork”, closing with the line “Art just got a lot more fun”'
        ),
        width: 1200,
        height: 1687,
      },
    ],

    // De to fysiske delene av utstillingen: flata verket vises på, og tingen
    // brukeren styrer den med.
    physical: [
      {
        image: '/bilder/smart/ramme.webp',
        title: t('Rammen', 'The frame'),
        desc: t(
          'Skjermen står i en utskåret treramme. Det digitale verket møter besøkende som et maleri på veggen, ikke som en skjerm — utstillingen skulle kjennes som et museum.',
          'The screen sits in a carved wooden frame. The digital work meets visitors as a painting on the wall rather than as a display — the exhibition was meant to feel like a museum.'
        ),
        alt: t(
          'Svart skjerm montert i en utskåret treramme med ornamenter i hvert hjørne',
          'A black screen mounted in a carved wooden frame with ornaments in each corner'
        ),
        width: 344,
        height: 240,
      },
      {
        image: '/bilder/smart/kontroller.webp',
        title: t('Kontrolleren', 'The controller'),
        desc: t(
          'Navigeringen skjer fra en mobil i en holder ved siden av rammen. Fire retningsknapper og én midtknapp — det er hele grensesnittet brukeren holder i.',
          'Navigation happens on a phone in a holder beside the frame. Four direction buttons and one centre button — that is the whole interface in the visitor’s hands.'
        ),
        alt: t(
          'Mobil i en blå holder som viser kontrolleren: fire retningsknapper rundt en midtknapp',
          'A phone in a blue holder showing the controller: four direction buttons around a centre button'
        ),
        width: 115,
        height: 257,
      },
    ],

    // Flytkartet over den ferdige prototypen. Rekkefølgen er den samme som i
    // Figma-prototypen: startskjerm → stil → infoside → bilde → generering →
    // resultat → galleri.
    //
    // trigger er teksten på pila ut av skjermen — altså hva klikket fører til.
    walkthrough: [
      {
        title: t('Velg kunststil', 'Pick an art style'),
        desc: t(
          'Startskjermen viser seks kunststiler til venstre og et direktebilde fra webkameraet til høyre, så brukeren ser seg selv med en gang. Stilen som markeres, får sin egen farge — markeringen må leses på avstand.',
          'The start screen shows six art styles on the left and a live webcam feed on the right, so you see yourself straight away. The highlighted style takes on its own colour — the selection has to read from a distance.'
        ),
        image: '/bilder/smart/01-velg-stil.webp',
        alt: t(
          'Startskjermen i smArt med seks kunststiler til venstre og direktebilde fra webkameraet til høyre',
          'The smArt start screen with six art styles on the left and a live webcam feed on the right'
        ),
        width: 1920,
        height: 1200,
        trigger: t('Velger en stil', 'Picks a style'),
      },
      {
        title: t('Les om stilen', 'Read about the style'),
        desc: t(
          'Infosiden forklarer stilen kort, viser tre kjennetegn som ikoner, og eksempler på hva andre besøkende har generert i samme stil.',
          'The info page explains the style briefly, shows three characteristics as icons, and gives examples of what other visitors have generated in the same style.'
        ),
        image: '/bilder/smart/03-infoside.webp',
        alt: t(
          'Infoside om ekspresjonisme med beskrivelse, tre kjennetegn og eksempelbilder fra andre besøkende',
          'Info page about expressionism, with a description, three characteristics and example images from other visitors'
        ),
        width: 1920,
        height: 1200,
        trigger: t('Gjør seg klar', 'Gets ready'),
      },
      {
        title: t('Klar til å ta bildet', 'Ready for the photo'),
        desc: t(
          'Brukeren kan gå tilbake eller ta bildet. Webkameraet står fortsatt på, så man rekker å stille seg riktig før utløseren.',
          'You can go back or take the photo. The webcam is still running, so there is time to position yourself before the shutter.'
        ),
        image: '/bilder/smart/04-ta-bilde.webp',
        alt: t(
          'Infosiden med knappene «go back» og «take picture» framhevet',
          'The info page with the “go back” and “take picture” buttons highlighted'
        ),
        width: 1920,
        height: 1200,
        trigger: t('Bildet sendes til AI-en', 'The photo goes to the AI'),
      },
      {
        title: t('AI-en jobber', 'The AI gets to work'),
        desc: t(
          'Lasteskjermen fyller ventetiden med en fun fact om stilen og kjente verk innenfor den. En varsling sier tydelig fra at bildet ikke lagres.',
          'The loading screen fills the wait with a fun fact about the style and well-known works within it. A notice states plainly that the photo is not stored.'
        ),
        image: '/bilder/smart/05-genererer.webp',
        alt: t(
          'Lasteskjerm med teksten «generating your art», en fun fact om ekspresjonisme og tre kjente verk',
          'Loading screen reading “generating your art”, with a fun fact about expressionism and three well-known works'
        ),
        width: 1920,
        height: 1200,
        trigger: t('Ingen klikk — skjermen går videre selv', 'No click — the screen moves on by itself'),
      },
      {
        title: t('Kunsten er ferdig', 'The artwork is done'),
        desc: t(
          'Verket får tittel og stil. Brukeren velger selv om det skal deles, og en nedtelling sender skjermen tilbake til start når ingen svarer.',
          'The work is given a title and a style. You choose whether to share it, and a countdown returns the screen to the start if nobody answers.'
        ),
        image: '/bilder/smart/06-ferdig.webp',
        alt: t(
          'Resultatskjermen med det AI-genererte portrettet «The smiling man» i ekspresjonistisk stil',
          'The result screen with the AI-generated portrait “The smiling man” in an expressionist style'
        ),
        width: 1920,
        height: 1200,
        trigger: t('Deler verket', 'Shares the artwork'),
      },
      {
        title: 'smArt Gallery',
        desc: t(
          'Delte verk vises på en egen skjerm i utstillingen i tolv timer, med tittel, stil og tidspunkt under.',
          'Shared works appear on a separate screen in the exhibition for twelve hours, with the title, style and time underneath.'
        ),
        image: '/bilder/smart/07-galleri.webp',
        alt: t(
          'smArt Gallery — en skjerm som viser tre AI-genererte kunstverk fra besøkende',
          'smArt Gallery — a screen showing three AI-generated artworks by visitors'
        ),
        width: 1920,
        height: 1365,
        trigger: null,
      },
    ],
  };
}
