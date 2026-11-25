export interface BlogSection {
  heading: string
  body: string
}
export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string // ISO date
  intro: string
  sections: BlogSection[]
  cta?: { href: string; label: string }
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'gescande-pdf-doorzoekbaar-maken',
    title: 'Een gescande PDF doorzoekbaar maken',
    description:
      'Zo maak je een gescande PDF doorzoekbaar met OCR, zodat je kunt zoeken, kopiëren en de tekst hergebruiken. Stap voor stap uitgelegd.',
    date: '2026-11-25',
    intro:
      'Een gescand document is eigenlijk een foto: je kunt de tekst niet selecteren of doorzoeken. Met OCR (optische tekstherkenning) los je dat op. In deze handleiding lees je hoe.',
    sections: [
      { heading: 'Waarom een scan niet doorzoekbaar is', body: 'Bij het scannen wordt je document opgeslagen als afbeelding. De computer ziet geen letters, alleen pixels. Daarom werkt Ctrl+F niet en kun je geen tekst kopiëren. OCR herkent de letters in die afbeelding en voegt er een onzichtbare tekstlaag aan toe.' },
      { heading: 'Stap voor stap', body: 'Upload je gescande PDF bij de OCR-tool, wacht tot de tekstherkenning klaar is en download de doorzoekbare PDF. Het document ziet er hetzelfde uit, maar je kunt nu zoeken, kopiëren en selecteren.' },
      { heading: 'Wat je er daarna mee kunt', body: 'Een doorzoekbare PDF kun je gebruiken in andere tools: samenvatten met AI, vertalen, of omzetten naar Word of Excel. Zo haal je veel meer uit je gescande documenten.' },
    ],
    cta: { href: '/tools/pdf-ocr', label: 'Gescande PDF doorzoekbaar maken' },
  },
  {
    slug: 'pdf-samenvoegen-mac-iphone',
    title: 'PDF samenvoegen op Mac en iPhone',
    description:
      'Meerdere PDF\'s samenvoegen op je Mac of iPhone? Zo doe je het snel online, zonder extra software te installeren.',
    date: '2026-11-25',
    intro:
      'Je hoeft geen programma te installeren om PDF\'s samen te voegen op een Mac of iPhone. Het kan gewoon in je browser. Zo werkt het.',
    sections: [
      { heading: 'Op de Mac', body: 'Open je browser (Safari of Chrome), ga naar de PDF samenvoegen-tool en sleep je PDF-bestanden naar het uploadveld. Zet ze in de gewenste volgorde en download het samengevoegde bestand. Je hebt geen extra app nodig.' },
      { heading: 'Op de iPhone', body: 'Ook op je iPhone werkt het in de browser. Tik op het uploadveld, kies je PDF\'s uit Bestanden of iCloud, voeg ze samen en bewaar het resultaat terug in Bestanden. Handig als je onderweg snel iets moet regelen.' },
      { heading: 'Veilig en gratis', body: 'Je bestanden worden veilig in de EU verwerkt en na afloop automatisch verwijderd. Je kunt dagelijks gratis een bestand verwerken.' },
    ],
    cta: { href: '/tools/pdf-samenvoegen', label: 'PDF samenvoegen' },
  },
  {
    slug: 'veilig-pdf-bewerken-avg',
    title: 'Veilig PDF\'s online bewerken (AVG)',
    description:
      'Waar moet je op letten als je gevoelige PDF\'s online bewerkt? Praktische tips over privacy, bewaartermijnen en de AVG.',
    date: '2026-11-25',
    intro:
      'Online PDF-tools zijn handig, maar bij gevoelige documenten wil je weten wat er met je bestanden gebeurt. Hier lees je waar je op moet letten.',
    sections: [
      { heading: 'Waar worden je bestanden verwerkt?', body: 'Kies een dienst die duidelijk vermeldt waar je bestanden worden verwerkt. VorzaPDF verwerkt bestanden op servers in de EU en verwijdert ze na afloop automatisch, standaard binnen 24 uur.' },
      { heading: 'Let op AI-functies', body: 'Bij AI-functies wordt tekst soms door een externe provider verwerkt. VorzaPDF stuurt alleen tekst (geen volledige PDF) naar de AI-provider en werkt met Zero Data Retention. Organisaties kunnen AI volledig uitschakelen.' },
      { heading: 'Voor organisaties', body: 'Werk je met persoonsgegevens, zorg dan voor een verwerkersovereenkomst en stel een passende bewaartermijn in. Op de zakelijke pagina lees je hoe VorzaPDF dit regelt.' },
    ],
    cta: { href: '/zakelijk', label: 'Bekijk de zakelijke opties' },
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export const allBlogSlugs = blogPosts.map((p) => p.slug)
