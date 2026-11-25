export type Lang = 'nl' | 'en'

const translations = {
  // Navigation
  'nav.allTools': { nl: 'Alle Tools', en: 'All Tools' },
  'nav.pricing': { nl: 'Prijzen', en: 'Pricing' },
  'nav.login': { nl: 'Inloggen', en: 'Login' },
  'nav.tryAI': { nl: 'Probeer AI Editor', en: 'Try AI Editor' },
  'nav.convert': { nl: 'Converteren', en: 'Convert' },
  'nav.organize': { nl: 'Organiseren', en: 'Organize' },
  'nav.enhance': { nl: 'Verbeteren', en: 'Enhance' },
  'nav.ai': { nl: 'AI', en: 'AI' },

  // Nav tool descriptions
  'nav.pdfToWord': { nl: 'PDF naar Word', en: 'PDF to Word' },
  'nav.pdfToWordDesc': { nl: 'Bewerkbaar .docx bestand', en: 'Editable .docx file' },
  'nav.pdfToJpg': { nl: 'PDF naar JPG', en: 'PDF to JPG' },
  'nav.pdfToJpgDesc': { nl: 'Hoge kwaliteit afbeeldingen', en: 'High-quality images' },
  'nav.jpgToPdf': { nl: 'JPG naar PDF', en: 'JPG to PDF' },
  'nav.jpgToPdfDesc': { nl: 'Afbeeldingen naar één PDF', en: 'Images into one PDF' },
  'nav.docToPdf': { nl: 'Doc naar PDF', en: 'Doc to PDF' },
  'nav.docToPdfDesc': { nl: 'Word & docs naar PDF', en: 'Word & docs to PDF' },
  'nav.mergePdf': { nl: 'PDF Samenvoegen', en: 'Merge PDF' },
  'nav.mergePdfDesc': { nl: 'Combineer PDFs', en: 'Combine PDFs into one' },
  'nav.splitPdf': { nl: 'PDF Splitsen', en: 'Split PDF' },
  'nav.splitPdfDesc': { nl: 'Splits in losse pagina\'s', en: 'Split into single pages' },
  'nav.rotatePdf': { nl: 'PDF Draaien', en: 'Rotate PDF' },
  'nav.rotatePdfDesc': { nl: 'Draai pagina\'s', en: 'Fix page orientation' },
  'nav.removePages': { nl: 'Pagina\'s Verwijderen', en: 'Remove Pages' },
  'nav.removePagesDesc': { nl: 'Verwijder per paginanummer', en: 'Delete by page number' },
  'nav.compressPdf': { nl: 'PDF Comprimeren', en: 'Compress PDF' },
  'nav.compressPdfDesc': { nl: 'Verklein bestandsgrootte', en: 'Reduce file size' },
  'nav.watermark': { nl: 'Watermerk', en: 'Add Watermark' },
  'nav.watermarkDesc': { nl: 'Diagonale tekststempel', en: 'Diagonal text stamp' },
  'nav.pageNumbers': { nl: 'Paginanummers', en: 'Page Numbers' },
  'nav.pageNumbersDesc': { nl: 'Automatisch nummeren', en: 'Auto-number pages' },
  'nav.aiEditor': { nl: 'AI PDF Editor', en: 'AI PDF Editor' },
  'nav.aiEditorDesc': { nl: 'Bewerk met natuurlijke taal', en: 'Edit with natural language' },
  'nav.aiSummarizer': { nl: 'AI Samenvatten', en: 'AI Summarizer' },
  'nav.aiSummarizerDesc': { nl: 'Direct AI samenvatting', en: 'Instant AI summary' },

  // Hero
  'hero.badge': { nl: 'AI-aangedreven PDF bewerking · Geen registratie nodig', en: 'AI-powered PDF editing · No signup needed' },
  'hero.title1': { nl: 'PDF bewerken met AI', en: 'Edit PDFs with AI' },
  'hero.title2': { nl: 'gewoon beschrijven wat je wilt', en: 'just describe what you want' },
  'hero.subtitle': { nl: 'Tekst vervangen, toevoegen, verwijderen of samenvatten — vertel de AI gewoon wat je wilt in gewone taal.', en: 'Replace text, add content, remove elements, or summarize — just tell the AI what to do in plain language.' },

  // Homepage uitleg + FAQ (SEO)
  'home.about.title': { nl: 'PDF bewerken en converteren met AI', en: 'Edit and convert PDFs with AI' },
  'home.about.p1': { nl: 'VorzaPDF is een complete set PDF-tools die je direct in je browser gebruikt: bestanden samenvoegen, comprimeren, converteren naar Word of JPG, pagina’s verwijderen en meer. Daarnaast bewerk je de inhoud van een PDF met AI door simpelweg te beschrijven wat je wilt veranderen.', en: 'VorzaPDF is a complete set of PDF tools you use right in your browser: merge files, compress, convert to Word or JPG, remove pages and more. On top of that you can edit the contents of a PDF with AI by simply describing what you want to change.' },
  'home.about.p2': { nl: 'Je bestanden worden veilig verwerkt op servers in de EU en na afloop automatisch verwijderd. Voor de tools is geen registratie nodig, en voor organisaties is er een zakelijk abonnement met facturatie op bedrijfsnaam en een verwerkersovereenkomst.', en: 'Your files are processed securely on servers in the EU and deleted automatically afterwards. The tools need no signup, and for organisations there is a business plan with invoicing in your company name and a data processing agreement.' },
  'home.faq.title': { nl: 'Veelgestelde vragen', en: 'Frequently asked questions' },
  'home.faq.q1': { nl: 'Zijn de PDF-tools gratis?', en: 'Are the PDF tools free?' },
  'home.faq.a1': { nl: 'Ja, je kunt elke dag gratis een bestand verwerken. Voor onbeperkt gebruik is er een voordelig abonnement of een creditbundel.', en: 'Yes, you can process one file for free every day. For unlimited use there is an affordable subscription or a credit bundle.' },
  'home.faq.q2': { nl: 'Worden mijn bestanden bewaard?', en: 'Are my files stored?' },
  'home.faq.a2': { nl: 'Nee. Bestanden worden na verwerking automatisch verwijderd (standaard binnen 24 uur) en op servers in de EU verwerkt.', en: 'No. Files are deleted automatically after processing (within 24 hours by default) and processed on servers in the EU.' },
  'home.faq.q3': { nl: 'Wat kan de AI-editor?', en: 'What can the AI editor do?' },
  'home.faq.a3': { nl: 'Tekst vervangen, toevoegen of verwijderen, afbeeldingen plaatsen en documenten samenvatten, gewoon door te beschrijven wat je wilt in gewone taal.', en: 'Replace, add or remove text, insert images and summarize documents, simply by describing what you want in plain language.' },
  'home.faq.q4': { nl: 'Heb ik een account nodig?', en: 'Do I need an account?' },
  'home.faq.a4': { nl: 'Nee, de tools werken zonder registratie. Een account is alleen nodig voor een betaald of zakelijk abonnement.', en: 'No, the tools work without signing up. An account is only needed for a paid or business plan.' },
  'home.faq.q5': { nl: 'Kan ik VorzaPDF zakelijk gebruiken?', en: 'Can I use VorzaPDF for business?' },
  'home.faq.a5': { nl: 'Ja, er zijn team- en organisatie-abonnementen met facturatie op bedrijfsnaam, btw-verlegging en een AVG-verwerkersovereenkomst.', en: 'Yes, there are team and organisation plans with invoicing in your company name, VAT reverse charge and a GDPR data processing agreement.' },

  'nav.ocr': { nl: 'PDF OCR', en: 'PDF OCR' },
  'nav.ocrDesc': { nl: 'Gescande PDF doorzoekbaar maken', en: 'Make a scanned PDF searchable' },
  'tool.ocr': { nl: 'PDF OCR', en: 'PDF OCR' },
  'tool.ocrDesc': { nl: 'Scan doorzoekbaar maken', en: 'Make a scan searchable' },
  'hero.lookingFor': { nl: 'Op zoek naar een specifieke tool?', en: 'Looking for a specific tool?' },
  'hero.browseAll': { nl: 'Bekijk alle tools', en: 'Browse all tools' },
  'hero.secure': { nl: 'Veilig', en: 'Secure' },
  'hero.filesDeleted': { nl: 'Bestanden verwijderd na 24u', en: 'Files deleted in 24h' },
  'hero.noSignup': { nl: 'Geen registratie', en: 'No signup' },
  'hero.instant': { nl: 'Direct resultaat', en: 'Instant results' },

  // Hero upload
  'upload.drop': { nl: 'Sleep je PDF hierheen', en: 'Drop your PDF here' },
  'upload.dropActive': { nl: 'Laat los om te openen in AI Editor', en: 'Drop to open in AI Editor' },
  'upload.clickToSelect': { nl: 'klik om te selecteren', en: 'click to select' },
  'upload.maxSize': { nl: 'Max 50MB · Alleen PDF', en: 'Max 50MB · PDF only' },
  'upload.opening': { nl: 'AI Editor openen…', en: 'Opening AI Editor…' },
  'upload.analysing': { nl: 'PDF wordt geanalyseerd', en: 'Analysing your PDF' },
  'upload.errorPdf': { nl: 'Alleen PDF-bestanden worden ondersteund.', en: 'Only PDF files are supported.' },
  'upload.errorSize': { nl: 'Bestand moet kleiner zijn dan 50MB.', en: 'File must be smaller than 50MB.' },
  'upload.errorLoad': { nl: 'Kan bestand niet laden. Probeer de AI Editor direct te openen.', en: 'Could not load file. Try opening the AI Editor directly.' },
  'upload.errorRead': { nl: 'Kan bestand niet lezen.', en: 'Could not read file.' },

  // AI capabilities
  'ai.can': { nl: 'AI kan', en: 'AI can' },
  'ai.replaceText': { nl: 'Tekst vervangen', en: 'Replace text' },
  'ai.addContent': { nl: 'Inhoud toevoegen', en: 'Add content' },
  'ai.removeText': { nl: 'Tekst verwijderen', en: 'Remove text' },
  'ai.insertImages': { nl: 'Afbeeldingen invoegen', en: 'Insert images' },
  'ai.summarize': { nl: 'Samenvatten', en: 'Summarize' },
  'ai.smartLayout': { nl: 'Slim layout', en: 'Smart layout' },
  'ai.openEditor': { nl: 'Open AI Editor', en: 'Open AI Editor' },

  // Tools section
  'tools.more': { nl: 'Meer PDF tools', en: 'More PDF tools' },
  'tools.classic': { nl: 'Klassieke tools voor elke klus', en: 'Classic tools for every job' },
  'tools.convert': { nl: 'Converteren', en: 'Convert' },
  'tools.organize': { nl: 'Organiseren', en: 'Organize' },
  'tools.enhance': { nl: 'Verbeteren', en: 'Enhance' },

  // Tool titles & descriptions
  'tool.pdfToWord': { nl: 'PDF naar Word', en: 'PDF to Word' },
  'tool.pdfToWordDesc': { nl: 'Bewerkbaar .docx', en: 'Editable .docx' },
  'tool.pdfToJpg': { nl: 'PDF naar JPG', en: 'PDF to JPG' },
  'tool.pdfToJpgDesc': { nl: 'Elke pagina als afbeelding', en: 'Every page as image' },
  'tool.jpgToPdf': { nl: 'JPG naar PDF', en: 'JPG to PDF' },
  'tool.jpgToPdfDesc': { nl: 'Afbeeldingen naar één PDF', en: 'Images into one PDF' },
  'tool.docToPdf': { nl: 'Doc naar PDF', en: 'Doc to PDF' },
  'tool.docToPdfDesc': { nl: 'Word & docs naar PDF', en: 'Word & docs to PDF' },
  'tool.mergePdf': { nl: 'PDF Samenvoegen', en: 'Merge PDF' },
  'tool.mergePdfDesc': { nl: 'Combineer tot één', en: 'Combine into one' },
  'tool.splitPdf': { nl: 'PDF Splitsen', en: 'Split PDF' },
  'tool.splitPdfDesc': { nl: 'In losse pagina\'s', en: 'Into single pages' },
  'tool.rotatePdf': { nl: 'PDF Draaien', en: 'Rotate PDF' },
  'tool.rotatePdfDesc': { nl: 'Draai pagina\'s', en: 'Fix orientation' },
  'tool.removePages': { nl: 'Pagina\'s Verwijderen', en: 'Remove Pages' },
  'tool.removePagesDesc': { nl: 'Verwijder per nummer', en: 'Delete by number' },
  'tool.compressPdf': { nl: 'PDF Comprimeren', en: 'Compress PDF' },
  'tool.compressPdfDesc': { nl: 'Verklein bestandsgrootte', en: 'Reduce file size' },
  'tool.watermark': { nl: 'Watermerk', en: 'Add Watermark' },
  'tool.watermarkDesc': { nl: 'Tekststempel op pagina\'s', en: 'Text stamp on pages' },
  'tool.pageNumbers': { nl: 'Paginanummers', en: 'Page Numbers' },
  'tool.pageNumbersDesc': { nl: 'Automatisch nummeren', en: 'Auto-number pages' },
  'tool.popular': { nl: 'Populair', en: 'Popular' },

  // AI Summarizer card
  'tool.aiSummarizer': { nl: 'AI Samenvatten', en: 'AI Summarizer' },
  'tool.aiSummarizerDesc': { nl: 'Krijg een directe AI-samenvatting met kernpunten van elke PDF', en: 'Get an instant AI summary with key points from any PDF' },

  // Pricing
  'pricing.title': { nl: 'Eenvoudige prijzen', en: 'Simple pricing' },
  'pricing.subtitle': { nl: '1 gratis gebruik per dag. Geen creditcard nodig.', en: '1 free tool use per day. No credit card needed to start.' },
  'pricing.free': { nl: 'Gratis', en: 'Free' },
  'pricing.freePerDay': { nl: '1 gebruik per dag', en: '1 use per day' },
  'pricing.allTools': { nl: 'Alle 13 tools', en: 'All 13 tools' },
  'pricing.filesDeleted': { nl: 'Bestanden verwijderd na 24u', en: 'Files deleted in 24h' },
  'pricing.noSignup': { nl: 'Geen registratie', en: 'No signup' },
  'pricing.credits': { nl: 'Credits', en: 'Credits' },
  'pricing.creditsDesc': { nl: '5 credits · geen vervaldatum', en: '5 credits · no expiry' },
  'pricing.5conversions': { nl: '5 conversies', en: '5 conversions' },
  'pricing.noSubscription': { nl: 'Geen abonnement', en: 'No subscription' },
  'pricing.monthly': { nl: 'Maandelijks', en: 'Monthly' },
  'pricing.perMonth': { nl: 'per maand · op elk moment opzegbaar', en: 'per month · cancel anytime' },
  'pricing.unlimited': { nl: 'Onbeperkt conversies', en: 'Unlimited conversions' },
  'pricing.priority': { nl: 'Prioriteit verwerking', en: 'Priority processing' },
  'pricing.cancelAnytime': { nl: 'Op elk moment opzegbaar', en: 'Cancel anytime' },
  'pricing.bestValue': { nl: 'Beste keuze', en: 'Best value' },

  // Paywall
  'paywall.title': { nl: 'Gratis limiet bereikt', en: 'Free limit reached' },
  'paywall.subtitle': { nl: 'Je hebt je 1 gratis conversie gebruikt. Kies een optie om verder te gaan.', en: 'You\'ve used your 1 free conversion. Choose an option to continue.' },
  'paywall.single': { nl: '1 PDF — direct afrekenen', en: '1 PDF — instant checkout' },
  'paywall.singleDesc': { nl: 'Geen account nodig · Meteen klaar', en: 'No account needed · Ready instantly' },
  'paywall.creditsTitle': { nl: '5 Credits', en: '5 Credits' },
  'paywall.creditsDesc': { nl: 'Eenmalig · Geen vervaldatum', en: 'One-time · No expiry' },
  'paywall.creditsPerPdf': { nl: '€1,00 per PDF', en: '€1.00 per PDF' },
  'paywall.subscription': { nl: 'Maandelijks abonnement', en: 'Monthly subscription' },
  'paywall.subscriptionDesc': { nl: 'Onbeperkt · Alle tools · Opzegbaar', en: 'Unlimited · All tools · Cancel anytime' },
  'paywall.perMonth': { nl: '/maand', en: '/month' },
  'paywall.secure': { nl: 'Veilig betalen via Stripe · Bestanden verwijderd na 24u', en: 'Secure payment via Stripe · Files deleted after 24h' },

  // ToolUploader
  'uploader.dropFiles': { nl: 'Sleep bestanden hierheen', en: 'Drop files here' },
  'uploader.clickToSelect': { nl: 'klik om te selecteren', en: 'click to select' },
  'uploader.or': { nl: 'of', en: 'or' },
  'uploader.maxSize': { nl: 'Max 50MB', en: 'Max 50MB' },
  'uploader.clickToChange': { nl: 'Klik om te wijzigen', en: 'Click to change' },
  'uploader.filesSelected': { nl: 'bestanden geselecteerd', en: 'files selected' },
  'uploader.uploading': { nl: 'Uploaden...', en: 'Uploading...' },
  'uploader.processing': { nl: 'Verwerken...', en: 'Processing...' },
  'uploader.ready': { nl: 'Klaar om te downloaden', en: 'Ready to download' },
  'uploader.success': { nl: 'Je bestand is succesvol verwerkt.', en: 'Your file has been processed successfully.' },
  'uploader.another': { nl: 'Nog een bestand verwerken', en: 'Process another file' },
  'uploader.freeNote': { nl: '1 gratis conversie per dag · Bestanden verwijderd na 24u', en: '1 free conversion per day · Files deleted after 24h' },

  // Footer
  'footer.copyright': { nl: 'VorzaPDF. Bestanden worden na 24 uur verwijderd.', en: 'VorzaPDF. Files deleted after 24 hours.' },
  'footer.privacy': { nl: 'Privacy', en: 'Privacy' },
  'footer.terms': { nl: 'Voorwaarden', en: 'Terms' },
  'footer.productOf': { nl: 'VorzaPDF is een product van', en: 'VorzaPDF is a product of' },
} as const

export type TranslationKey = keyof typeof translations

export function t(key: TranslationKey, lang: Lang): string {
  return translations[key]?.[lang] ?? key
}

export default translations
