// Innholdet på Storebrand-siden. Kilden er sluttpresentasjonen fra Sandbox
// 2026 (53 slides, «Team AI-søk»). Tall, sitater og skjermbilder er hentet
// derfra; formuleringene er skrevet om fra stikkord til brødtekst.
//
// Datasettet bygges av en funksjon som tar imot t fra språkkonteksten:
// t('norsk', 'english'). Se mjospromenaden.js for begrunnelsen.
export function storebrandData(t) {
  return {
    heroMeta: [
      { label: t('Rolle', 'Role'), value: t('UX-design og research', 'UX design and research') },
      { label: t('Tidsbruk', 'Duration'), value: t('8 uker', '8 weeks') },
      { label: t('Kontekst', 'Context'), value: t('Sandbox 2026', 'Sandbox 2026') },
      {
        label: t('Leveranse', 'Deliverable'),
        value: t('7 tiltak + analyseverktøy', '7 measures + an analytics tool'),
      },
    ],

    // Det som skiller tradisjonelt søk fra AI-søk. Brukes i sammenligningen
    // øverst — venstre kolonne er «før», høyre er «nå».
    searchShift: {
      before: {
        kind: t('Tradisjonelt søk (SEO)', 'Traditional search (SEO)'),
        query: t('«Bilforsikring»', '“Car insurance”'),
        steps: [
          {
            label: t('Finn', 'Find'),
            desc: t(
              'Søkemotoren crawler nettet og oppdager sider.',
              'The search engine crawls the web and discovers pages.'
            ),
          },
          {
            label: t('Forstå', 'Understand'),
            desc: t(
              'Innholdet indekseres og analyseres.',
              'The content is indexed and analysed.'
            ),
          },
          {
            label: t('Rangér', 'Rank'),
            desc: t(
              'Sidene rangeres i en resultatliste basert på relevans, kvalitet og autoritet.',
              'Pages are ranked in a results list based on relevance, quality and authority.'
            ),
          },
        ],
        note: t(
          'SEO = å gjøre disse tre stegene enklest mulig for din side (teknisk, innhold, lenker).',
          'SEO = making those three steps as easy as possible for your page (technical, content, links).'
        ),
      },
      after: {
        kind: t('AI-søk (GEO/AEO)', 'AI search (GEO/AEO)'),
        query: t(
          '«Hva er den beste bilforsikringen i Norge?»',
          '“What is the best car insurance in Norway?”'
        ),
        steps: [
          {
            label: t('Tolk spørsmålet', 'Interpret the question'),
            desc: t(
              'AI-en forstår hva brukeren egentlig lurer på (ikke bare søkeord).',
              'The AI works out what the person actually wants to know, not just the keywords.'
            ),
          },
          {
            label: t('Hent og vurder kilder', 'Retrieve and assess sources'),
            desc: t(
              'Den henter relevant, troverdig og godt strukturert informasjon fra nettet.',
              'It pulls in relevant, credible, well-structured information from the web.'
            ),
          },
          {
            label: t('Generér svar', 'Generate an answer'),
            desc: t(
              'Et sammensatt svar lages, og innhold som er tydelig og pålitelig blir sitert eller gjenbrukt.',
              'A composite answer is written, and content that is clear and reliable gets cited or reused.'
            ),
          },
        ],
        note: t(
          'AEO/GEO = å gjøre innholdet ditt til det AI-en velger å bruke i steg 2 og 3 — uten at brukeren nødvendigvis klikker seg videre til siden din.',
          'AEO/GEO = making your content what the AI chooses to use in steps 2 and 3 — without the reader necessarily clicking through to your page at all.'
        ),
      },
    },

    // Mitt bidrag i prosjektet. Teamet leverte sju tiltak samlet; dette er
    // delene jeg selv sto for.
    contributions: [
      {
        icon: 'interview',
        title: t('Brukerintervju', 'User interviews'),
        desc: t(
          'Jeg og en kollega gjennomførte fire intervjuer for å forstå bruk, vaner og bekymringer knyttet til ulike AI-modeller — og hvordan kunder vurderer og anvender svarene de får.',
          'A colleague and I ran four interviews to understand how people use different AI models, what habits they form and what worries them — and how customers judge and act on the answers they get.'
        ),
      },
      {
        icon: 'compass',
        title: t('Research på informasjonsarkitektur', 'Information architecture research'),
        desc: t(
          'Jeg kartla hvordan innholdet på storebrand.no henger sammen i dag, og hvor strukturen gjør det vanskelig for en modell å finne og forstå det som står der.',
          'I mapped how the content on storebrand.no fits together today, and where the structure makes it hard for a model to find and understand what is actually there.'
        ),
      },
      {
        icon: 'phone',
        title: t('Skisser og prototyper', 'Sketches and prototypes'),
        desc: t(
          'Jeg skisset løsningsforslagene teamet presenterte: ekspertoversikt, ekspertprofil og artikkelside med forfatterkobling.',
          'I sketched the proposals the team presented: an expert directory, an expert profile, and an article page linked to its author.'
        ),
      },
      {
        icon: 'book',
        title: t('Wikipedia-research', 'Wikipedia research'),
        desc: t(
          'Jeg gikk gjennom Storebrands Wikipedia-artikkel og fant utdaterte nøkkeltall — et lavthengende tiltak, siden Wikipedia er den nest mest siterte kilden i AI-svar.',
          'I went through the Storebrand Wikipedia article and found out-of-date key figures — low-hanging fruit, given that Wikipedia is the second most cited source in AI answers.'
        ),
      },
      {
        icon: 'chart',
        title: t('Tilbakemeldinger på analyseverktøyet', 'Feedback on the analytics tool'),
        desc: t(
          'Verktøyet ble bygget med vibe-koding av teamet. Jeg kodet det ikke selv, men bidro sammen med de andre med tilbakemeldinger på hva det burde måle og hvordan tallene skulle presenteres.',
          'The team vibe-coded the tool. I did not write the code myself, but contributed alongside the others with feedback on what it ought to measure and how the numbers should be presented.'
        ),
      },
      {
        icon: 'puzzle',
        title: t('Anvende AI-verktøy', 'Putting AI tools to work'),
        desc: t(
          'Jeg brukte Copilot Cowork og Claude Code aktivt gjennom hele prosjektet — til å strukturere research, teste formuleringer og komme raskere fra innsikt til skisse.',
          'I used Copilot Cowork and Claude Code actively throughout the project — to structure research, test wording, and get from insight to sketch faster.'
        ),
      },
    ],

    // Team AI-søk på Sandbox 2026. `me` markerer meg og styrer «Meg»-merket,
    // på samme måte som på smArt-siden.
    team: [
      {
        name: 'Charlotte Skråmestø',
        role: t('UX-design og research', 'UX design and research'),
        me: true,
      },
      { name: 'Elisa Andersson', role: t('Forretningsutvikling', 'Business development') },
      { name: 'Eskil Aglen', role: t('Forretningsutvikling', 'Business development') },
      {
        name: 'Marius Dale',
        role: t('Forretningsutvikling og tech', 'Business development and tech'),
      },
      { name: 'Yngvild Haldorsen', role: t('Tech', 'Tech') },
    ],

    // De sju tiltakene teamet landet på. `mine` markerer dem jeg jobbet direkte
    // med, og styrer hvilke kort som får uthevet ramme.
    measures: [
      {
        num: '01',
        title: t('Topic clusters', 'Topic clusters'),
        lead: t(
          'Når AI søker for oss, endres reglene for SEO.',
          'When AI searches on our behalf, the rules of SEO change.'
        ),
        desc: t(
          'Én hovedside per tema, omkranset av artikler som dekker hvert delspørsmål og lenker tilbake. Da finner modellen et helt svar på ett sted i stedet for åtte halve.',
          'One pillar page per topic, surrounded by articles that each cover a sub-question and link back. Then the model finds one whole answer in one place instead of eight half ones.'
        ),
      },
      {
        num: '02',
        title: t('Informasjonsarkitektur', 'Information architecture'),
        lead: t('AI foretrekker struktur og enkelhet.', 'AI prefers structure and simplicity.'),
        desc: t(
          'Dagens sider er lange og tettpakkede, med informasjonen spredt utover. Vi samlet åtte grep — fra spørsmål som overskrifter til tabeller og FAQ — som til sammen gjør innholdet lettere å lese, både for kunden og for modellen.',
          'Today’s pages are long and densely packed, with the information scattered down the page. We gathered eight techniques — from questions as headings to tables and FAQs — that together make the content easier to read, for the customer and for the model alike.'
        ),
        mine: true,
      },
      {
        num: '03',
        title: t('LLMS.txt', 'LLMS.txt'),
        lead: t('AI foretrekker en ryddig vei inn.', 'AI prefers a tidy way in.'),
        desc: t(
          'En innholdsfortegnelse skrevet for maskiner, på storebrand.no/llms.txt. Et enkelt grep som peker modellen rett til innholdet Storebrand vil bli sitert på.',
          'A table of contents written for machines, at storebrand.no/llms.txt. A simple move that points the model straight at the content Storebrand wants to be cited for.'
        ),
      },
      {
        num: '04',
        title: t('Tallkonsistens', 'Consistent figures'),
        lead: t(
          'AI belønner konsistens og straffer feil.',
          'AI rewards consistency and punishes errors.'
        ),
        desc: t(
          'Samme tall skrevet inn manuelt på flere sider blir før eller siden ulikt. Ett tallregister som sidene henter verdien fra, fjerner motsigelsene.',
          'The same figure typed in by hand on several pages will eventually diverge. One register of figures that every page pulls from removes the contradictions.'
        ),
      },
      {
        num: '05',
        title: t('Ekspertprofiler', 'Expert profiles'),
        lead: t(
          'AI foretrekker erfaring, ekspertise, autoritet og tillit.',
          'AI prefers experience, expertise, authority and trust.'
        ),
        desc: t(
          'Storebrand har ekspertene, men de ligger som spredte, statiske kort. Samlet i et ekspertunivers med profiler, artikler og maskinlesbare koblinger blir de en kilde AI kan vise til.',
          'Storebrand has the experts, but they sit as scattered, static cards. Gathered into an expert universe with profiles, articles and machine-readable links, they become a source the AI can point to.'
        ),
        mine: true,
      },
      {
        num: '06',
        title: t('Tredjepartsomtaler', 'Third-party reviews'),
        lead: t(
          'AI foretrekker eksterne omtaler og kundeerfaringer.',
          'AI prefers outside reviews and customer experiences.'
        ),
        desc: t(
          'Oppfordre til flere omtaler, svare på dem, og løfte vurderingene fram der AI faktisk kan lese dem.',
          'Encourage more reviews, answer them, and surface the ratings where the AI can actually read them.'
        ),
      },
      {
        num: '07',
        title: t('Wikipedia', 'Wikipedia'),
        lead: t(
          'AI foretrekker objektivitet og oppdatert innhold.',
          'AI prefers objectivity and up-to-date content.'
        ),
        desc: t(
          'Wikipedia er den nest mest siterte kilden i AI-svar. Storebrands artikkel oppga nøkkeltall fra 2019 — å oppdatere den er lite arbeid og stor effekt.',
          'Wikipedia is the second most cited source in AI answers. The Storebrand article still listed key figures from 2019 — updating it is little work for a large effect.'
        ),
        mine: true,
      },
    ],

    // Prototypene jeg skisset for ekspertuniverset. Vises i en fanevisning der
    // bildet kan klikkes opp i full størrelse.
    expertPrototypes: [
      {
        tab: t('Oversikt', 'Directory'),
        title: t('Oversiktsside for eksperter', 'Expert directory page'),
        desc: t(
          'Én inngang til alle ekspertene, filtrerbar på forretningsområde og rolle.',
          'One entry point to every expert, filterable by business area and role.'
        ),
        before: {
          title: t('Kontakter', 'Contacts'),
          note: t(
            'I dag ligger den samlede oversikten under presse. Rollen og fagområdet til kontaktene mangler.',
            'Today the one combined overview sits under press. The role and area of expertise of each contact is missing.'
          ),
          image: '/bilder/storebrand/kontakter.webp',
          alt: t(
            'Kontakter-siden på storebrand.no i full lengde, med et rutenett av kontaktkort uten rolle eller fagområde',
            'The full-length contacts page on storebrand.no, a grid of contact cards with no role or area of expertise'
          ),
          width: 1516,
          height: 3728,
        },
        image: '/bilder/storebrand/eksperter-oversikt.webp',
        alt: t(
          'Skisse av oversiktsside med filtrerbare ekspertkort på storebrand.no',
          'Sketch of a directory page with filterable expert cards on storebrand.no'
        ),
        width: 1400,
        height: 1361,
      },
      {
        tab: t('Profil', 'Profile'),
        title: t('Ekspertprofil', 'Expert profile'),
        desc: t(
          'Full profil med bio, fagområder, kontaktinfo og alt eksperten har skrevet eller kommentert. Det er på denne siden AI kan koble en uttalelse til en faktisk person.',
          'A full profile with a bio, areas of expertise, contact details and everything the expert has written or commented on. This is the page where the AI can tie a statement to an actual person.'
        ),
        before: {
          title: t('Et kort med kontaktinfo', 'A card with contact details'),
          note: t(
            'Portrett, navn, avkortet tittel, e-post og telefon. Ingen bio, ingen fagområder.',
            'A portrait, a name, a truncated title, an email address and a phone number. No bio, no areas of expertise.'
          ),
          image: '/bilder/storebrand/ekspertkort-idag.webp',
          alt: t(
            'Statisk ekspertkort på storebrand.no med portrett, navn, avkortet tittel, e-post og telefonnummer',
            'A static expert card on storebrand.no with a portrait, name, truncated title, email address and phone number'
          ),
          width: 946,
          height: 1035,
        },
        image: '/bilder/storebrand/ekspertprofil.webp',
        alt: t(
          'Skisse av fullverdig ekspertprofil med bio, fagområder og artikkelliste',
          'Sketch of a full expert profile with a bio, areas of expertise and a list of articles'
        ),
        width: 1000,
        height: 1689,
      },
      {
        tab: t('Artikkel', 'Article'),
        title: t('Artikkel med forfatterkobling', 'Article linked to its author'),
        desc: t(
          'Artikkelen viser hvem som står bak, og lenker til profilen. Tre koblinger gjør den lesbar for AI: synlig lenke, schema-markup og sameAs mot LinkedIn og eksterne omtaler.',
          'The article shows who stands behind it and links to their profile. Three connections make it readable for AI: a visible link, schema markup, and sameAs pointing at LinkedIn and outside coverage.'
        ),
        before: {
          title: t(
            'En «Kontakter»-bolk etter brødteksten',
            'A “Contacts” block after the body text'
          ),
          note: t(
            'De samme kortene står som avsendere av artikkelen, uten vei videre.',
            'The same cards appear as the senders of the article, with nowhere to go next.'
          ),
          image: '/bilder/storebrand/ekspertkort-artikkel.webp',
          alt: t(
            'Bunnen av en pressemelding på storebrand.no med bolken «Kontakter» og to kontaktkort',
            'The bottom of a press release on storebrand.no with a “Contacts” block and two contact cards'
          ),
          width: 1577,
          height: 1454,
        },
        image: '/bilder/storebrand/ekspert-artikkel.webp',
        alt: t(
          'Skisse av artikkelside med tydelig forfatterkort som lenker til ekspertprofilen',
          'Sketch of an article page with a clear author card linking to the expert profile'
        ),
        width: 1200,
        height: 1452,
      },
    ],

    // Domenene AI-tjenester siterer oftest (Semrush, jan. 2026). Grunnlaget for
    // Wikipedia-tiltaket.
    citedDomains: [
      { name: 'Reddit', share: 40.1 },
      { name: 'Wikipedia', share: 26.3, highlight: true },
      { name: 'YouTube', share: 23.5 },
      { name: 'Google', share: 23.3 },
      { name: 'Yelp', share: 21.0 },
    ],

    // De åtte grepene fra IA-gjennomgangen. Hvert grep er én fane i eksempelrammen:
    // `tab` er faneteksten, `lead` og `desc` forklarer grepet, og `examples` er
    // utsnittene fra artikkelen «Hva gjør jeg ved skade på bil?» som viser det i
    // praksis. Grep 05 har to skjermdumper; de øvrige én.
    iaPrinciples: [
      {
        num: '01',
        tab: t('01 Spørsmål', '01 Questions'),
        title: t('Spørsmål som overskrifter', 'Questions as headings'),
        lead: t(
          'Overskrifter formulert slik kunden faktisk spør.',
          'Headings written the way customers actually ask.'
        ),
        desc: t(
          'Overskriften er skrevet på samme måte som kunder prompter og stiller spørsmål til AI-modeller. Det gjør det lettere å koble artikkelen opp mot kundens behov — «Hva gjør jeg ved skade på bil?» treffer der «Bilskade» ikke gjør det.',
          'The heading is written the way customers prompt and question AI models. That makes it easier to match the article to what the customer needs — “What do I do if my car is damaged?” lands where “Car damage” does not.'
        ),
        examples: [
          {
            title: t(
              'Overskriften er spørsmålet kunden stiller',
              'The heading is the question the customer asks'
            ),
            desc: t(
              'Tittelen er skrevet om fra «Bilskade» til «Hva gjør jeg ved skade på bil?». Ingressen svarer i én setning, og merkingen «Kvalitetssikret innhold» står synlig sammen med forfatter og oppdateringsdato.',
              'The title is rewritten from “Car damage” to “What do I do if my car is damaged?”. The standfirst answers it in one sentence, and the “Quality-assured content” label sits visibly alongside the author and the date it was updated.'
            ),
            image: '/bilder/storebrand/ia/ia-01-sporsmal.webp',
            alt: t(
              'Artikkeltopp der overskriften er formulert som spørsmålet «Hva gjør jeg ved skade på bil?»',
              'The top of an article where the heading is phrased as the question “What do I do if my car is damaged?”'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '02',
        tab: t('02 Visuelt', '02 Visual'),
        title: t('Brutt opp og visuelt', 'Broken up and visual'),
        lead: t(
          'Mindre løpende tekst, mer som engasjerer.',
          'Less running text, more that holds attention.'
        ),
        desc: t(
          'Faktabokser, ikoner og korte avsnitt gjør at hvert svar står for seg selv i stedet for å drukne i en vegg av tekst.',
          'Fact boxes, icons and short paragraphs let each answer stand on its own instead of drowning in a wall of text.'
        ),
        examples: [
          {
            title: t(
              'Faktaboksen løfter det viktigste ut av teksten',
              'The fact box lifts the essentials out of the text'
            ),
            desc: t(
              'Huskeregelen «sikre – varsle – hjelpe» ligger i en egen boks med ikon, med Norsk Luftambulanse oppgitt som kilde. Den står for seg selv og kan gjengis uten resten av avsnittet.',
              'The rule of thumb “secure – alert – help” sits in its own box with an icon, crediting Norsk Luftambulanse as the source. It stands on its own and can be quoted without the rest of the paragraph.'
            ),
            image: '/bilder/storebrand/ia/ia-02-visuelt.webp',
            alt: t(
              'Faktaboks med ikon som gjengir huskeregelen «sikre – varsle – hjelpe» fra Norsk Luftambulanse',
              'A fact box with an icon setting out the rule of thumb “secure – alert – help” from Norsk Luftambulanse'
            ),
            width: 1200,
            height: 261,
          },
        ],
      },
      {
        num: '03',
        tab: t('03 Punktlister', '03 Bullet lists'),
        title: t('Punktlister', 'Bullet lists'),
        lead: t('Gjør dataene tilgjengelige.', 'Make the data available.'),
        desc: t(
          'Strukturert innhold foretrekkes av AI. En punktliste gir én påstand per linje, uten at modellen må dele opp et avsnitt selv.',
          'AI prefers structured content. A bullet list gives one claim per line, without the model having to break a paragraph apart itself.'
        ),
        examples: [
          {
            title: t(
              'Dokumentasjonskravene som punktliste',
              'The documentation requirements as a bullet list'
            ),
            desc: t(
              'Kravene er delt opp i punkter framfor å ligge som et avsnitt. Hver linje er én påstand modellen kan lese ut for seg.',
              'The requirements are split into bullets rather than left as a paragraph. Each line is one claim the model can read out on its own.'
            ),
            image: '/bilder/storebrand/ia/ia-04-punktliste.webp',
            alt: t(
              'Avsnitt med punktliste over dokumentasjonskrav, og en overskrift formulert i jeg-form',
              'A section with a bullet list of documentation requirements, under a heading phrased in the first person'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '04',
        tab: t('04 Brukeren', '04 The customer'),
        title: t('Brukeren i sentrum', 'The customer at the centre'),
        lead: t(
          'Sider bygget rundt behov, ikke produktnivå.',
          'Pages built around needs, not product tiers.'
        ),
        desc: t(
          'Formuleringene tar utgangspunkt i kunden — «jeg» og «du» framfor produktnavn. Da ligner teksten på måten spørsmålet faktisk stilles.',
          'The wording starts from the customer — “I” and “you” rather than product names. That way the text resembles how the question is actually asked.'
        ),
        examples: [
          {
            title: t(
              'Overskriften skrevet fra kundens side',
              'The heading written from the customer’s side'
            ),
            desc: t(
              'Samme utsnitt, neste overskrift: «Hvordan får jeg veihjelp hvis bilen stopper?» — «jeg», ikke «veihjelpsdekning».',
              'Same crop, next heading: “How do I get roadside assistance if my car breaks down?” — “I”, not “roadside assistance cover”.'
            ),
            image: '/bilder/storebrand/ia/ia-04-punktliste.webp',
            alt: t(
              'Overskrift formulert i jeg-form: «Hvordan får jeg veihjelp hvis bilen stopper?»',
              'A heading phrased in the first person: “How do I get roadside assistance if my car breaks down?”'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '05',
        tab: t('05 Lenker', '05 Links'),
        title: t('Intern lenkestruktur', 'Internal link structure'),
        lead: t(
          'Lenker til relatert og relevant innhold.',
          'Links to related, relevant content.'
        ),
        desc: t(
          'Å peke videre til den URL-en som er aktuell for kunden akkurat der, viser modellen hvordan innholdet henger sammen.',
          'Pointing on to the URL that is relevant to the customer right there shows the model how the content fits together.'
        ),
        examples: [
          {
            title: t(
              'Lenker rett til handlingen kunden er ute etter',
              'Links straight to the action the customer wants'
            ),
            desc: t(
              'Der teksten nevner å melde skade, ligger knappen som faktisk gjør det. Lenkene peker til den URL-en som er relevant akkurat i det avsnittet, ikke til en generell forside.',
              'Where the text mentions filing a claim, the button that actually does it sits right there. The links point to the URL relevant to that very paragraph, not to a general landing page.'
            ),
            image: '/bilder/storebrand/ia/ia-06-internlenker.webp',
            alt: t(
              'Avsnitt om å melde bilskade med knappen «Få veiledning og meld skade» rett under',
              'A section about filing a car insurance claim with the button “Get guidance and file a claim” directly below it'
            ),
            width: 1600,
            height: 667,
          },
          {
            title: t(
              'En «Se også» som binder temaene sammen',
              'A “See also” that ties the topics together'
            ),
            desc: t(
              'Nederst ligger inngangene til nærliggende forsikringer. Det gir kunden en vei videre — og viser modellen hvilke sider som hører til samme tema.',
              'At the bottom sit the entry points to neighbouring insurance products. That gives the customer somewhere to go next — and shows the model which pages belong to the same topic.'
            ),
            image: '/bilder/storebrand/ia/ia-06-se-ogsa.webp',
            alt: t(
              '«Se også»-seksjon med lenkeknapper til hus-, person-, ulykkes-, reise- og helseforsikring',
              'A “See also” section with link buttons to home, life, accident, travel and health insurance'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '06',
        tab: t('06 Tabeller', '06 Tables'),
        title: t('Tabeller', 'Tables'),
        lead: t('Enkelt for AI å sitere.', 'Easy for AI to cite.'),
        desc: t(
          'En tabell gjør sammenligninger — dekning, egenandel, pris — direkte siterbare uten at modellen må tolke løpende tekst.',
          'A table makes comparisons — cover, deductible, price — directly quotable, without the model having to interpret running text.'
        ),
        examples: [
          {
            title: t('Dekningen satt opp som tabell', 'Cover laid out as a table'),
            desc: t(
              'Delkasko, kasko og super sammenlignet rad for rad. En modell kan lese ut «dekker kasko kollisjon?» direkte fra tabellen i stedet for å tolke et avsnitt med forbehold.',
              'Partial, comprehensive and super cover compared row by row. A model can read “does comprehensive cover a collision?” straight off the table instead of interpreting a paragraph full of caveats.'
            ),
            image: '/bilder/storebrand/ia/ia-07-tabell.webp',
            alt: t(
              'Tabell som sammenligner hva delkasko, kasko og super dekker',
              'A table comparing what partial, comprehensive and super cover include'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '07',
        tab: t('07 Eksperter', '07 Experts'),
        title: t('Ekspertprofiler', 'Expert profiles'),
        lead: t(
          'Kvalitetssikret innhold med navngitte bidragsytere.',
          'Quality-assured content with named contributors.'
        ),
        desc: t(
          'Ekspertise og tydelig avsender er særlig viktig. Et navn med rolle og kobling videre gjør innholdet til noe AI kan vise til.',
          'Expertise and a clear author matter especially. A name with a role and a link onward turns the content into something the AI can point to.'
        ),
        examples: [
          {
            title: t(
              'Navngitte eksperter under artikkelen',
              'Named experts below the article'
            ),
            desc: t(
              'Innholdet er signert av skadesjef og fagspesialist med bilde, rolle og tilhørighet. Det er koblingen mellom en påstand og en faktisk person AI-en ser etter.',
              'The content is signed by the head of claims and a subject specialist, with a photo, a role and an affiliation. The link between a claim and an actual person is exactly what the AI is looking for.'
            ),
            image: '/bilder/storebrand/ia/ia-08-eksperter.webp',
            alt: t(
              'Seksjonen «Storebrand ekspertise» med to ekspertkort: skadesjef og fagspesialist',
              'The “Storebrand expertise” section with two expert cards: head of claims and subject specialist'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
      {
        num: '08',
        tab: t('08 FAQ', '08 FAQ'),
        title: t('Utfyllende FAQ', 'A thorough FAQ'),
        lead: t(
          'Bygget på hva, hvem, hvordan og når.',
          'Built on what, who, how and when.'
        ),
        desc: t(
          'En FAQ som dekker oppfølgingsspørsmålene blir særlig premiert, fordi den svarer på delspørsmålene AI-en genererer i bakgrunnen.',
          'An FAQ that covers the follow-up questions is particularly rewarded, because it answers the sub-questions the AI generates in the background.'
        ),
        examples: [
          {
            title: t(
              'FAQ som fanger opp oppfølgingsspørsmålene',
              'An FAQ that catches the follow-up questions'
            ),
            desc: t(
              'Hvem takserer skaden, når får jeg leiebil, hvor lang tid tar saken, hva skjer med bonusen. Det er nettopp slike delspørsmål AI-en genererer i bakgrunnen når noen spør om bilskade.',
              'Who assesses the damage, when do I get a hire car, how long does the case take, what happens to my no-claims bonus. These are exactly the sub-questions the AI generates in the background when someone asks about car damage.'
            ),
            image: '/bilder/storebrand/ia/ia-09-faq.webp',
            alt: t(
              'FAQ-seksjon med fire sammenslåtte spørsmål om taksering, leiebil, saksbehandlingstid og bonus',
              'An FAQ section with four collapsed questions about damage assessment, hire cars, processing time and no-claims bonus'
            ),
            width: 1600,
            height: 667,
          },
        ],
      },
    ],

    // Det omstrukturerte forslaget i full lengde — de åtte grepene satt sammen på
    // én side. Sammenlignes med `storebrand-idag.webp`, som er dagens artikkel.
    iaAfter: {
      image: '/bilder/storebrand/ia/storebrand-etter.webp',
      alt: t(
        'Omstrukturert artikkelside på storebrand.no i full lengde, med spørsmålsoverskrifter, faktaboks, punktlister, tabell, FAQ og ekspertkort',
        'The restructured article page on storebrand.no at full length, with question headings, a fact box, bullet lists, a table, an FAQ and expert cards'
      ),
      width: 1100,
      height: 1792,
    },

    // Skjermdumpene som ligger inline i JSX-en, men som trenger oversatt
    // alternativ tekst som alle de andre.
    currentArticle: {
      image: '/bilder/storebrand/storebrand-idag.webp',
      alt: t(
        'Artikkelside på storebrand.no i full lengde — lang og tettpakket',
        'An article page on storebrand.no at full length — long and densely packed'
      ),
      zoomAlt: t(
        'Full skjermdump av en artikkelside på storebrand.no slik den ser ut i dag',
        'A full screenshot of an article page on storebrand.no as it looks today'
      ),
      width: 1100,
      height: 7104,
    },

    wikipedia: [
      {
        image: '/bilder/storebrand/wikipedia-for.webp',
        label: t('Før', 'Before'),
        alt: t(
          'Storebrands Wikipedia-infoboks før oppdatering, med nøkkeltall fra 2019',
          'The Storebrand Wikipedia infobox before the update, with key figures from 2019'
        ),
        note: t(
          'Forvaltningskapital fra 2019, resultat fra 2015 og fire datterselskaper.',
          'Assets under management from 2019, profit from 2015 and four subsidiaries.'
        ),
        zoomLabel: t(
          'Vis infoboksen før oppdatering i større format',
          'View the infobox before the update at a larger size'
        ),
        width: 519,
        height: 1455,
      },
      {
        image: '/bilder/storebrand/wikipedia-etter.webp',
        label: t('Etter', 'After'),
        alt: t(
          'Storebrands Wikipedia-infoboks etter oppdatering, med nøkkeltall fra 2025',
          'The Storebrand Wikipedia infobox after the update, with key figures from 2025'
        ),
        note: t(
          'Tall fra 2025, riktig styreleder og alle åtte datterselskaper. Informasjonen er markert med kildehenvisninger til tredjepartskilder.',
          'Figures from 2025, the correct chair of the board and all eight subsidiaries. The information carries citations to third-party sources.'
        ),
        zoomLabel: t(
          'Vis infoboksen etter oppdatering i større format',
          'View the infobox after the update at a larger size'
        ),
        width: 302,
        height: 1101,
      },
    ],
  };
}
