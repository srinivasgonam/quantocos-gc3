/* DRAFT de-DE translation of en-US/home.ts — awaiting professional review.
   Pricing and pilot terms are kept in English (reused from the source) until reviewed. */
import { home as en } from '../en-US/home';

export const home: typeof en = {
  meta: {
    title: 'Ihr monatliches Kommunikationsteam für KMU | Quantocos',
    description: 'Ein Monatsabonnement für interne und externe Kommunikation: Mitarbeiter-Updates, Kunden-E-Mails, Social-Media-Beiträge, Webseiten und Präsentationen.',
  },
  hero: {
    eyebrow: en.hero.eyebrow,
    title: ['Ihr Kommunikationsteam.', 'Ein monatliches Abonnement.'],
    intro: 'Kreation, Marketing, Digitales und die tägliche Unternehmenskommunikation — geplant und umgesetzt von einem festen Pod.',
    chips: [en.hero.chips[0], en.hero.chips[1], 'Fünf Freigabestufen'],
  },
  scene1: {
    index: '01',
    eyebrow: 'Ein zersplittertes Umfeld',
    title: 'Schluss mit der Dienstleister-Koordination. Steuern Sie ein Team.',
    text: 'Ein Designer, ein Texter, eine Webagentur und ein Freelancer liefern jeweils etwas. Die Abstimmung zwischen ihnen bleibt an Ihnen hängen.',
    scatteredLabel: 'Heute verstreut',
    connectedLabel: 'Mit GC³',
    rows: [
      { a: 'Dienstleister', av: 'Vier oder fünf Anbieter mit jeweils eigenem Ansprechpartner', b: 'Team', bv: 'Ein Pod, ein fester Manager' },
      { a: 'Verantwortung', av: 'Wer in dieser Woche gerade Zeit hat', b: 'Verantwortung', bv: 'Der Manager verantwortet den Monat' },
      { a: 'Standard', av: 'Jeder Anbieter hat seinen eigenen', b: 'Standard', bv: 'Fünf Freigabestufen für jeden Auftrag' },
      { a: 'Kosten', av: 'Angebote, Pauschalen und Nachträge', b: 'Kosten', bv: 'Ein Monatspreis und ein Credit-Kontingent' },
      { a: 'Status', av: 'Verteilt auf fünf Posteingänge', b: 'Status', bv: 'Ein Arbeitsbereich, eine Monatsbesprechung' },
    ],
    nodes: ['Designer', 'Texter', 'Webagentur', 'Freelancer', 'Agentur', 'Tools', 'Posteingänge'],
  },
  scene2: {
    index: '02',
    eyebrow: 'Alles greift ineinander',
    title: 'Ein vernetztes Team. Ein abgestimmter Ablauf. Ein planbares Monatsabonnement.',
    text: 'GC³ steht für Global Cloud Capability Center. Es ist das Betriebsmodell hinter jedem Bereich: ein fester Pod, ein veröffentlichter Credit-Satz und fünf Stufen, die jedes Ergebnis freigeben.',
  },
  scene3: {
    index: '03',
    eyebrow: 'Sechs Leistungsbereiche',
    title: 'Was das Team liefert, Bereich für Bereich.',
    text: 'Sechs Pods. Wählen Sie den, der zur Arbeit dieses Quartals passt, oder kombinieren Sie Pods, wenn ein Programm mehrere Disziplinen braucht.',
  },
  scene4: {
    index: '04',
    eyebrow: 'Das Betriebsmodell',
    title: 'Ein fester Manager, Spezialisten und Agenten für wiederkehrende Arbeit.',
    text: 'Ein Pod wird einmal anhand des Briefings zusammengestellt und bleibt für die gesamte Zusammenarbeit bestehen. Der Manager hält den Kontext, die Spezialisten produzieren, und KI-Agenten übernehmen wiederkehrende Schritte unter Aufsicht.',
    pillars: [
      { title: 'Ein fester Pod-Manager', text: 'Eine Person verantwortet Ihren Monat und beantwortet Ihre Fragen.' },
      { title: 'Menschliche Spezialisten', text: 'Spezialisten aus den gebuchten Bereichen, in einem Pod vereint.' },
      { title: 'Beschleunigung durch KI', text: 'KI-Agenten übernehmen wiederkehrende Schritte in einem dokumentierten Ablauf, mit menschlicher Prüfung an den Freigabestufen. Sie geben keine Arbeit frei und ersetzen nicht den Manager.' },
      { title: 'Ein Arbeitsbereich', text: 'Ein Arbeitsbereich und eine Monatsbesprechung statt fünf Posteingängen.' },
      { title: 'Ein Credit-Kontingent', text: 'Jedes Ergebnis wird aus einem Kontingent zu einem veröffentlichten Satz abgerechnet, mit sichtbarem Saldo.' },
      { title: 'Verbindliche Lieferung', text: 'Der Umfang wird in Stufe 1 vereinbart und jeden Monat berichtet.' },
    ],
    path: [
      { title: 'Geschäftsbedarf', text: 'Sie beschreiben, was dieser Monat erreichen muss.' },
      { title: 'Leistungen', text: 'Wir ordnen der Arbeit einen oder mehrere Pods zu.' },
      { title: 'Lieferteam', text: 'Ein fester Manager, Spezialisten und KI-Agenten.' },
      { title: 'Fünf Stufen', text: 'Briefing, Richtung, Qualitätssicherung, Ihre Prüfung, Livegang.' },
      { title: 'Ergebnisse', text: 'Dateien, Seiten, Kampagnen und Berichte werden übergeben.' },
    ],
  },
  scene5: {
    index: '05',
    eyebrow: 'Die fünf Freigabestufen',
    title: 'Vom Geschäftsbedarf zum fertigen Ergebnis.',
    text: 'Ein Weg, dieselben fünf Stufen für jeden Auftrag. Sie wissen immer, auf welcher Stufe die Arbeit gerade steht.',
  },
  scene6: {
    index: '06',
    eyebrow: 'Transparente Konditionen',
    title: 'Wählen Sie das Team, das zu diesem Quartal passt.',
    text: 'Drei Pods veröffentlichen ihren Preis. Drei werden vor Arbeitsbeginn schriftlich vereinbart. Alle Pods nutzen denselben Credit-Satz.',
    needs: [
      { need: 'Marke und laufende Inhalte', detail: 'Beiträge, E-Mails, Präsentationen, Kampagnen', track: 'creative' },
      { need: 'Website, Suche und Nachfrage', detail: 'SEO, Content-Engine, Lead-Generierung', track: 'digital' },
      { need: 'Positionierung und Recherche', detail: 'Botschaften, Markt, Wettbewerb', track: 'strategy' },
      { need: 'Immersiv, Automatisierung oder Immobilien', detail: 'Individuell vereinbarte Pods', track: 'scoped' },
    ],
    pilot: en.scene6.pilot,
  },
  scene7: {
    index: '07',
    eyebrow: 'Vertrauen und Verantwortung',
    title: 'Gebaut auf Zusagen, nicht auf Adjektiven.',
    text: 'Jede Aussage in diesem Abschnitt stammt aus den veröffentlichten Geschäftsbedingungen.',
    items: [
      { title: 'Ein fester Pod-Manager', text: 'Eine Person verantwortet Ihren Monat und beantwortet Ihre Fragen.' },
      { title: 'Fünf Freigabestufen', text: 'Nichts wird ausgeliefert ohne Briefing-Freigabe, Richtungsentscheidung, Qualitätssicherung, Ihre Prüfung und Livegang.' },
      { title: 'Veröffentlichte Preise', text: en.scene7.items[2].text },
      { title: 'Übertragung der Rechte', text: en.scene7.items[3].text },
      { title: 'AVV und Sicherheitspaket', text: 'Auf Anfrage vor der Unterzeichnung verfügbar.' },
      { title: 'Anrechnung des Pilots', text: en.scene7.items[5].text },
    ],
  },
  scene8: {
    index: '08',
    eyebrow: 'Nächster Schritt',
    title: 'Ihr nächstes Kommunikationsteam ist bereits in Reichweite.',
    text: 'Sagen Sie uns, was die nächsten neunzig Tage liefern müssen. Wir ordnen es Pods zu, schätzen die Credits und halten den Umfang schriftlich fest.',
  },
};
