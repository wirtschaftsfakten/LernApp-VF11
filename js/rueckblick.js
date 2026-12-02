// "Zuletzt im Unterricht": die letzten 3 Stunden je Fach, kurz und mit Zeichnung.
// Reihenfolge = älteste zuerst, die letzte Karte ist die neueste Stunde.
// Welche Stunden das waren, ist aus der Nummerierung der Teams-Unterlagen geschätzt.
// kapitel = Name des Kapitels in den Unterlagen, dorthin führt "Mehr lesen".

// Kleine Zeichnungen (viewBox 240×130). Farben kommen aus design.css (.rb-svg .a, .t, .s …).
const box = (x, y, w, hh, txt, cls = 't', tcls = 'k') =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${hh}" rx="8"/><text class="${tcls}" x="${x + w / 2}" y="${y + hh / 2 + 4}" text-anchor="middle">${txt}</text>`;
const arrow = (x1, y1, x2, y2) => `<line class="s" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#rb-arr)"/>`;
const svg = (inner) => `<svg class="rb-svg" viewBox="0 0 240 130" role="img" aria-hidden="true"><defs><marker id="rb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="sf" d="M0,0 L10,5 L0,10 z"/></marker></defs>${inner}</svg>`;

const BILD = {
  eigenkapital: svg(`
    <rect class="t" x="14" y="50" width="38" height="60" rx="4"/><text class="k" x="33" y="124" text-anchor="middle">EK Anfang</text>
    <text class="k big" x="64" y="84" text-anchor="middle">+</text>
    <rect class="ok" x="76" y="70" width="38" height="40" rx="4"/><text class="k" x="95" y="124" text-anchor="middle">Gewinn</text>
    <text class="k big" x="126" y="84" text-anchor="middle">−</text>
    <rect class="bad" x="138" y="88" width="38" height="22" rx="4"/><text class="k" x="157" y="124" text-anchor="middle">Privat</text>
    <text class="k big" x="188" y="84" text-anchor="middle">=</text>
    <rect class="a" x="198" y="34" width="34" height="76" rx="4"/><text class="k" x="215" y="124" text-anchor="middle">EK Ende</text>
    <text class="m" x="120" y="20" text-anchor="middle">Privatentnahme ist KEIN Aufwand</text>`),
  bruttoNetto: svg(`
    <rect class="t" x="16" y="20" width="44" height="90" rx="4"/><text class="k" x="38" y="124" text-anchor="middle">Brutto</text>
    <rect class="bad" x="72" y="20" width="44" height="18" rx="4"/><text class="k" x="94" y="124" text-anchor="middle">Steuern</text>
    <rect class="bad" x="128" y="38" width="44" height="22" rx="4"/><text class="k" x="150" y="124" text-anchor="middle">SV (AN)</text>
    <rect class="ok" x="184" y="60" width="44" height="50" rx="4"/><text class="k" x="206" y="124" text-anchor="middle">Netto</text>
    <line class="s dash" x1="60" y1="20" x2="72" y2="20"/><line class="s dash" x1="116" y1="38" x2="128" y2="38"/><line class="s dash" x1="172" y1="60" x2="184" y2="60"/>
    <text class="m" x="94" y="54" text-anchor="middle">LSt, KiSt</text><text class="m" x="150" y="76" text-anchor="middle">KV PV RV AV</text>`),
  gehaltBuchen: svg(`
    ${box(8, 46, 70, 34, 'Gehälter', 'a', 'k')}
    <text class="m" x="43" y="96" text-anchor="middle">Soll: Brutto</text>
    ${arrow(80, 63, 118, 18)}${arrow(80, 63, 118, 50)}${arrow(80, 63, 118, 82)}${arrow(80, 63, 118, 112)}
    ${box(122, 6, 110, 24, 'an Bank (Auszahlung)')}
    ${box(122, 38, 110, 24, 'an Finanzamt (Steuer)')}
    ${box(122, 70, 110, 24, 'an SV-Träger (AN)')}
    ${box(122, 102, 110, 24, 'an VL / Vorschuss')}`),
  tarif: svg(`
    <rect class="t" x="8" y="8" width="108" height="114" rx="10"/><rect class="t" x="124" y="8" width="108" height="114" rx="10"/>
    <path class="a" d="M26 46 h12 l8 -10 h28 l10 10 h12 v14 h-70 z"/><circle class="sf" cx="40" cy="62" r="6"/><circle class="sf" cx="84" cy="62" r="6"/>
    <text class="k b" x="62" y="26" text-anchor="middle">Fahrzeug</text>
    <text class="k" x="62" y="88" text-anchor="middle">Typklasse</text><text class="k" x="62" y="102" text-anchor="middle">Alter · Verwendung</text>
    <circle class="a" cx="178" cy="40" r="9"/><path class="a" d="M162 70 q16 -26 32 0 z"/>
    <text class="k b" x="178" y="26" text-anchor="middle">Person</text>
    <text class="k" x="178" y="88" text-anchor="middle">Wohnort (Region)</text><text class="k" x="178" y="102" text-anchor="middle">Beruf · SF-Jahre</text>`),
  sfTreppe: svg(`
    <path class="a" d="M14 112 h36 v-14 h36 v-14 h36 v-14 h36 v-14 h36 v-14 h36 v70 z"/>
    <text class="k" x="32" y="108" text-anchor="middle">SF 0</text><text class="k" x="68" y="94" text-anchor="middle">SF ½</text><text class="k" x="104" y="80" text-anchor="middle">SF 1</text><text class="k" x="140" y="66" text-anchor="middle">SF 2</text><text class="k" x="176" y="52" text-anchor="middle">SF 3</text><text class="k" x="212" y="38" text-anchor="middle">SF 4…</text>
    ${arrow(24, 42, 196, 24)}<text class="m" x="110" y="12" text-anchor="middle">jedes Jahr ohne Schaden: 1 Stufe hoch</text>
    <path class="bad-s" d="M212 50 C 190 120, 80 128, 60 100" marker-end="url(#rb-arr)"/><text class="bad-t" x="150" y="126" text-anchor="middle">Schaden: Rückstufung</text>`),
  rabatt: svg(`
    <path class="a" d="M50 14 l34 12 v26 c0 24 -16 38 -34 46 c-18 -8 -34 -22 -34 -46 v-26 z"/>
    <text class="k b" x="50" y="56" text-anchor="middle">1 Schaden</text><text class="k b" x="50" y="70" text-anchor="middle">pro Jahr frei</text>
    <text class="m" x="50" y="118" text-anchor="middle">ab SF 4 · +25 %</text>
    <circle class="a" cx="150" cy="34" r="10"/><text class="k" x="150" y="60" text-anchor="middle">Vater</text>
    <circle class="a" cx="214" cy="40" r="8"/><text class="k" x="214" y="60" text-anchor="middle">Kind</text>
    ${arrow(164, 36, 202, 40)}
    <text class="k" x="182" y="84" text-anchor="middle">nur die Jahre,</text><text class="k" x="182" y="98" text-anchor="middle">die du selbst</text><text class="k" x="182" y="112" text-anchor="middle">gefahren bist</text>`),
  ausschluss: svg(`
    <rect class="ok" x="8" y="8" width="108" height="114" rx="10"/><rect class="bad" x="124" y="8" width="108" height="114" rx="10"/>
    <text class="k b" x="62" y="28" text-anchor="middle">✓ versichert</text><text class="k b" x="178" y="28" text-anchor="middle">✗ ausgeschlossen</text>
    <text class="k" x="62" y="54" text-anchor="middle">Fluggast</text><text class="k" x="62" y="74" text-anchor="middle">Zuschauer</text><text class="k" x="62" y="94" text-anchor="middle">Zeckenstich</text><text class="k" x="62" y="114" text-anchor="middle">Schlangenbiss</text>
    <text class="k" x="178" y="54" text-anchor="middle">Pilot, Crew</text><text class="k" x="178" y="74" text-anchor="middle">Rennen</text><text class="k" x="178" y="94" text-anchor="middle">Malaria, Pilz</text><text class="k" x="178" y="114" text-anchor="middle">Schock (Zeuge)</text>`),
  gliedertaxe: svg(`
    <circle class="a" cx="120" cy="20" r="11"/><line class="s thick" x1="120" y1="31" x2="120" y2="78"/>
    <line class="s thick" x1="120" y1="42" x2="88" y2="70"/><line class="s thick" x1="120" y1="42" x2="152" y2="70"/>
    <line class="s thick" x1="120" y1="78" x2="100" y2="120"/><line class="s thick" x1="120" y1="78" x2="140" y2="120"/>
    <text class="k" x="44" y="20">Auge 50 %</text><line class="s dash" x1="96" y1="17" x2="112" y2="18"/>
    <text class="k" x="22" y="74">Arm 70 %</text><line class="s dash" x1="72" y1="70" x2="90" y2="66"/>
    <text class="k" x="164" y="74">Daumen 20 %</text><line class="s dash" x1="162" y1="70" x2="152" y2="70"/>
    <text class="k" x="164" y="112">Bein 70 %</text><line class="s dash" x1="162" y1="108" x2="138" y2="110"/>
    <text class="m" x="10" y="124">Musterwerte</text>`),
  beitrag: svg(`
    ${box(6, 14, 70, 30, 'Summe')}<text class="k big" x="88" y="35" text-anchor="middle">×</text>${box(98, 14, 136, 30, 'Satz Gefahrengruppe')}
    ${arrow(120, 48, 120, 62)}
    ${box(6, 66, 108, 28, '− Nachlass 3 J.', 'ok')}${box(126, 66, 108, 28, '+ Versich.-Steuer', 'bad')}
    <text class="m" x="120" y="116" text-anchor="middle">je Leistungsart rechnen, dann addieren</text>`),
  ohgStart: svg(`
    <line class="s" x1="10" y1="60" x2="232" y2="60" marker-end="url(#rb-arr)"/>
    <circle class="a" cx="30" cy="60" r="6"/><circle class="a" cx="110" cy="60" r="6"/><circle class="t" cx="200" cy="60" r="6"/>
    <text class="k b" x="30" y="40" text-anchor="middle">Vertrag</text><text class="k b" x="110" y="40" text-anchor="middle">1. Geschäft</text><text class="k b" x="200" y="40" text-anchor="middle">HR-Eintrag</text>
    <text class="k" x="30" y="84" text-anchor="middle">innen</text><text class="k" x="110" y="84" text-anchor="middle">außen</text><text class="m" x="200" y="84" text-anchor="middle">nur bestätigend</text>
    <text class="m" x="120" y="114" text-anchor="middle">außen zählt, was zuerst kommt</text>`),
  ohgVertretung: svg(`
    <rect class="t" x="8" y="8" width="108" height="114" rx="10"/><rect class="a" x="124" y="8" width="108" height="114" rx="10"/>
    <text class="k b" x="62" y="28" text-anchor="middle">INNEN</text><text class="k" x="62" y="44" text-anchor="middle">Geschäftsführung</text>
    <text class="k" x="62" y="72" text-anchor="middle">gewöhnlich: allein</text><text class="k" x="62" y="96" text-anchor="middle">außergewöhnlich:</text><text class="k" x="62" y="110" text-anchor="middle">alle zustimmen</text>
    <text class="k b" x="178" y="28" text-anchor="middle">AUSSEN</text><text class="k" x="178" y="44" text-anchor="middle">Vertretung</text>
    <text class="k" x="178" y="72" text-anchor="middle">jeder darf allein</text><text class="k" x="178" y="86" text-anchor="middle">ALLES abschließen</text><text class="m" x="178" y="110" text-anchor="middle">Schutz Dritter</text>`),
  ohgHaftung: svg(`
    ${box(6, 48, 64, 30, 'Gläubiger', 'bad')}
    ${arrow(72, 63, 120, 22)}${arrow(72, 63, 120, 63)}${arrow(72, 63, 120, 104)}
    ${box(124, 8, 110, 28, 'OHG')}${box(124, 49, 110, 28, 'Gesellschafter A', 'a')}${box(124, 90, 110, 28, 'Gesellschafter B', 'a')}
    <text class="m" x="38" y="100" text-anchor="middle">freie Wahl,</text><text class="m" x="38" y="112" text-anchor="middle">voller Betrag</text>`),
};

export const RUECKBLICK = {
  'BGP – Betriebswirtschaftliche Geschäftsprozesse': [
    {
      titel: 'OHG gründen: ab wann gibt es sie?',
      bild: BILD.ohgStart,
      kurz: 'Zwei oder mehr Leute gründen zusammen eine OHG. Wann ist sie „da“?',
      wichtig: ['Mindestens 2 Gesellschafter, Vertrag formfrei (Grundstück: Notar)', 'Innen ab Gesellschaftsvertrag', 'Außen ab 1. Geschäft oder HR-Eintrag, was früher kommt'],
      merksatz: 'Der HR-Eintrag bestätigt nur, er erschafft die OHG nicht.',
      frage: 'Vertrag 20.3., erstes Geschäft 23.3., Eintrag 3.4. Ab wann außen?',
      antwort: 'Ab 23.3., mit Aufnahme der Geschäfte.',
      kapitel: 'OHG: Gründung, Geschäftsführung, Vertretung',
    },
    {
      titel: 'Geschäftsführung und Vertretung',
      bild: BILD.ohgVertretung,
      kurz: 'Was darf ein Gesellschafter allein, und was gilt gegenüber Fremden?',
      wichtig: ['Gewöhnliche Geschäfte: jeder allein', 'Außergewöhnliche (z. B. 150.000-€-Darlehen): alle müssen zustimmen', 'Nach außen gilt der Vertrag trotzdem, interne Grenzen zählen dort nicht'],
      merksatz: 'Innen fragen, außen gilt’s trotzdem.',
      frage: 'Müller nimmt allein 150.000 € Kredit auf. Ist der Vertrag gültig?',
      antwort: 'Ja, aber sie hätte fragen müssen und ist den anderen schadenersatzpflichtig.',
      kapitel: 'OHG: Gründung, Geschäftsführung, Vertretung',
    },
    {
      titel: 'Haftung und Gewinnverteilung',
      bild: BILD.ohgHaftung,
      kurz: 'Wer zahlt die Schulden, und wie wird der Gewinn aufgeteilt?',
      wichtig: ['Haftung: unbeschränkt, unmittelbar, gesamtschuldnerisch', 'Gewinn: vereinbarte Anteile, sonst Beitragswerte, sonst nach Köpfen', 'Die alte 4-%-Regel gilt nicht mehr'],
      merksatz: 'Einer für alle: der Gläubiger kann sich jeden aussuchen.',
      frage: 'Nora: „Ich hafte nur mit meiner Einlage.“ Stimmt das?',
      antwort: 'Nein, in der OHG haftet sie mit allem, auch privat.',
      kapitel: 'OHG: Haftung und Gewinnverteilung',
    },
  ],
  'KGP – Kaufmännische Geschäftsprozesse': [
    {
      titel: 'Gewinn und Eigenkapital ermitteln',
      bild: BILD.eigenkapital,
      kurz: 'Am Jahresende: Hat die Agentur Gewinn gemacht, und wie viel Eigenkapital ist jetzt da?',
      wichtig: ['Gewinn = Erträge – Aufwendungen', 'EK Ende = EK Anfang + Gewinn – Privatentnahmen + Einlagen', 'Kfz und Bank sind Bestandskonten, die zählen beim Gewinn nicht mit'],
      merksatz: 'Erst den Gewinn ausrechnen, dann kommt das Privatkonto dran.',
      frage: 'Erträge 10.000 €, Aufwand 7.000 €, EK Anfang 20.000 €, Privat 1.000 €. EK am Ende?',
      antwort: '20.000 + 3.000 – 1.000 = 22.000 €',
      kapitel: 'Erfolgskonten, Gewinn und Eigenkapital',
    },
    {
      titel: 'Gehaltsabrechnung: vom Brutto zum Netto',
      bild: BILD.bruttoNetto,
      kurz: 'Was vom Gehalt übrig bleibt: erst Steuern, dann Sozialversicherung abziehen.',
      wichtig: ['Steuern: Lohnsteuer, Kirchensteuer (Bayern 8 %), Soli nur bei hohem Gehalt', 'SV: KV, PV, RV, AV, je ca. die Hälfte zahlt der Arbeitgeber', 'Über der Beitragsbemessungsgrenze steigen die SV-Beiträge nicht mehr'],
      merksatz: 'Brutto – Steuern – SV = Netto. Netto – VL – Vorschuss = Auszahlung.',
      frage: 'Wer bekommt alle Sozialversicherungsbeiträge überwiesen?',
      antwort: 'Die Krankenkasse. Sie verteilt sie an die anderen Träger.',
      kapitel: 'Gehaltsabrechnung und Personalbuchungen',
    },
    {
      titel: 'Gehalt buchen (Oppel, Vorschuss)',
      bild: BILD.gehaltBuchen,
      kurz: 'Die fertige Gehaltsabrechnung wird mit zwei Buchungssätzen gebucht.',
      wichtig: ['Gehälter (Brutto) an Bank, an Finanzamt, an SV-Träger, an VL', 'Extra: Sozialer Aufwand an SV-Träger (AG-Anteil)', 'Vorschuss: Forderungen gegen AN an Bank, später verrechnen'],
      merksatz: 'Ein Gehalt sind immer zwei Buchungen: AN-Seite und AG-Anteil.',
      frage: 'Wie bucht man den Arbeitgeberanteil zur Sozialversicherung?',
      antwort: 'Sozialer Aufwand an Verbindlichkeiten SV-Träger (SV-Vorauszahlung)',
      kapitel: 'Gehaltsabrechnung und Personalbuchungen',
    },
  ],
  'SVV – Sozialversicherungslehre': [
    {
      titel: 'Tarifierung: Was macht die Kfz-Versicherung teuer?',
      bild: BILD.tarif,
      kurz: 'Der Beitrag hängt vom Auto und von der Person ab.',
      wichtig: ['Auto (objektiv): Typklasse, Fahrzeugalter, privat oder gewerblich', 'Person (subjektiv): Regionalklasse (Wohnort), Tarifgruppe (Beruf), SF-Klasse', 'Teilkasko hat keine SF-Klassen, nur KH und Vollkasko'],
      merksatz: 'Auto + Person + Wohnort = Beitrag.',
      frage: 'Paul war Fahrer und verletzt, er bekommt aus der KH nichts. Was hilft?',
      antwort: 'Die Fahrerschutzversicherung, sie zahlt dem Fahrer den Personenschaden.',
      kapitel: 'Tarifierung, Kasko, Fahrerschutz',
    },
    {
      titel: 'SF-Klassen: die Rabatt-Treppe',
      bild: BILD.sfTreppe,
      kurz: 'Je länger schadenfrei, desto höher die SF-Klasse und desto billiger.',
      wichtig: ['Neuling startet in SF 0', 'Seit 3 Jahren Führerschein: Sondereinstufung SF ½', 'Nach einem Schaden geht es nach unten (Rückstufung)'],
      merksatz: 'Jedes volle schadenfreie Kalenderjahr = eine Stufe hoch.',
      frage: 'Lukas versichert zum ersten Mal ein Auto, Führerschein seit 4 Jahren. Welche SF?',
      antwort: 'Sondereinstufung SF ½ (mindestens 3 Jahre Führerschein).',
      kapitel: 'SF-Klassen, Rabattschutz und SF-Übertragung',
    },
    {
      titel: 'Rabattschutz und SF-Übertragung',
      bild: BILD.rabatt,
      kurz: 'Wie man den Rabatt schützt und von den Eltern übernimmt.',
      wichtig: ['Rabattschutz: ab SF 4, 25 % Zuschlag, 1 Schaden pro Jahr ohne Rückstufung', 'Übertragung an Partner, Kinder, Eltern (nicht Großeltern)', 'Nur die selbst gefahrenen Jahre, letzte Nutzung höchstens 12 Monate her'],
      merksatz: 'Übertragen gibt es nur, was du selbst gefahren bist. Der Rest verfällt.',
      frage: 'Moritz fährt seit Juli 2015 Vaters Audi (Vater SF 27). Welche SF bekommt er?',
      antwort: 'SF 10 in KH und VK, der Rest der SF des Vaters verfällt.',
      kapitel: 'SF-Klassen, Rabattschutz und SF-Übertragung',
    },
  ],
  'PVF – Private Versicherungsfälle': [
    {
      titel: 'Ausschlüsse in der Unfallversicherung',
      bild: BILD.ausschluss,
      kurz: 'Nicht jeder Unfall ist versichert, bestimmte Fälle sind ausgeschlossen.',
      wichtig: ['Ausgeschlossene Unfälle (5.1): Pilot, Rennen, Krieg, Straftat, Bewusstseinsstörung', 'Ausgeschlossene Gesundheitsschäden (5.2): Infektionen, Gift schlucken, Bandscheibe, Psyche', 'Fahrlässig, auch grob fahrlässig, bleibt versichert'],
      merksatz: 'Wer fliegt oder Rennen fährt, ist raus. Wer zuschaut oder mitfliegt, ist drin.',
      frage: 'Malaria durch Mückenstich, FSME durch Zecke: was ist versichert?',
      antwort: 'Nur FSME (Zecke ist eingeschlossen). Malaria ist eine ausgeschlossene Infektion.',
      kapitel: 'Ausschlüsse in der Unfallversicherung',
    },
    {
      titel: 'Invalidität und Gliedertaxe',
      bild: BILD.gliedertaxe,
      kurz: 'Wie viel Geld es gibt, wenn nach dem Unfall etwas dauerhaft kaputt bleibt.',
      wichtig: ['Invalidität = dauerhaft, voraussichtlich über 3 Jahre', 'Gliedertaxe: fester Prozentsatz je Körperteil, der Beruf ist egal', 'Teilverlust: Prozent × Anteil, Vorschaden abziehen'],
      merksatz: 'Gliedertaxe × Versicherungssumme = Leistung.',
      frage: 'Ein Koch verliert den Geschmack (5 %), VS 100.000 €. Leistung?',
      antwort: '5.000 €. Dass er nicht mehr kochen kann, spielt keine Rolle.',
      kapitel: 'Invalidität und Gliedertaxe',
    },
    {
      titel: 'Beitrag berechnen',
      bild: BILD.beitrag,
      kurz: 'Den Unfall-Beitrag für einen Kunden aus der Tariftabelle ausrechnen.',
      wichtig: ['Gefahrengruppe nach Beruf bestimmt den Satz', 'Jede Leistungsart einzeln rechnen (Invalidität, Tod, Tagegeld …), dann addieren', '3 Jahre Laufzeit = Nachlass, am Ende Versicherungsteuer dazu'],
      merksatz: 'Summe × Satz, addieren, Nachlass ab, Steuer drauf.',
      frage: 'Was bedeutet Progression U350?',
      antwort: 'Bei voller Invalidität gibt es 350 % der Grundsumme.',
      kapitel: 'Beitragsberechnung Unfallversicherung',
    },
  ],
};
