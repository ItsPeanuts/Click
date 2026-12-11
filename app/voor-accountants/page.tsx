import type { Metadata } from 'next'
import BusinessPage from '@/components/BusinessPage'

export const metadata: Metadata = {
  title: 'VorzaPDF voor accountants en administratiekantoren',
  description:
    'PDF-tools voor accountants en administratiekantoren: jaarstukken samenvoegen, facturen naar PDF, documenten samenvatten. Team-account, facturatie op bedrijfsnaam en AVG-proof.',
  alternates: { canonical: 'https://vorzapdf.com/voor-accountants' },
}

export default function VoorAccountants() {
  return (
    <BusinessPage
      eyebrow="Voor accountants en administratiekantoren"
      title="Sneller door je documentenstroom"
      intro="Van jaarstukken tot facturen: verwerk klantdocumenten met je hele kantoor onder één account. Met facturatie op bedrijfsnaam en duidelijke privacyafspraken voor jouw klantdossiers."
      segment="accountancy"
      useCases={[
        { title: 'Jaarstukken bundelen', body: 'Voeg losse PDF’s samen tot één net dossier, splits of verwijder pagina’s, en zet er paginanummers in.' },
        { title: 'Facturen en brieven', body: 'Zet Word-documenten en facturen om naar PDF met behoud van opmaak, klaar om te versturen.' },
        { title: 'Vertrouwelijke stukken', body: 'Kies zelf de bewaartermijn en schakel AI uit voor gevoelige klantdossiers. Verwerking blijft in de EU.' },
      ]}
      extraContent={[
        {
          heading: 'Gemaakt voor de werkdruk op een administratiekantoor',
          body: 'Rond de aangifteperiode en de jaarafsluiting stroomt het binnen: bonnetjes, bankafschriften, facturen en jaarstukken, vaak gescand en in losse bestanden. VorzaPDF helpt je kantoor om die stroom snel te verwerken. Voeg stukken samen tot één dossier per klant, comprimeer grote scans zodat ze binnen de uploadlimiet van je boekhoudpakket passen, en zet Word- en Excel-exports om naar nette PDF.',
        },
        {
          heading: 'Gescande stukken bruikbaar maken',
          body: 'Veel klanten leveren gescande documenten aan. Met OCR maak je die doorzoekbaar, zodat je met Ctrl+F een bedrag of post terugvindt en de tekst kunt kopiëren. Daarna kun je een lang rapport laten samenvatten of een tabel uit een PDF omzetten naar Excel, zodat je niet meer hoeft over te typen.',
        },
        {
          heading: 'Klantgegevens veilig verwerkt',
          body: 'Je werkt met financiële en fiscale gegevens, dus privacy is geen bijzaak. Alle bestanden worden in de EU verwerkt en automatisch verwijderd; je bepaalt zelf de bewaartermijn. Voor gevoelige dossiers kun je de AI-functies per organisatie volledig uitschakelen, en je sluit een verwerkersovereenkomst af.',
        },
      ]}
      faq={[
        { q: 'Kan ik meerdere jaarstukken in één keer samenvoegen?', a: 'Ja, je voegt meerdere PDF-bestanden tegelijk samen tot één dossier en bepaalt zelf de volgorde. Je kunt er ook paginanummers in zetten.' },
        { q: 'Kan ik tabellen uit een PDF naar Excel halen?', a: 'Ja, met de PDF-naar-Excel-tool worden tabellen herkend en omgezet naar een Excel-bestand, zodat je ermee kunt rekenen.' },
        { q: 'Hoe zit het met de privacy van klantdossiers?', a: 'Bestanden worden in de EU verwerkt en automatisch verwijderd (standaard binnen 24 uur). Je kunt de bewaartermijn instellen, AI uitschakelen en een verwerkersovereenkomst afsluiten.' },
        { q: 'Werkt het met het hele kantoor?', a: 'Ja, met een team- of organisatie-account nodigt de beheerder collega’s uit en reken je af met één factuur op bedrijfsnaam.' },
      ]}
    />
  )
}
