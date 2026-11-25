export interface ToolFAQ {
  question: string
  answer: string
}

export interface ToolStep {
  title: string
  description: string
}

export interface RelatedTool {
  slug: string
  name: string
}

export interface ToolContent {
  slug: string
  nameNL: string
  title: string // max 60 chars
  description: string // 140-160 chars
  h1: string
  steps: ToolStep[]
  whenToUse: string // 2-3 paragraphs
  faq: ToolFAQ[]
  relatedTools: RelatedTool[]
}

export const toolsContent: Record<string, ToolContent> = {
  'merge-pdf': {
    slug: 'pdf-samenvoegen',
    nameNL: 'PDF Samenvoegen',
    title: 'PDF Samenvoegen — Gratis Online | VorzaPDF',
    description: 'Voeg meerdere PDF-bestanden samen tot één document. Snel, veilig en zonder registratie. Upload je bestanden en download direct het resultaat.',
    h1: 'PDF Samenvoegen',
    steps: [
      {
        title: 'Upload je PDF-bestanden',
        description: 'Sleep je bestanden naar het uploadveld of klik om bestanden te selecteren. Je kunt meerdere PDF\'s tegelijk uploaden.',
      },
      {
        title: 'Orden je bestanden',
        description: 'De bestanden worden samengevoegd in de volgorde waarin je ze uploadt. Zorg dat ze in de juiste volgorde staan.',
      },
      {
        title: 'Download je samengevoegd PDF',
        description: 'Klik op "PDF\'s samenvoegen" en download direct het gecombineerde bestand. Je bestanden worden automatisch verwijderd van onze server.',
      },
    ],
    whenToUse: `PDF samenvoegen is handig wanneer je meerdere losse documenten wilt combineren in één overzichtelijk bestand. Denk aan het bundelen van facturen voor je boekhouding, het samenvoegen van hoofdstukken tot één rapport, of het combineren van gescande pagina's tot één document.

Voor ondernemers en zzp'ers in Nederland en België is dit bijzonder nuttig bij het indienen van documenten bij de KVK, Belastingdienst of bank. In plaats van vijf losse bijlagen stuur je één gestructureerd PDF-bestand.

Ook voor sollicitaties is PDF samenvoegen handig: combineer je cv, motivatiebrief en diploma's in één professioneel document dat je als bijlage kunt meesturen.`,
    faq: [
      {
        question: 'Is het veilig om PDF\'s samen te voegen op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verzonden en direct na verwerking automatisch verwijderd van onze server. We slaan geen bestanden op en delen ze met niemand.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden uploaden tot 50 MB per bestand. Voor de meeste documenten is dit ruim voldoende.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd. We bewaren nooit kopieën van je documenten.',
      },
      {
        question: 'Werkt PDF samenvoegen op mobiel?',
        answer: 'Ja, VorzaPDF werkt volledig in je browser en is geoptimaliseerd voor mobiele apparaten. Je hebt geen app nodig.',
      },
      {
        question: 'Hoeveel kost PDF samenvoegen?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kun je kiezen uit een eenmalige betaling (€1,20), een creditpakket (€4,99 voor 5 credits) of een maandabonnement (€7,99 voor onbeperkt gebruik).',
      },
      {
        question: 'Hoeveel PDF\'s kan ik tegelijk samenvoegen?',
        answer: 'Je kunt meerdere PDF-bestanden tegelijk uploaden en samenvoegen. Er is geen limiet op het aantal bestanden, alleen op de totale bestandsgrootte.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-splitsen', name: 'PDF Splitsen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-paginas-verwijderen', name: 'Pagina\'s Verwijderen' },
    ],
  },

  'split-pdf': {
    slug: 'pdf-splitsen',
    nameNL: 'PDF Splitsen',
    title: 'PDF Splitsen — Gratis Online | VorzaPDF',
    description: 'Splits een PDF in losse pagina\'s. Elke pagina wordt een apart PDF-bestand, gebundeld in een ZIP. Snel en veilig, zonder installatie.',
    h1: 'PDF Splitsen',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF-bestand naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Automatisch splitsen',
        description: 'VorzaPDF splitst je PDF automatisch in losse pagina\'s. Elke pagina wordt een apart bestand.',
      },
      {
        title: 'Download de ZIP',
        description: 'Download een ZIP-bestand met alle losse pagina\'s als aparte PDF-bestanden.',
      },
    ],
    whenToUse: `PDF splitsen is ideaal als je één of meerdere specifieke pagina's uit een groot document nodig hebt. Bijvoorbeeld bij het extraheren van een enkele factuur uit een bundel, of het losmaken van een specifiek hoofdstuk uit een rapport.

In de administratie kom je vaak grote PDF-bestanden tegen met meerdere documenten erin. Met PDF splitsen kun je snel de juiste pagina's eruit halen voor je boekhouding of belastingaangifte.

Ook handig als je een gescand document hebt ontvangen met meerdere pagina's en je wilt ze apart opslaan of doorsturen naar verschillende personen.`,
    faq: [
      {
        question: 'Is het veilig om een PDF te splitsen op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verzonden en direct na verwerking automatisch verwijderd. We slaan geen kopieën op.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden uploaden tot 50 MB. Voor de meeste documenten is dit ruim voldoende.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle uploads worden direct na verwerking verwijderd van onze server.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, VorzaPDF werkt volledig in de browser en is geschikt voor smartphones en tablets.',
      },
      {
        question: 'Hoeveel kost PDF splitsen?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'In welk formaat krijg ik de gesplitste pagina\'s?',
        answer: 'Je ontvangt een ZIP-bestand met daarin elke pagina als apart PDF-bestand, genummerd per pagina.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-paginas-verwijderen', name: 'Pagina\'s Verwijderen' },
      { slug: 'pdf-draaien', name: 'PDF Draaien' },
    ],
  },

  'compress-pdf': {
    slug: 'pdf-comprimeren',
    nameNL: 'PDF Comprimeren',
    title: 'PDF Comprimeren — Gratis Online | VorzaPDF',
    description: 'Verklein je PDF-bestand met behoud van kwaliteit. Ideaal voor e-mail bijlagen en uploads. Snel, veilig en zonder registratie.',
    h1: 'PDF Comprimeren',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Automatisch comprimeren',
        description: 'VorzaPDF verkleint je PDF automatisch met behoud van de originele kwaliteit.',
      },
      {
        title: 'Download het verkleinde bestand',
        description: 'Download de gecomprimeerde PDF. Het origineel wordt niet aangepast.',
      },
    ],
    whenToUse: `PDF comprimeren is onmisbaar wanneer je een PDF-bestand moet versturen via e-mail maar het bestand te groot is. De meeste mailproviders hebben een limiet van 10-25 MB voor bijlagen.

Bij het uploaden van documenten naar portalen van de overheid, banken of werkgevers is er vaak een maximale bestandsgrootte. Met VorzaPDF verklein je je PDF zodat deze binnen de limieten past, zonder kwaliteitsverlies.

Ook handig voor het opslaan van gescande documenten. Scans van hoge kwaliteit zijn vaak onnodig groot — comprimeer ze om opslagruimte te besparen op je computer of in de cloud.`,
    faq: [
      {
        question: 'Is het veilig om PDF\'s te comprimeren op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct daarna automatisch verwijderd. We bewaren geen kopieën.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden voor compressie.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd van onze server.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, VorzaPDF is volledig responsief en werkt op elk apparaat met een browser.',
      },
      {
        question: 'Hoeveel kost PDF comprimeren?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Verlies ik kwaliteit bij het comprimeren?',
        answer: 'VorzaPDF optimaliseert de interne structuur van je PDF zonder de visuele kwaliteit aan te tasten. Tekst en afbeeldingen blijven scherp.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-naar-jpg', name: 'PDF naar JPG' },
      { slug: 'pdf-watermerk', name: 'Watermerk op PDF' },
    ],
  },

  'rotate-pdf': {
    slug: 'pdf-draaien',
    nameNL: 'PDF Draaien',
    title: 'PDF Draaien — Gratis Online | VorzaPDF',
    description: 'Draai alle pagina\'s van je PDF 90°, 180° of 270°. Handig voor gescande documenten die verkeerd staan. Snel en gratis.',
    h1: 'PDF Draaien',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF-bestand naar het uploadveld of klik om te selecteren.',
      },
      {
        title: 'Kies de draaihoek',
        description: 'Selecteer of je de pagina\'s 90° met de klok mee, 180° of 270° wilt draaien.',
      },
      {
        title: 'Download de gedraaide PDF',
        description: 'Klik op "PDF Draaien" en download het resultaat direct.',
      },
    ],
    whenToUse: `PDF draaien is vooral handig bij gescande documenten die in de verkeerde oriëntatie zijn opgeslagen. Dit komt vaak voor bij scanners die pagina's automatisch invoeren — soms komen ze ondersteboven of op hun kant terecht.

Als je een document hebt ontvangen dat in landschapsformaat is opgeslagen terwijl het in portretformaat zou moeten staan, kun je het eenvoudig corrigeren met deze tool.

Ook nuttig voor formulieren van de overheid of officiële documenten die je moet invullen en die in de verkeerde richting zijn gescand. Draai ze snel in de juiste stand voordat je ze doorstuurt.`,
    faq: [
      {
        question: 'Is het veilig om PDF\'s te draaien op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd. We bewaren geen kopieën.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, de tool werkt in elke mobiele browser zonder app.',
      },
      {
        question: 'Hoeveel kost PDF draaien?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Kan ik individuele pagina\'s draaien?',
        answer: 'Deze tool draait alle pagina\'s tegelijk. Wil je specifieke pagina\'s aanpassen? Gebruik dan onze AI PDF Editor.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-paginas-verwijderen', name: 'Pagina\'s Verwijderen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-bewerken', name: 'PDF Bewerken met AI' },
    ],
  },

  'remove-pages': {
    slug: 'pdf-paginas-verwijderen',
    nameNL: 'Pagina\'s Verwijderen',
    title: 'Pagina\'s Verwijderen uit PDF — Gratis | VorzaPDF',
    description: 'Verwijder specifieke pagina\'s uit je PDF-bestand. Voer de paginanummers in en download het resultaat direct. Snel en gratis.',
    h1: 'Pagina\'s Verwijderen uit PDF',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Voer paginanummers in',
        description: 'Typ de nummers van de pagina\'s die je wilt verwijderen, gescheiden door komma\'s (bijv. 1, 3, 5-7).',
      },
      {
        title: 'Download de bewerkte PDF',
        description: 'Klik op "Pagina\'s verwijderen" en download je PDF zonder de ongewenste pagina\'s.',
      },
    ],
    whenToUse: `Pagina's verwijderen is ideaal wanneer je een PDF hebt met overbodige pagina's die je niet wilt meesturen. Denk aan een rapport met een voorblad dat je wilt weglaten, of een document met lege pagina's aan het einde.

Bij het delen van contracten of offertes wil je soms bepaalde bijlagen of voorwaarden achterwege laten. Met deze tool verwijder je precies de pagina's die niet relevant zijn voor de ontvanger.

Ook handig bij gescande documenten waar per ongeluk een verkeerde pagina is meegescand, of bij het voorbereiden van documenten voor officiële instanties waar je alleen specifieke pagina's hoeft in te leveren.`,
    faq: [
      {
        question: 'Is het veilig om pagina\'s te verwijderen op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking automatisch verwijderd van onze server.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, VorzaPDF werkt in elke browser, ook op je smartphone.',
      },
      {
        question: 'Hoeveel kost het?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Kan ik een reeks pagina\'s opgeven?',
        answer: 'Ja, je kunt individuele nummers (1, 3, 5) of reeksen (5-7) opgeven, gescheiden door komma\'s.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-splitsen', name: 'PDF Splitsen' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-draaien', name: 'PDF Draaien' },
    ],
  },

  'pdf-to-word': {
    slug: 'pdf-naar-word',
    nameNL: 'PDF naar Word',
    title: 'PDF naar Word Converteren — Gratis | VorzaPDF',
    description: 'Converteer PDF naar bewerkbaar Word-document (.docx). Tekst en opmaak worden behouden. Snel, veilig en zonder registratie.',
    h1: 'PDF naar Word Converteren',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF-bestand naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Automatisch converteren',
        description: 'VorzaPDF extraheert de tekst uit je PDF en maakt er een bewerkbaar Word-document van.',
      },
      {
        title: 'Download het Word-bestand',
        description: 'Download je .docx bestand en open het in Word, Google Docs of een ander tekstverwerkingsprogramma.',
      },
    ],
    whenToUse: `PDF naar Word converteren is essentieel als je de tekst in een PDF wilt bewerken. PDF-bestanden zijn ontworpen om niet-bewerkbaar te zijn, maar soms moet je toch aanpassingen maken — bijvoorbeeld in een contract, verslag of formulier.

Voor studenten is dit handig bij het verwerken van studiemateriaal. Je kunt de tekst uit een PDF halen en er aantekeningen bij maken in Word. Ook bij het bewerken van een cv dat je alleen als PDF hebt, is deze tool onmisbaar.

Administratieve medewerkers gebruiken deze tool om gegevens uit PDF-formulieren over te nemen in hun eigen documenten, zonder alles handmatig over te hoeven typen.`,
    faq: [
      {
        question: 'Is het veilig om PDF naar Word te converteren op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd. We bewaren geen kopieën.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden voor conversie.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, je kunt het Word-bestand downloaden op elk apparaat en later openen.',
      },
      {
        question: 'Hoeveel kost PDF naar Word?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Blijft de opmaak behouden?',
        answer: 'VorzaPDF detecteert automatisch koppen en paragrafen. Complexe opmaak zoals tabellen kan beperkt worden overgenomen.',
      },
    ],
    relatedTools: [
      { slug: 'word-naar-pdf', name: 'Word naar PDF' },
      { slug: 'pdf-bewerken', name: 'PDF Bewerken met AI' },
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten' },
    ],
  },

  'pdf-to-jpg': {
    slug: 'pdf-naar-jpg',
    nameNL: 'PDF naar JPG',
    title: 'PDF naar JPG Converteren — Gratis | VorzaPDF',
    description: 'Converteer elke pagina van je PDF naar een JPG-afbeelding van hoge kwaliteit. Download alle afbeeldingen als ZIP. Snel en gratis.',
    h1: 'PDF naar JPG Converteren',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Automatisch converteren',
        description: 'Elke pagina van je PDF wordt omgezet naar een scherpe JPG-afbeelding.',
      },
      {
        title: 'Download de afbeeldingen',
        description: 'Download een ZIP-bestand met alle pagina\'s als losse JPG-bestanden.',
      },
    ],
    whenToUse: `PDF naar JPG is handig wanneer je afbeeldingen uit een PDF nodig hebt voor een presentatie, social media of website. Niet elk platform accepteert PDF-bestanden, maar JPG-afbeeldingen worden overal ondersteund.

Als je een grafiek, diagram of infographic uit een PDF wilt delen op LinkedIn, Instagram of in een e-mail, converteer je de relevante pagina simpelweg naar een afbeelding.

Ook nuttig bij het maken van previews of thumbnails van documenten, bijvoorbeeld voor een documentbeheersysteem of portfolio. Elke pagina wordt een scherpe afbeelding die je overal kunt gebruiken.`,
    faq: [
      {
        question: 'Is het veilig om PDF naar JPG te converteren op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, de tool werkt in elke browser op elk apparaat.',
      },
      {
        question: 'Hoeveel kost PDF naar JPG?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Wat is de kwaliteit van de afbeeldingen?',
        answer: 'De afbeeldingen worden gerenderd op 2x resolutie (150 DPI equivalent) voor scherpe, heldere resultaten.',
      },
    ],
    relatedTools: [
      { slug: 'jpg-naar-pdf', name: 'JPG naar PDF' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-splitsen', name: 'PDF Splitsen' },
    ],
  },

  'jpg-to-pdf': {
    slug: 'jpg-naar-pdf',
    nameNL: 'JPG naar PDF',
    title: 'JPG naar PDF Converteren — Gratis | VorzaPDF',
    description: 'Converteer JPG- en PNG-afbeeldingen naar een professioneel PDF-document. Meerdere foto\'s in één PDF. Snel, veilig en gratis.',
    h1: 'JPG naar PDF Converteren',
    steps: [
      {
        title: 'Upload je afbeeldingen',
        description: 'Sleep je JPG- of PNG-bestanden naar het uploadveld. Je kunt meerdere afbeeldingen tegelijk uploaden.',
      },
      {
        title: 'Automatisch converteren',
        description: 'VorzaPDF plaatst elke afbeelding netjes op een A4-pagina met de juiste schaling.',
      },
      {
        title: 'Download de PDF',
        description: 'Download je PDF-bestand met alle afbeeldingen netjes geordend.',
      },
    ],
    whenToUse: `JPG naar PDF converteren is ideaal wanneer je foto's of gescande afbeeldingen wilt bundelen in één professioneel document. Denk aan het samenstellen van een fotoboek, portfolio of bewijsstukken.

Bij het indienen van documenten bij de gemeente, UWV of Belastingdienst wordt vaak gevraagd om een PDF-bestand. Als je alleen foto's hebt van je documenten (bijvoorbeeld met je telefoon gefotografeerd), kun je ze hiermee omzetten naar een nette PDF.

Ook handig voor het bewaren van bonnetjes en kwitanties voor je administratie. Maak foto's van je bonnen en converteer ze naar één overzichtelijk PDF-bestand.`,
    faq: [
      {
        question: 'Is het veilig om afbeeldingen te converteren op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt afbeeldingen tot 50 MB per bestand uploaden.',
      },
      {
        question: 'Worden mijn bestanden bewaard op de server?',
        answer: 'Nee, alle uploads worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, ideaal voor het direct converteren van foto\'s die je met je telefoon hebt gemaakt.',
      },
      {
        question: 'Hoeveel kost JPG naar PDF?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Welke bestandsformaten worden ondersteund?',
        answer: 'Je kunt JPG/JPEG en PNG-bestanden uploaden. Alle afbeeldingen worden netjes geschaald naar A4-formaat.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-naar-jpg', name: 'PDF naar JPG' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'doc-to-pdf': {
    slug: 'word-naar-pdf',
    nameNL: 'Word naar PDF',
    title: 'Word naar PDF Converteren — Gratis | VorzaPDF',
    description: 'Converteer Word-documenten (.docx, .doc) naar PDF met behoud van opmaak, lettertypes en afbeeldingen. Ook .txt en HTML. Snel, veilig en zonder registratie.',
    h1: 'Word naar PDF Converteren',
    steps: [
      {
        title: 'Upload je document',
        description: 'Sleep je Word-document (.docx, .doc), .txt of .html bestand naar het uploadveld of klik om te selecteren.',
      },
      {
        title: 'Automatisch converteren',
        description: 'VorzaPDF zet je document om naar een netjes opgemaakt PDF-bestand met correcte paginering.',
      },
      {
        title: 'Download de PDF',
        description: 'Download je PDF-bestand direct. Het origineel wordt niet aangepast.',
      },
    ],
    whenToUse: `Document naar PDF converteren is essentieel wanneer je een tekstbestand of factuur wilt delen in een professioneel, niet-bewerkbaar formaat. PDF-bestanden zien er op elk apparaat hetzelfde uit, wat ze ideaal maakt voor officiële communicatie.

Voor ondernemers die facturen versturen als tekstbestand of HTML is deze tool onmisbaar. Converteer je factuur naar PDF voordat je hem naar je klant stuurt — het oogt professioneler en kan niet per ongeluk worden aangepast.

Ook handig voor het archiveren van teksten, notities of HTML-pagina's als PDF. Zo bewaar je ze in een universeel formaat dat altijd leesbaar blijft, ongeacht het programma dat je gebruikt.`,
    faq: [
      {
        question: 'Is het veilig om documenten te converteren op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn bestanden bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, VorzaPDF werkt op elk apparaat met een browser.',
      },
      {
        question: 'Hoeveel kost document naar PDF?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Welke bestandsformaten worden ondersteund?',
        answer: 'Je kunt .txt (platte tekst) en .html (webpagina) bestanden uploaden en converteren naar PDF.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
    ],
  },

  'watermark-pdf': {
    slug: 'pdf-watermerk',
    nameNL: 'Watermerk op PDF',
    title: 'Watermerk op PDF Zetten — Gratis | VorzaPDF',
    description: 'Voeg een tekst-watermerk toe aan elke pagina van je PDF. Bescherm je documenten tegen ongeoorloofd gebruik. Snel en gratis.',
    h1: 'Watermerk op PDF Zetten',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF-bestand naar het uploadveld of klik om te selecteren.',
      },
      {
        title: 'Voer je watermerktekst in',
        description: 'Typ de tekst die als watermerk op elke pagina moet verschijnen, bijvoorbeeld "VERTROUWELIJK" of "CONCEPT".',
      },
      {
        title: 'Download de PDF met watermerk',
        description: 'Download je PDF met het watermerk diagonaal over elke pagina.',
      },
    ],
    whenToUse: `Een watermerk op je PDF plaatsen is belangrijk om je documenten te beschermen tegen ongeoorloofd gebruik of verspreiding. Markeer vertrouwelijke documenten met "VERTROUWELIJK" of conceptversies met "CONCEPT".

Bij het delen van offertes of contracten in de onderhandelingsfase kun je een watermerk "CONCEPT" toevoegen, zodat duidelijk is dat het nog geen definitieve versie betreft.

Ook nuttig voor creatieve professionals die portfolio's of presentaties delen en willen aangeven dat het materiaal auteursrechtelijk beschermd is. Een watermerk ontmoedigt ongeoorloofd kopiëren.`,
    faq: [
      {
        question: 'Is het veilig om een watermerk toe te voegen op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, de tool werkt in elke browser op elk apparaat.',
      },
      {
        question: 'Hoeveel kost het?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Kan ik de watermerktekst zelf kiezen?',
        answer: 'Ja, je kunt elke gewenste tekst invoeren als watermerk. Populaire opties zijn "VERTROUWELIJK", "CONCEPT" of "NIET KOPIËREN".',
      },
    ],
    relatedTools: [
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-paginanummers', name: 'Paginanummers in PDF' },
      { slug: 'pdf-draaien', name: 'PDF Draaien' },
    ],
  },

  'page-numbers': {
    slug: 'pdf-paginanummers',
    nameNL: 'Paginanummers in PDF',
    title: 'Paginanummers in PDF — Gratis | VorzaPDF',
    description: 'Voeg automatisch paginanummers toe aan je PDF. Kies boven- of onderkant. Ideaal voor rapporten en scripties. Snel en gratis.',
    h1: 'Paginanummers Toevoegen aan PDF',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Kies de positie',
        description: 'Selecteer of de paginanummers boven of onder aan de pagina moeten komen.',
      },
      {
        title: 'Download de PDF met paginanummers',
        description: 'Download je PDF met automatisch genummerde pagina\'s.',
      },
    ],
    whenToUse: `Paginanummers toevoegen is essentieel voor professionele documenten zoals rapporten, scripties, handleidingen en contracten. Zonder paginanummers is het lastig om naar specifieke pagina's te verwijzen.

Voor studenten die een scriptie of verslag inleveren zijn paginanummers vaak verplicht. Met VorzaPDF voeg je ze in enkele seconden toe, zonder het hele document opnieuw op te moeten maken.

Ook handig voor het organiseren van vergaderstukken, notulen of juridische documenten. Met paginanummers kan iedereen snel de juiste pagina vinden tijdens een bespreking.`,
    faq: [
      {
        question: 'Is het veilig om paginanummers toe te voegen op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, VorzaPDF werkt in elke browser op elk apparaat.',
      },
      {
        question: 'Hoeveel kost het?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Kan ik kiezen waar de nummers komen?',
        answer: 'Ja, je kunt kiezen tussen boven- of onderkant van de pagina. De nummers worden gecentreerd geplaatst.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-watermerk', name: 'Watermerk op PDF' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'summarize-pdf': {
    slug: 'pdf-samenvatten',
    nameNL: 'PDF Samenvatten met AI',
    title: 'PDF Samenvatten met AI — Gratis | VorzaPDF',
    description: 'Laat AI je PDF samenvatten in seconden. Krijg de kernpunten en inzichten uit elk document. Snel, veilig en in het Nederlands.',
    h1: 'PDF Samenvatten met AI',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF-bestand naar het uploadveld of klik om te selecteren.',
      },
      {
        title: 'AI analyseert je document',
        description: 'Onze AI leest je document en identificeert de belangrijkste punten en conclusies.',
      },
      {
        title: 'Lees de samenvatting',
        description: 'Bekijk de samenvatting met de kernpunten van je document, direct in je browser.',
      },
    ],
    whenToUse: `PDF samenvatten met AI is ideaal wanneer je snel de essentie van een lang document wilt begrijpen zonder alles te hoeven lezen. Denk aan onderzoeksrapporten, beleidsstukken of juridische documenten.

Voor professionals die dagelijks veel documenten verwerken bespaart deze tool uren leestijd. Upload een rapport en krijg binnen seconden de belangrijkste conclusies en aanbevelingen.

Studenten gebruiken deze tool om snel de kern van studiemateriaal te begrijpen voordat ze het volledige document lezen. Zo kun je sneller bepalen welke bronnen relevant zijn voor je onderzoek.`,
    faq: [
      {
        question: 'Is het veilig om PDF\'s te laten samenvatten op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt. De inhoud wordt tijdelijk naar onze AI gestuurd voor analyse en direct daarna verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden. De tekst wordt beperkt tot ca. 12.000 tekens voor optimale verwerking.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, je bestanden en de samenvatting worden niet opgeslagen na verwerking.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, je kunt de samenvatting direct lezen op je smartphone of tablet.',
      },
      {
        question: 'Hoeveel kost PDF samenvatten?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'In welke taal is de samenvatting?',
        answer: 'De AI maakt de samenvatting in dezelfde taal als het originele document. Nederlandse documenten krijgen een Nederlandse samenvatting.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-bewerken', name: 'PDF Bewerken met AI' },
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'edit-pdf': {
    slug: 'pdf-bewerken',
    nameNL: 'PDF Bewerken met AI',
    title: 'PDF Bewerken met AI — Gratis | VorzaPDF',
    description: 'Bewerk je PDF met AI. Tekst vervangen, toevoegen of verwijderen — vertel gewoon wat je wilt aanpassen. Snel en in het Nederlands.',
    h1: 'PDF Bewerken met AI',
    steps: [
      {
        title: 'Upload je PDF',
        description: 'Sleep je PDF naar het uploadveld of klik om te selecteren.',
      },
      {
        title: 'Geef instructies aan de AI',
        description: 'Vertel in het chatvenster wat je wilt aanpassen, bijvoorbeeld "Vervang het adres op pagina 1" of "Voeg een titel toe".',
      },
      {
        title: 'Download de bewerkte PDF',
        description: 'Bekijk het resultaat in de preview en download je aangepaste PDF.',
      },
    ],
    whenToUse: `PDF bewerken met AI is de slimste manier om snel aanpassingen te doen in een PDF-bestand. In plaats van complexe PDF-editors te gebruiken, vertel je in gewoon Nederlands wat er moet veranderen.

Ideaal voor het aanpassen van een fout in een factuur, het wijzigen van contactgegevens in een offerte, of het toevoegen van een opmerking aan een contract. De AI begrijpt je instructie en voert de wijziging automatisch uit.

Ook handig voor het vertalen van tekst in een PDF, het aanpassen van datums, of het toevoegen van ontbrekende informatie. Je hoeft niet te weten hoe PDF-bewerking technisch werkt — de AI doet het voor je.`,
    faq: [
      {
        question: 'Is het veilig om PDF\'s te bewerken op VorzaPDF?',
        answer: 'Ja, je bestanden worden versleuteld verwerkt. De inhoud wordt tijdelijk geanalyseerd door AI en direct na verwerking verwijderd.',
      },
      {
        question: 'Wat is de maximale bestandsgrootte?',
        answer: 'Je kunt PDF-bestanden tot 50 MB uploaden voor bewerking.',
      },
      {
        question: 'Worden mijn PDF\'s bewaard op de server?',
        answer: 'Nee, alle bestanden worden direct na verwerking verwijderd.',
      },
      {
        question: 'Werkt het op mobiel?',
        answer: 'Ja, maar voor de beste ervaring raden we een desktop-browser aan vanwege de PDF-preview en het chatvenster.',
      },
      {
        question: 'Hoeveel kost PDF bewerken?',
        answer: 'Je eerste conversie per dag is gratis. Daarna kies je uit een eenmalige betaling (€1,20), credits (€4,99 voor 5) of onbeperkt (€7,99/maand).',
      },
      {
        question: 'Welke bewerkingen kan de AI uitvoeren?',
        answer: 'De AI kan tekst vervangen, toevoegen en verwijderen, en afbeeldingen invoegen. Je geeft instructies in gewoon Nederlands.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten met AI' },
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
      { slug: 'pdf-watermerk', name: 'Watermerk op PDF' },
    ],
  },

  'ocr-pdf': {
    slug: 'pdf-ocr',
    nameNL: 'PDF OCR (doorzoekbaar maken)',
    title: 'PDF OCR: gescande PDF doorzoekbaar maken | VorzaPDF',
    description:
      'Maak een gescande PDF doorzoekbaar met OCR. Herkent Nederlandse en Engelse tekst zodat je kunt zoeken, kopiëren en selecteren. Gratis, veilig en zonder registratie.',
    h1: 'Gescande PDF doorzoekbaar maken met OCR',
    steps: [
      {
        title: 'Upload je gescande PDF',
        description: 'Sleep je gescande PDF naar het uploadveld of klik om een bestand te selecteren.',
      },
      {
        title: 'Automatische tekstherkenning',
        description: 'VorzaPDF leest elke pagina met OCR en herkent de Nederlandse en Engelse tekst.',
      },
      {
        title: 'Download de doorzoekbare PDF',
        description: 'Download je PDF met een doorzoekbare tekstlaag. Je kunt nu zoeken, kopiëren en selecteren.',
      },
    ],
    whenToUse: `Een gescande PDF is eigenlijk een afbeelding: je kunt de tekst niet selecteren, kopiëren of doorzoeken. Met OCR (optische tekstherkenning) zet VorzaPDF die afbeelding om in echte, doorzoekbare tekst, zonder dat het document er anders uitziet.

Dit is onmisbaar voor gescande contracten, facturen, brieven en oude documenten. Na OCR kun je met Ctrl+F door het document zoeken, tekst kopiëren naar Word, en het bestand gebruiken in onze AI-tools zoals samenvatten.

VorzaPDF herkent Nederlandse en Engelse tekst en legt een onzichtbare tekstlaag over de originele scan. De opmaak en afbeeldingen blijven behouden; alleen de doorzoekbaarheid komt erbij.`,
    faq: [
      {
        question: 'Wat is OCR?',
        answer:
          'OCR staat voor optische tekstherkenning. Het herkent de letters in een gescande afbeelding en maakt er selecteerbare, doorzoekbare tekst van.',
      },
      {
        question: 'Welke talen worden herkend?',
        answer: 'VorzaPDF herkent Nederlandse en Engelse tekst in je gescande document.',
      },
      {
        question: 'Blijft mijn document er hetzelfde uitzien?',
        answer:
          'Ja. De originele scan blijft zichtbaar; er komt alleen een onzichtbare tekstlaag overheen zodat je kunt zoeken en kopiëren.',
      },
      {
        question: 'Hoeveel pagina\'s kan ik verwerken?',
        answer: 'Je kunt scans tot 30 pagina\'s doorzoekbaar maken. Grotere bestanden kun je eerst splitsen.',
      },
      {
        question: 'Worden mijn bestanden bewaard?',
        answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.',
      },
    ],
    relatedTools: [
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten met AI' },
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'ppt-to-pdf': {
    slug: 'powerpoint-naar-pdf',
    nameNL: 'PowerPoint naar PDF',
    title: 'PowerPoint naar PDF | VorzaPDF',
    description: 'Zet een PowerPoint-presentatie (.pptx, .ppt) om naar PDF met behoud van opmaak, lettertypes en afbeeldingen. Gratis, veilig en zonder registratie.',
    h1: 'PowerPoint naar PDF converteren',
    steps: [
      { title: 'Upload je presentatie', description: 'Sleep je .pptx of .ppt bestand naar het uploadveld of klik om te selecteren.' },
      { title: 'Automatisch converteren', description: 'VorzaPDF zet elke dia netjes om naar een pagina in de PDF.' },
      { title: 'Download de PDF', description: 'Download je PDF. De opmaak, lettertypes en afbeeldingen blijven behouden.' },
    ],
    whenToUse: `PowerPoint naar PDF omzetten is handig wanneer je een presentatie wilt delen zonder dat de ontvanger PowerPoint nodig heeft. Een PDF ziet er op elk apparaat hetzelfde uit en kan niet per ongeluk worden aangepast.

Ideaal voor het rondsturen van handouts, het uploaden van presentaties naar portalen, of het archiveren van dia's in een universeel formaat. VorzaPDF behoudt de opmaak, kleuren en afbeeldingen van je originele presentatie.`,
    faq: [
      { question: 'Blijft de opmaak behouden?', answer: 'Ja, lettertypes, kleuren, afbeeldingen en de indeling van je dia\'s blijven behouden in de PDF.' },
      { question: 'Welke formaten kan ik uploaden?', answer: 'Je kunt .pptx, .ppt en .odp presentaties uploaden.' },
      { question: 'Wordt elke dia een pagina?', answer: 'Ja, elke dia wordt een aparte pagina in de PDF.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
    ],
    relatedTools: [
      { slug: 'word-naar-pdf', name: 'Word naar PDF' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'protect-pdf': {
    slug: 'pdf-beveiligen',
    nameNL: 'PDF beveiligen met wachtwoord',
    title: 'PDF beveiligen met wachtwoord | VorzaPDF',
    description: 'Beveilig een PDF met een wachtwoord (256-bit versleuteling). Alleen wie het wachtwoord kent kan het document openen. Gratis, veilig en zonder registratie.',
    h1: 'PDF beveiligen met een wachtwoord',
    steps: [
      { title: 'Upload je PDF', description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.' },
      { title: 'Kies een wachtwoord', description: 'Vul het wachtwoord in dat nodig is om de PDF te openen.' },
      { title: 'Download de beveiligde PDF', description: 'Download je met een wachtwoord versleutelde PDF.' },
    ],
    whenToUse: `Een PDF beveiligen met een wachtwoord is belangrijk bij het versturen van vertrouwelijke documenten, zoals contracten, loonstroken, medische gegevens of financiële overzichten. Zonder het wachtwoord kan niemand het bestand openen.

VorzaPDF versleutelt je PDF met sterke 256-bit AES-versleuteling. Deel het wachtwoord via een apart kanaal (bijvoorbeeld telefonisch) voor de beste beveiliging.`,
    faq: [
      { question: 'Hoe sterk is de beveiliging?', answer: 'We gebruiken 256-bit AES-versleuteling, de standaard voor veilige PDF-beveiliging.' },
      { question: 'Wat als ik mijn wachtwoord vergeet?', answer: 'Zonder het wachtwoord kan de PDF niet geopend worden. Bewaar het wachtwoord goed.' },
      { question: 'Kan ik het wachtwoord later verwijderen?', answer: 'Ja, met de tool PDF ontgrendelen kun je het wachtwoord er weer afhalen.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-ontgrendelen', name: 'PDF ontgrendelen' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
    ],
  },

  'unlock-pdf': {
    slug: 'pdf-ontgrendelen',
    nameNL: 'PDF ontgrendelen',
    title: 'PDF ontgrendelen: wachtwoord verwijderen | VorzaPDF',
    description: 'Verwijder het wachtwoord van een PDF die je mag openen. Vul het huidige wachtwoord in en download een PDF zonder beveiliging. Gratis, veilig en zonder registratie.',
    h1: 'Wachtwoord van een PDF verwijderen',
    steps: [
      { title: 'Upload je beveiligde PDF', description: 'Sleep je met wachtwoord beveiligde PDF naar het uploadveld.' },
      { title: 'Vul het wachtwoord in', description: 'Geef het huidige wachtwoord op waarmee de PDF geopend wordt.' },
      { title: 'Download de ontgrendelde PDF', description: 'Download je PDF zonder wachtwoordbeveiliging.' },
    ],
    whenToUse: `Een PDF ontgrendelen is handig als je telkens een wachtwoord moet invoeren voor een document dat je zelf mag openen, bijvoorbeeld een bankafschrift of een beveiligde factuur. Na het verwijderen van het wachtwoord open je het bestand voortaan direct.

Je hebt het huidige wachtwoord nodig om de beveiliging te verwijderen. VorzaPDF kan geen wachtwoorden kraken van documenten waar je geen toegang toe hebt.`,
    faq: [
      { question: 'Heb ik het wachtwoord nodig?', answer: 'Ja, je moet het huidige wachtwoord kennen. We kunnen geen onbekende wachtwoorden kraken.' },
      { question: 'Kan ik elk beveiligd PDF ontgrendelen?', answer: 'Alleen PDF\'s waarvan je het wachtwoord kent en die je mag openen.' },
      { question: 'Is dit legaal?', answer: 'Ja, zolang je zelf toegang hebt tot het document en het wachtwoord kent.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-beveiligen', name: 'PDF beveiligen met wachtwoord' },
      { slug: 'pdf-comprimeren', name: 'PDF Comprimeren' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
    ],
  },

  'translate-pdf': {
    slug: 'pdf-vertalen',
    nameNL: 'PDF vertalen met AI',
    title: 'PDF vertalen met AI | VorzaPDF',
    description: 'Vertaal een PDF met AI naar het Engels, Duits, Frans, Spaans en meer. Snel een leesbare vertaling in een nieuw PDF-bestand. Gratis, veilig en zonder registratie.',
    h1: 'PDF vertalen met AI',
    steps: [
      { title: 'Upload je PDF', description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.' },
      { title: 'Kies de taal', description: 'Selecteer de taal waarnaar je het document wilt vertalen.' },
      { title: 'Download de vertaling', description: 'Download een nieuw PDF-bestand met de vertaalde tekst.' },
    ],
    whenToUse: `PDF vertalen is handig wanneer je een document in een vreemde taal snel wilt begrijpen, of juist een Nederlands document wilt delen met een buitenlandse collega of klant. De AI leest de tekst uit je PDF en levert een vlotte vertaling.

Ideaal voor contracten, handleidingen, rapporten en brieven. Je krijgt de vertaling als een nieuw PDF-bestand terug, zodat je het meteen kunt lezen of doorsturen.`,
    faq: [
      { question: 'Naar welke talen kan ik vertalen?', answer: 'Onder andere Engels, Nederlands, Duits, Frans, Spaans, Italiaans en Portugees.' },
      { question: 'Wordt de opmaak behouden?', answer: 'De tekst wordt vertaald en in een nette PDF gezet. Complexe opmaak en afbeeldingen worden niet overgenomen.' },
      { question: 'Hoe goed is de vertaling?', answer: 'De vertaling wordt gemaakt met geavanceerde AI en is doorgaans vloeiend en nauwkeurig voor zakelijke teksten.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, bestanden worden direct na verwerking verwijderd. De tekst wordt met Zero Data Retention verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten met AI' },
      { slug: 'pdf-bewerken', name: 'PDF bewerken met AI' },
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
    ],
  },

  'pdf-to-excel': {
    slug: 'pdf-naar-excel',
    nameNL: 'PDF naar Excel',
    title: 'PDF naar Excel: tabellen omzetten | VorzaPDF',
    description: 'Zet tabellen uit een PDF om naar een Excel-bestand (.xlsx) met AI. Ideaal voor facturen, overzichten en cijfers. Gratis, veilig en zonder registratie.',
    h1: 'PDF naar Excel converteren',
    steps: [
      { title: 'Upload je PDF', description: 'Sleep je PDF met tabellen of cijfers naar het uploadveld.' },
      { title: 'AI leest de tabellen', description: 'De AI herkent de tabelgegevens in je document.' },
      { title: 'Download het Excel-bestand', description: 'Download een .xlsx-bestand dat je direct in Excel kunt openen.' },
    ],
    whenToUse: `PDF naar Excel omzetten is onmisbaar wanneer je met cijfers uit een PDF verder wilt rekenen. Denk aan bankafschriften, facturen, prijslijsten of rapporten: in plaats van alles over te typen, haalt de AI de tabelgegevens eruit en zet ze in een Excel-bestand.

Zo kun je de gegevens sorteren, filteren en gebruiken in formules. Ideaal voor boekhouders, administraties en iedereen die met data uit PDF-documenten werkt.`,
    faq: [
      { question: 'Welke gegevens worden omgezet?', answer: 'De AI herkent tabellen en gestructureerde gegevens en zet die om naar rijen en kolommen in Excel.' },
      { question: 'Werkt het met gescande PDF\'s?', answer: 'Maak gescande PDF\'s eerst doorzoekbaar met onze OCR-tool; daarna kun je ze naar Excel omzetten.' },
      { question: 'Is het resultaat altijd perfect?', answer: 'Bij nette tabellen is het resultaat erg goed. Controleer bij complexe layouts altijd even of alles klopt.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, bestanden worden direct na verwerking verwijderd. De tekst wordt met Zero Data Retention verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-naar-word', name: 'PDF naar Word' },
      { slug: 'pdf-ocr', name: 'PDF OCR' },
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten met AI' },
    ],
  },

  'chat-pdf': {
    slug: 'chat-met-pdf',
    nameNL: 'Chat met PDF',
    title: 'Chat met je PDF: vragen stellen aan een PDF | VorzaPDF',
    description: 'Stel vragen aan je PDF met AI en krijg direct antwoord op basis van de inhoud. Ideaal voor lange rapporten en contracten. Gratis, veilig en zonder registratie.',
    h1: 'Chat met je PDF',
    steps: [
      { title: 'Upload je PDF', description: 'Sleep je PDF naar het uploadveld of klik om een bestand te selecteren.' },
      { title: 'Stel je vraag', description: 'Typ je vraag in gewone taal, bijvoorbeeld over een bedrag of een clausule.' },
      { title: 'Krijg direct antwoord', description: 'De AI antwoordt op basis van de inhoud van jouw document.' },
    ],
    whenToUse: `Chatten met een PDF is ideaal voor lange documenten waarin je snel iets wilt opzoeken: een contract, een handleiding, een jaarverslag of een studieboek. In plaats van alles door te lezen, stel je gewoon je vraag.

De AI baseert het antwoord uitsluitend op de inhoud van jouw PDF. Zo vind je in seconden de bepaling, het bedrag of de uitleg die je zoekt, zonder eindeloos te scrollen.`,
    faq: [
      { question: 'Waarop baseert de AI het antwoord?', answer: 'Uitsluitend op de tekst in jouw geüploade PDF. Staat iets niet in het document, dan geeft de AI dat eerlijk aan.' },
      { question: 'Kan ik meerdere vragen stellen?', answer: 'Ja, je kunt een gesprek voeren en doorvragen over hetzelfde document.' },
      { question: 'Werkt het met gescande PDF\'s?', answer: 'Maak gescande PDF\'s eerst doorzoekbaar met onze OCR-tool, daarna kun je ermee chatten.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, bestanden worden direct na verwerking verwijderd. De tekst wordt met Zero Data Retention verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-samenvatten', name: 'PDF Samenvatten met AI' },
      { slug: 'pdf-vertalen', name: 'PDF vertalen met AI' },
      { slug: 'pdf-bewerken', name: 'PDF bewerken met AI' },
    ],
  },

  'sign-pdf': {
    slug: 'pdf-ondertekenen',
    nameNL: 'PDF ondertekenen',
    title: 'PDF ondertekenen: handtekening zetten | VorzaPDF',
    description: 'Onderteken een PDF online: teken je handtekening en plaats hem op het document. Snel en gratis, zonder printen of scannen. Veilig en zonder registratie.',
    h1: 'PDF ondertekenen',
    steps: [
      { title: 'Upload je PDF', description: 'Kies de PDF die je wilt ondertekenen.' },
      { title: 'Teken je handtekening', description: 'Zet je handtekening met de muis of je vinger in het tekenvak.' },
      { title: 'Download de ondertekende PDF', description: 'Download de PDF met je handtekening erop.' },
    ],
    whenToUse: `Een PDF ondertekenen zonder printen en scannen scheelt veel tijd. Of het nu gaat om een contract, een offerte, een toestemmingsformulier of een brief: je zet je handtekening direct online en stuurt het document meteen door.

Je tekent je handtekening met de muis of op een touchscreen met je vinger. VorzaPDF plaatst de handtekening op de gekozen pagina en levert een nette, ondertekende PDF op.`,
    faq: [
      { question: 'Is dit een rechtsgeldige handtekening?', answer: 'Het is een eenvoudige (handgeschreven) handtekening op het document. Voor een gekwalificeerde digitale handtekening met certificaat is aparte software nodig.' },
      { question: 'Waar komt mijn handtekening te staan?', answer: 'Je kiest of de handtekening op de eerste, de laatste of alle pagina\'s komt, rechtsonderaan.' },
      { question: 'Werkt het op mobiel?', answer: 'Ja, op een touchscreen teken je je handtekening gewoon met je vinger.' },
      { question: 'Worden mijn bestanden bewaard?', answer: 'Nee, alle bestanden worden direct na verwerking automatisch verwijderd en in de EU verwerkt.' },
    ],
    relatedTools: [
      { slug: 'pdf-beveiligen', name: 'PDF beveiligen met wachtwoord' },
      { slug: 'pdf-samenvoegen', name: 'PDF Samenvoegen' },
      { slug: 'word-naar-pdf', name: 'Word naar PDF' },
    ],
  },
}

// Helper to get all tool URL slugs (Dutch). The object keys stay English
// (= API endpoint ids); the `slug` field is the public Dutch URL.
export const allToolSlugs = Object.values(toolsContent).map((t) => t.slug)
