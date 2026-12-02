// Unterrichtsunterlagen aus dem Ordner "Fächer" (KGP, SVV, PFV), kurz zusammengefasst.
// summary = "Das Wichtigste" oben im Lesen-Modus, text = daraus entstehen die Karten.
// Wo die Lösung nicht vom Lehrer stammt, steht "(selbst gelöst, im Unterricht abgleichen)".

// Sammelplatz je Fach für alles, was im Unterricht schon dran war (technisch ein Test ohne Datum)
export const UNTERLAGEN_TITEL = 'Unterlagen Schuljahr 2026/27';

// KGP: Buchführung in der Versicherungsagentur Krause (Teams-Dateien, Buch Band 1)
export const KGP_BUCHFUEHRUNG = {
  subject: 'KGP – Kaufmännische Geschäftsprozesse',
  testTitle: UNTERLAGEN_TITEL,
  docs: [
    {
      name: 'Buchführung: Pflicht, Grundsätze, Aufgaben',
      kind: 'text',
      highlights: [],
      summary: [
        'Kaufleute müssen Bücher führen (§ 238 HGB), Inventar (§ 240) und Bilanz (§ 242) aufstellen.',
        'Ausnahme Einzelkaufleute: höchstens 600.000 € Umsatz und 60.000 € Gewinn in 2 Jahren (§ 241a HGB).',
        'Aufbewahrung: Bilanzen, Inventare, Bücher 10 Jahre, Handelsbriefe 6 Jahre, Belege 8 Jahre.',
        'Rechnungswesen = Buchführung, Kosten- und Leistungsrechnung, Statistik, Planung.',
      ],
      text: `Wer ist buchführungspflichtig?
Jeder Kaufmann (§ 238 HGB). Kaufmann ist, wer ein Handelsgewerbe betreibt.
Handelsgewerbe = in kaufmännischer Weise eingerichteter Gewerbebetrieb.
Gewerbe = öffentlich, dauerhaft, mit Gewinnabsicht, kein Freiberufler.
Steuerrecht: Buchführungspflicht nach §§ 140/141 AO.

Welche Pflichten folgen aus der Buchführungspflicht?
Bücher führen (§ 238 HGB)
Inventar aufstellen (§ 240 HGB)
Bilanz und GuV aufstellen (§ 242 HGB)

Welche Einzelkaufleute sind von der Buchführungspflicht befreit (§ 241a HGB)?
Wer an zwei Abschlussstichtagen hintereinander höchstens 600.000 € Umsatz und höchstens 60.000 € Jahresüberschuss hat.

Nenne die Grundsätze ordnungsmäßiger Buchführung (GoB)?
Klarheit und Übersichtlichkeit (§ 238)
Vollständigkeit und Richtigkeit (§ 239)
Ursprüngliche Eintragung bleibt erkennbar, nichts unleserlich machen (§ 239)
Verrechnungsverbot: Aktiva nicht mit Passiva, Aufwand nicht mit Ertrag verrechnen (§ 246)
Daten bleiben lesbar (§ 239)

Was muss ein sachverständiger Dritter aus der Buchführung erkennen können (§ 238 HGB)?
Innerhalb angemessener Zeit einen Überblick über die Geschäftsvorfälle und die Lage des Unternehmens.

Nenne die Aufgaben (Funktionen) des Rechnungswesens?
Dokumentation der Betriebsabläufe
Kontrolle der Betriebsabläufe
Planung und Steuerung
Grundlage für die Kalkulation

Nenne die vier Teilbereiche des Rechnungswesens?
Geschäftsbuchführung (alles erfassen, Jahresabschluss)
Kosten- und Leistungsrechnung (Kalkulation)
Statistik (Vergleiche)
Planung (Vorausschau, Controlling)

Was ist der Unterschied zwischen Buchführung und Kosten- und Leistungsrechnung?
Die Buchführung erfasst alle Geschäftsfälle und führt zum Jahresabschluss.
Die Kosten- und Leistungsrechnung ist die Grundlage für die Kalkulation und die Betriebsabrechnung.

Wie lange müssen Unterlagen aufbewahrt werden (§ 257 HGB)?
10 Jahre: Bilanzen, Jahresabschlüsse, Inventare, Handelsbücher, Lagebericht
6 Jahre: Handelsbriefe
8 Jahre (neu): Rechnungen, Lieferscheine, Quittungen, Bankauszüge, Gehaltslisten

Jahresabschluss: Bilanz und Gewinn- und Verlustrechnung (§ 242 HGB)
GoB: Grundsätze ordnungsmäßiger Buchführung`,
    },
    {
      name: 'Inventur, Inventar und Bilanz',
      kind: 'text',
      highlights: [],
      summary: [
        'Inventur = zählen, messen, wiegen. Inventar = das Verzeichnis daraus. Bilanz = die Kurzfassung.',
        'Inventar: A. Vermögen, B. Schulden, C. Reinvermögen (= Eigenkapital), in Staffelform.',
        'Bilanz in Kontoform: Aktiva (Vermögen) = Passiva (Eigenkapital + Fremdkapital).',
        'Aktiva nach Liquidität, Passiva nach Fälligkeit sortiert.',
      ],
      text: `Was ist eine Inventur?
Die Bestandsaufnahme aller Vermögensteile und Schulden nach Art, Menge und Wert.

Was ist ein Inventar?
Ein ausführliches Verzeichnis aller Vermögensgegenstände und Schulden mit Einzel- und Gesamtwerten, aufgestellt zu Beginn des Gewerbes und zum Schluss jedes Geschäftsjahres (§ 240 HGB).

Aus welchen drei Teilen besteht das Inventar?
A. Vermögen: I. Anlagevermögen, II. Umlaufvermögen (nach steigender Liquidität)
B. Schulden: I. langfristige (über 4 Jahre), II. kurzfristige Schulden (nach Fälligkeit)
C. Reinvermögen (Eigenkapital) = A minus B

Nenne die Inventurformen?
Stichtagsinventur: am Abschlussstichtag oder bis 10 Tage davor/danach (Grundform)
Permanente Inventur: Bestände aus laufenden Karteien, einmal im Jahr körperlich prüfen
Verlegte Inventur: 3 Monate vor bis 2 Monate nach dem Stichtag, dann fortschreiben oder zurückrechnen
Stichprobeninventur: mit mathematisch-statistischen Verfahren hochrechnen

Was ist eine Bilanz?
Eine kurze Gegenüberstellung von Vermögen und Kapital in Kontoform, ohne Einzelangaben. Sie wird aus dem Inventar abgeleitet.

Wie ist die Bilanz aufgebaut?
Aktivseite: Anlagevermögen, Umlaufvermögen (nach zunehmender Liquidität)
Passivseite: Eigenkapital (Kapital der Eigentümer), Fremdkapital (Kapital der Gläubiger), nach abnehmender Fristigkeit
Summe der Aktiva = Summe der Passiva

Inventar-Übung Agentur Krause: Wie hoch ist das Reinvermögen?
Vermögen 146.000 € (Kfz 65.000, Geschäftsausstattung 50.000, Forderungen ggü. Direktion 25.000, Bank 6.000)
Schulden 68.000 € (Hypothek 25.000 langfristig; Darlehen 30.000, Untervertreter 7.000, Finanzamt 6.000 kurzfristig)
Reinvermögen = 146.000 – 68.000 = 78.000 €

Welche Konten sind Aktivkonten?
Bank, Kasse, Postbank, Betriebs- und Geschäftsausstattung, Kraftfahrzeuge, Grundstücke und Bauten, Geringwertige Wirtschaftsgüter, Forderungen gegen Direktion, Forderungen gegen Arbeitnehmer, Sonstige Forderungen, Aktive Rechnungsabgrenzung

Welche Konten sind Passivkonten?
Eigenkapital, Darlehensverbindlichkeiten, Hypothekenverbindlichkeiten, Verbindlichkeiten beim Untervertreter, beim Finanzamt und beim Sozialversicherungsträger, Sonstige Verbindlichkeiten, Sonstige Rückstellungen, Passive Rechnungsabgrenzung

Anlagevermögen: Vermögen, das dauerhaft im Unternehmen bleibt (z. B. Kfz, BGA)
Umlaufvermögen: Vermögen, das nur kurz im Unternehmen bleibt (z. B. Forderungen, Bank)
Reinvermögen: Vermögen minus Schulden = Eigenkapital`,
    },
    {
      name: 'Doppelte Buchführung und Buchungssatz',
      kind: 'text',
      highlights: [],
      summary: [
        'Aktivkonto: Anfangsbestand und Mehrung links (Soll), Minderung rechts (Haben).',
        'Passivkonto: genau umgekehrt, Anfangsbestand und Mehrung im Haben.',
        'Jeder Geschäftsfall ändert mindestens zwei Konten. Buchungssatz: Soll an Haben.',
        'Vier Bilanzänderungen: Aktivtausch, Passivtausch, Aktiv-Passiv-Mehrung, Aktiv-Passiv-Minderung.',
      ],
      text: `Wo stehen Anfangsbestand, Mehrungen und Minderungen auf einem aktiven Bestandskonto?
Anfangsbestand und Mehrungen im Soll, Minderungen im Haben. Der Schlussbestand steht im Haben.

Wo stehen Anfangsbestand, Mehrungen und Minderungen auf einem passiven Bestandskonto?
Anfangsbestand und Mehrungen im Haben, Minderungen im Soll. Der Schlussbestand steht im Soll.

Wie schließt man ein Konto ab?
Größere Seite addieren, kleinere Seite addieren, Differenz (Saldo) auf der kleineren Seite eintragen. Dann sind beide Seiten gleich groß.

Wie ist ein Buchungssatz aufgebaut?
Sollkonto Betrag an Habenkonto Betrag. Die Summen im Soll und im Haben müssen gleich sein.

Was ist ein zusammengesetzter Buchungssatz?
Auf mindestens einer Seite steht mehr als ein Konto.

Bilanzbuch: Bestände der Konten zum Jahresanfang und Jahresende
Hauptbuch: Geschäftsfälle sachlich geordnet in T-Konten
Grundbuch: Geschäftsfälle in zeitlicher Reihenfolge als Buchungssätze
Einfacher Buchungssatz: ein Konto im Soll, ein Konto im Haben

Die Direktion überweist fällige Provision 5.000 € auf das Bankkonto. Buchungssatz?
Bank 5.000 an Forderungen gegen Direktion 5.000 (Aktivtausch)

Die Bank bucht die Darlehenstilgung 1.000 € ab. Buchungssatz?
Darlehen 1.000 an Bank 1.000 (Aktiv-Passiv-Minderung)

Sie zahlen dem Untervertreter 2.000 € Provision bar aus. Buchungssatz?
Verbindlichkeiten bei Untervertretern 2.000 an Kasse 2.000

Sie zahlen 5.000 € bar auf das Bankkonto ein. Buchungssatz?
Bank 5.000 an Kasse 5.000 (Aktivtausch)

Die Bank schreibt ein neues Darlehen über 25.000 € gut. Buchungssatz?
Bank 25.000 an Darlehen 25.000 (Aktiv-Passiv-Mehrung)

Sie kaufen Büromöbel für 30.000 € per Überweisung. Buchungssatz?
BGA 30.000 an Bank 30.000

Sie verkaufen ein altes Fahrzeug für 5.000 € bar. Buchungssatz?
Kasse 5.000 an Kraftfahrzeuge 5.000

Nenne die vier Arten von Wertveränderungen in der Bilanz mit Beispiel?
Aktivtausch: Direktion überweist Provision (Bank rauf, Forderung runter)
Passivtausch: Darlehen der Direktion tilgt Hypothek
Aktiv-Passiv-Mehrung: Darlehen für Kfz-Kauf (Bilanzsumme steigt)
Aktiv-Passiv-Minderung: Untervertreter bar bezahlt (Bilanzsumme sinkt)`,
    },
    {
      name: 'Erfolgskonten, Gewinn und Eigenkapital',
      kind: 'text',
      highlights: [],
      summary: [
        'Aufwand wird im Soll gebucht (Eigenkapital sinkt), Ertrag im Haben (Eigenkapital steigt).',
        'Erfolgskonten haben keinen Anfangsbestand und werden am Jahresende über das GuV-Konto abgeschlossen.',
        'Gewinn = Erträge minus Aufwendungen.',
        'EK am Ende = EK am Anfang + Gewinn – Privatentnahmen + Privateinlagen.',
      ],
      text: `Wo werden Aufwendungen und Erträge gebucht?
Aufwandskonten im Soll (Eigenkapital sinkt), Ertragskonten im Haben (Eigenkapital steigt).

Warum bucht man Aufwand und Ertrag nicht direkt auf dem Eigenkapitalkonto?
Weil es auf eigenen Erfolgskonten übersichtlicher ist. Erfolgskonten haben keinen Anfangsbestand.

Wie werden Erfolgskonten am Jahresende abgeschlossen?
Über das GuV-Konto: GuV an Aufwandskonto, Ertragskonto an GuV.
Danach GuV über Eigenkapital: bei Gewinn GuV an EK, bei Verlust EK an GuV.

Wie berechnet man den Erfolg?
Erfolg = Summe der Erträge – Summe der Aufwendungen. Positiv = Gewinn, negativ = Verlust.

Wie berechnet man das Eigenkapital am Jahresende?
EK am Ende = EK zu Beginn + Gewinn (– Verlust) – Privatentnahmen + Privateinlagen

Übung Agentur Krause: Wie hoch sind Gewinn und Eigenkapital am Jahresende (EK Anfang 34.500 €)?
Erträge: Provisionsertrag 27.600 + Zinsertrag 350 = 27.950 €
Aufwendungen: Provisionsaufwand 8.700 + Gehälter 7.100 + Sozialer Aufwand 1.250 + Miete 2.400 + Kfz-Aufwand 1.150 = 20.600 €
Gewinn = 7.350 €
EK am Ende = 34.500 + 7.350 – 4.200 Privatentnahmen = 37.650 €
Kraftfahrzeuge und Bank zählen nicht mit, das sind Bestandskonten. (selbst gelöst, im Unterricht abgleichen)

Nenne typische Fehler bei der Erfolgsermittlung?
„Kraftfahrzeuge“ ist Vermögen, „Kfz-Aufwand“ (Tanken, Reparatur) ist Aufwand.
Privatentnahmen sind kein Aufwand, sie werden erst beim Eigenkapital abgezogen.
Das Bankguthaben ist weder Ertrag noch Eigenkapital.

Zinsen aus Festgeld 100 € gehen auf dem Bankkonto ein. Buchungssatz?
Bank 100 an Zinsertrag 100

Die Miete für das Büro 1.500 € wird abgebucht. Buchungssatz?
Mietaufwand 1.500 an Bank 1.500

Provisionsertrag: Ertragskonto der Agentur für verdiente Provisionen
Provisionsaufwand: Aufwandskonto für Provisionen an Untervertreter`,
    },
    {
      name: 'Privatkonto, Kassendifferenzen, Haus und Grundstück',
      kind: 'text',
      highlights: [],
      summary: [
        'Privat ist ein Unterkonto des Eigenkapitals. Entnahme im Soll, Einlage im Haben.',
        'Privatvorgänge sind erfolgsneutral, sie tauchen nicht in der GuV auf.',
        'Zu viel in der Kasse: Kasse an Kassendifferenzertrag. Zu wenig: Kassendifferenzaufwand an Kasse.',
        'Grundsteuer, Reparaturen und Hypothekenzinsen der eigenen Immobilie: HuG-Aufwand.',
      ],
      text: `Was ist das Privatkonto?
Ein Unterkonto des Eigenkapitals. Es trennt private Zahlungen vom Geschäft.

Wie bucht man eine Privatentnahme?
Privat im Soll, das Eigenkapital sinkt. Beispiel: Privat an Bank.

Wie bucht man eine Privateinlage?
Privat im Haben, das Eigenkapital steigt. Beispiel: Bank an Privat.

Haben Privatvorgänge Einfluss auf den Gewinn?
Nein. Sie sind keine betrieblichen Aufwendungen oder Erträge, also erfolgsneutral.

Herr Krause hebt 1.000 € vom Geschäftskonto für den Urlaub ab. Buchungssatz?
Privat 1.000 an Bank 1.000

Kfz zu 70 % geschäftlich, 30 % privat genutzt, Tankrechnung 500 €. Buchungssatz?
Kfz-Aufwand 350, Privat 150 an Bank 500

Die Kfz-Steuer 400 € wurde voll als Kfz-Aufwand gebucht, 30 % sind privat. Korrekturbuchung?
Privat 120 an Kfz-Aufwand 120

In der Kasse sind 750 €, laut Liste müssten es 720 € sein. Buchungssatz?
Kasse 30 an Kassendifferenzertrag 30

Wie bucht man, wenn weniger Geld in der Kasse ist als laut Kassenbuch?
Kassendifferenzaufwand an Kasse

Welche Aufwendungen gehören zu den Haus- und Grundstücksaufwendungen (HuG)?
Kosten der eigenen Büroimmobilie, z. B. Grundsteuer, Reparaturen am Gebäude, Hypothekenzinsen.

Warum bucht man die Heizungsreparatur am eigenen Gebäude nicht auf Verwaltungsaufwand?
Weil sie mit dem Gebäude zusammenhängt und nicht mit der Versicherungsvermittlung. So sieht man, was die eigene Immobilie kostet.

Welche Kosten gehören nicht zu HuG, obwohl sie das Gebäude betreffen?
Öl, Strom, Gas, Wasser, Müll, Reinigung. Sie sind betriebsbedingt.

Die Bank bucht den Hypothekenzins ab. Buchungssatz?
HuG-Aufwand an Bank

Wie bucht man Notar- und Nebenkosten beim Kauf einer Immobilie?
Nicht als Aufwand, sondern auf das Aktivkonto Grundstücke und Bauten (Anschaffungsnebenkosten). Sie werden auf Grundstück und Gebäude verteilt. Nur der Gebäudeteil wird abgeschrieben.`,
    },
    {
      name: 'Provisionsabrechnung mit Direktion und Untervertreter',
      kind: 'text',
      highlights: [],
      summary: [
        'Provision verdient: Forderungen gegen Direktion an Provisionsertrag.',
        'Rückprovision: genau umgekehrt. Zahlung der Direktion: Bank an Forderungen gegen Direktion.',
        'An Untervertreter: Provisionsaufwand an Verbindlichkeiten bei Untervertretern.',
        'Anspruch auf Provision entsteht, sobald der Kunde die Prämie gezahlt hat (§§ 84–88 HGB).',
      ],
      text: `Was ist der Unterschied zwischen Zentralinkasso und Agenturinkasso?
Zentralinkasso: Die Direktion zieht die Prämien selbst ein (heute üblich).
Agenturinkasso: Der Außendienst übergibt den Versicherungsschein und zieht die Prämie ein (selten, nur für wichtige Kunden).

Was regelt das HGB (§§ 84–88) zur Provision des Vertreters?
Anspruch auf Provision für Geschäfte, die auf seine Tätigkeit zurückgehen.
Der Anspruch entsteht, sobald der VN die Prämie gezahlt hat.
Anspruch auf angemessenen Vorschuss, wenn die Fälligkeit anders vereinbart ist.
Die Direktion rechnet monatlich ab.
Zahlt der VN nicht, entfällt die Provision. Erhaltenes muss zurückgezahlt werden.

Die Direktion schreibt Abschlussprovisionen von 1.813,30 € gut. Buchungssatz?
Forderungen gegen Direktion 1.813,30 an Provisionsertrag 1.813,30 (selbst gelöst, im Unterricht abgleichen)

Die Direktion belastet Rückprovisionen von 241,30 €. Buchungssatz?
Provisionsertrag 241,30 an Forderungen gegen Direktion 241,30 (selbst gelöst, im Unterricht abgleichen)

Wann entsteht eine Rückprovision?
Wenn der VN z. B. ein Widerrufsrecht nach VVG nutzt. Der gebuchte Provisionsertrag wird rückgängig gemacht.

Die Direktion zahlt eine Abschlagszahlung von 2.000 €. Buchungssatz?
Bank 2.000 an Forderungen gegen Direktion 2.000 (erst buchen, wenn das Geld auf dem Konto ist)

Die Direktion schreibt 1.500 € Folgeprovision gut und überweist sie später. Buchungssätze?
Gutschrift: Forderungen gegen Direktion 1.500 an Provisionsertrag 1.500
Zahlung: Bank 1.500 an Forderungen gegen Direktion 1.500

Was sind Folgeprovisionen?
Provisionen aus der laufenden, oft mehrjährigen Vertragsbeziehung. Ein Ausgleich für die Betreuung durch den Vertreter.

Untervertreterin Gruber bekommt 50 % von 600 € Abschlussprovision. Buchungssatz?
Provisionsaufwand 300 an Verbindlichkeiten bei Untervertretern 300 (selbst gelöst, im Unterricht abgleichen)

Für Frau Gruber fallen 50 % von 120 € Rückprovision an. Buchungssatz?
Verbindlichkeiten bei Untervertretern 60 an Provisionsaufwand 60 (selbst gelöst, im Unterricht abgleichen)

Die Agentur zahlt Frau Gruber den Rest von 240 € aus. Buchungssatz?
Verbindlichkeiten bei Untervertretern 240 an Bank 240 (selbst gelöst, im Unterricht abgleichen)

Wann macht eine Agentur Antragsinkasso?
Bei kurzfristigen Versicherungen, bei Versicherungskennzeichen für Mofas und bei vorläufiger Deckung (eVB).

Die Agentur kassiert 320 € Kfz-Prämie bar für die Direktion. Buchungssatz?
Kasse 320 an Forderungen gegen Direktion 320 (selbst gelöst, im Unterricht abgleichen)

Die Agentur behält 20 % Provision ein und überweist den Rest an die Direktion. Buchungssatz?
Forderungen gegen Direktion 320 an Provisionsertrag 64 und an Bank 256 (selbst gelöst, im Unterricht abgleichen)

Die Agentur bekommt pro Quartal 500 € für Verwaltungsarbeit (Adressänderungen). Buchungssatz?
Forderungen gegen Direktion 500 an Verwaltungsaufwand 500

Eigene Versicherungen der Agentur werden fällig (Betriebsunterbrechung 1.600 €, Kfz 500 €). Buchungssatz?
Verwaltungsaufwand 1.600 und Kfz-Aufwand 500 an Forderungen gegen Direktion 2.100

Private Versicherungen des Agenten (1.500 €) werden mit der Direktion verrechnet. Buchungssatz?
Privat 1.500 an Forderungen gegen Direktion 1.500

Was steht im Soll und was im Haben des Kontos „Forderungen gegen Direktion“?
Soll: Anfangsbestand, Provisionsgutschriften, Beteiligung an Verwaltungsarbeiten, vorgeleistete Entschädigungen und Regulierungsaufwand
Haben: Rückprovisionen, Zahlungen der Direktion, agentureigene und private Versicherungen, Prämieneinzug beim Antragsinkasso, Schlussbestand

Was steht im Soll und was im Haben des Kontos „Verbindlichkeiten gegenüber Untervertretern“?
Haben: Anfangsbestand, Provisionsgutschriften
Soll: Rückprovisionen, Zahlungen an Untervertreter, Prämieneinzug beim Antragsinkasso durch den Untervertreter, Schlussbestand`,
    },
    {
      name: 'Schadenregulierung durch die Agentur',
      kind: 'text',
      highlights: [],
      summary: [
        'Kleinschäden darf die Agentur mit Vollmacht selbst zahlen (z. B. bis 1.000 €).',
        'Ablauf: Agentur zahlt an den Kunden und holt sich das Geld von der Direktion zurück.',
        'Konten: Entschädigungen und Regulierungsaufwand (Unterkonten von Forderungen gegen Direktion).',
      ],
      text: `Was braucht eine Agentur, um Schäden selbst zu regulieren?
Eine besondere Vollmacht der Direktion, begrenzt auf einen Betrag (z. B. 1.000 €).

Warum lässt die Proximus kleine Schäden vor Ort regulieren?
Sie wirkt kundenfreundlicher und spart Kosten.

Agentur zahlt einen Hausratschaden von 420 € und 12 € Nebenkosten bar aus. Buchungssatz?
Entschädigungen 420 und Regulierungsaufwand 12 an Kasse 432

Die Agentur meldet die Regulierung an die Direktion. Buchungssatz?
Forderungen gegenüber Direktion 432 an Entschädigungen 420 und an Regulierungsaufwand 12

Die Direktion zahlt die 432 €. Buchungssatz?
Bank 432 an Forderungen gegenüber Direktion 432

Entschädigungen: Zahlungen der Agentur an Kunden im Schadenfall
Regulierungsaufwand: weitere Kosten der Agentur bei der Schadenregulierung`,
    },
    {
      name: 'Gehaltsabrechnung und Personalbuchungen',
      kind: 'text',
      highlights: [],
      summary: [
        'Brutto minus Steuern minus AN-Anteil Sozialversicherung = Netto. Netto minus VL und Vorschuss = Auszahlung.',
        'Gehälter an Bank, an Verb. Finanzamt, an Verb. SV-Träger (AN-Anteil), an VL.',
        'AG-Anteil extra: Sozialer Aufwand an Verb. SV-Träger.',
        'Vorschuss: Forderungen gegen Arbeitnehmer an Bank, später mit dem Gehalt verrechnen.',
      ],
      text: `Woraus setzt sich das Bruttogehalt zusammen?
Tarifliches Grundgehalt, Leistungszulagen, vermögenswirksame Leistungen des Arbeitgebers, Urlaubsgeld, Weihnachtsgeld.

Was wird vom Bruttogehalt abgezogen?
Steuern ans Finanzamt: Lohnsteuer, Kirchensteuer (Bayern 8 % der Lohnsteuer), Solidaritätszuschlag (5,5 %, nur bei hohen Einkommen)
AN-Anteil Sozialversicherung: Kranken-, Pflege-, Renten-, Arbeitslosenversicherung

Wie rechnet man vom Netto zum Auszahlungsbetrag?
Nettogehalt – VL-Sparbetrag – Gehaltsvorschuss = Auszahlung an den Arbeitnehmer

Auf welche Konten bucht man Gehalt und AG-Anteil?
Gehalt: Konto „Gehälter“ (Aufwand)
AG-Anteil zur Sozialversicherung: Konto „Sozialer Aufwand“

Wie lautet der Buchungssatz für die Gehaltszahlung?
Gehälter (Brutto) an Bank (Auszahlung), an Verbindlichkeiten Finanzamt (LSt, KiSt, Soli), an Verbindlichkeiten SV-Träger (AN-Anteil), an VL-Sparbetrag

Wie bucht man den Arbeitgeberanteil zur Sozialversicherung?
Sozialer Aufwand an Verbindlichkeiten SV-Träger (heißt auch „SV-Vorauszahlung“)

Sind die vermögenswirksamen Leistungen des AG steuer- und SV-pflichtig?
Ja. AG- und AN-Anteil zusammen höchstens 40 € pro Monat, sie gehen an Bank, Bausparkasse oder LV.

An wen gehen die Sozialversicherungsbeiträge?
Alles an die Krankenkasse, sie leitet die Anteile an die anderen SV-Träger weiter.

Gehaltsabrechnung Oppel (Juli 2023): Wie kommt man auf den Auszahlungsbetrag?
Brutto 1.810 € (inkl. 40 € VL)
– Lohnsteuer 166,58 € – Kirchensteuer 14,99 €
– SV AN-Anteil 365,62 € (KV 142,99, PV 30,77, RV 168,33, AV 23,53)
= Netto 1.262,81 €
– VL 40 € – Vorschuss 100 € = Auszahlung 1.122,81 €

Buchungssätze zur Abrechnung Oppel?
Gehälter 1.810 an Bank 1.122,81, an Verb. Finanzamt 181,57, an SV-Vorauszahlung 365,62, an Verb. aus VL 40, an Forderungen an Mitarbeiter 100
Sozialer Aufwand 365,62 an SV-Vorauszahlung 365,62

Silvia Beier bekommt 700 € Vorschuss per Scheck. Buchungssatz?
Forderungen gegen Arbeitnehmer 700 an Bank 700. Beim nächsten Gehalt: … an Forderungen gegen AN 700.

Welche Steuerklassen gibt es?
I: ledig, geschieden
II: alleinerziehend (Entlastungsbetrag)
III: verheiratet, Partner in V oder ohne Lohn
IV: verheiratet, beide verdienen ähnlich
V: Partner von III
VI: zweiter und weiterer Job

Welche Steuerklasse bekommt ein lediger Angestellter ohne Kinder?
Steuerklasse I

Wie wird die Lohnsteuer berechnet, solange keine Steuerklasse vorliegt?
Nach Steuerklasse VI.

Welche Wirkung hat ein Steuerfreibetrag auf der Lohnsteuerkarte?
Er mindert das steuerpflichtige Entgelt (nicht das SV-pflichtige).

Welche Aussagen zur Versicherungspflicht sind falsch?
„Pflichtversicherungsgrenze = Beitragsbemessungsgrenze der KV“ ist falsch (die Pflichtgrenze liegt höher).
„Rentenversicherungspflicht nur bis zur BBG“ ist falsch: Die Pflicht gilt für alle, nur die Beiträge enden an der BBG.

Wie bucht man eine Lohnliste mit AG-Anteil (Konten nur einmal)?
Löhne/Gehälter und AG-Anteil SV an Bank, an Verbindlichkeiten Finanzbehörden, an Verbindlichkeiten SV-Träger

Wie hoch sind die Sozialbeiträge 2026?
Rentenversicherung 18,6 % (AG 9,3 / AN 9,3), BBG 8.450 €
Arbeitslosenversicherung 2,6 % (AG 1,3 / AN 1,3), BBG 8.450 €
Krankenversicherung 14,6 % + Zusatzbeitrag (2026 im Schnitt 2,9 %), je zur Hälfte, BBG 5.812,50 €
Pflegeversicherung 3,6 % (AG 1,8 / AN 1,8, Kinderlose ab 23: AN 2,4), BBG 5.812,50 €

Welche Werte gelten für die Buchaufgaben (2023)?
RV 18,6 %, AV 2,6 %, BBG RV/AV West 7.300 €; KV 14,6 % + Zusatz, PV 3,4 % (Kinderlose AN 2,3 %), BBG KV/PV 4.987,50 €

Beitragsbemessungsgrenze: bis zu diesem Monatsbrutto werden SV-Beiträge berechnet, darüber nicht
Sozialer Aufwand: Konto für den Arbeitgeberanteil zur Sozialversicherung`,
    },
  ],
};

// SVV: Kfz-Versicherung LF 6, Teams-Dateien 01–07a (ergänzt die Kfz-Karten in unterricht.js)
export const SVV_KFZ_TEAMS = {
  subject: 'SVV – Sozialversicherungslehre',
  testTitle: UNTERLAGEN_TITEL,
  docs: [
    {
      name: 'Annahmefiktion und Fälle zum PflVG',
      kind: 'text',
      highlights: [],
      summary: [
        'Kfz-Haftpflicht: Annahmezwang (§ 5 PflVG). Der VR hat 2 Wochen, um abzulehnen oder ein anderes Angebot zu machen.',
        'Tut er nichts, gilt der Antrag als angenommen (Annahmefiktion).',
        'Das gilt nur für die Haftpflicht, nicht für Kasko.',
        'Rasenmäher unter 20 km/h und Tieranhänger: keine Kfz-Haftpflicht nötig.',
      ],
      text: `Was ist die Annahmefiktion (§ 5 Abs. 3 PflVG)?
Lehnt der VR einen Antrag auf Kfz-Haftpflicht nicht innerhalb von 2 Wochen nach Eingang schriftlich ab und macht kein abweichendes Angebot, gilt der Antrag als angenommen.

Was kann der VR innerhalb der 2 Wochen tun?
Den Antrag schriftlich ablehnen, wenn ein gesetzlicher Ablehnungsgrund (§ 5 Abs. 4 PflVG) vorliegt
Oder wegen nachweisbar höherer Gefahr ein abweichendes schriftliches Angebot machen

Gilt der Annahmezwang auch für die Kaskoversicherung?
Nein. Für Kasko kann der VR frei über Annahme oder Ablehnung entscheiden.

Was versteht man unter dem „Gebrauch eines Fahrzeugs“ (§ 1a Abs. 3 PflVG)?
Jede Verwendung als Beförderungsmittel, z. B. Fahren, Ein- und Aussteigen, Be- und Entladen, Abstellen. Egal ob privates oder öffentliches Gelände, das Fahrzeug muss nicht fahren.

Fall Brause: Braucht ein Aufsitzrasenmäher unter 20 km/h eine Kfz-Haftpflicht?
Nein (§ 2a PflVG), er ist auch nicht zulassungspflichtig. Das Risiko deckt die Privathaftpflicht (Ziffer 6.10 AHB). Prüfen, ob er eine PHV hat, sonst anbieten.

Brauchen Spezialanhänger für Tiertransporte zu Sportzwecken eine Kfz-Haftpflicht?
Nein, nicht versicherungspflichtig. Angekuppelt zahlt die KH des ziehenden Kfz. Abgekuppelt (z. B. wegrollen) haftet der Halter selbst, deshalb trotzdem eine KH für den Anhänger empfehlen.

Fall 9: Kein Ablehnungsgrund, Antrag auf 100 Mio. € Deckung und Kasko. Wie reagiert der VR?
Kfz-Haftpflicht annehmen, aber nur mit den gesetzlichen Mindestdeckungssummen. 100 Mio. € und Kasko ablehnen. Löst der Kunde die Police nicht ein: Rücktritt und Geschäftsgebühr (§ 39 VVG).

Fall 10: Kündigung im Schadenfall, Antrag geht am 13.11. ein, keine Reaktion. Folge?
Wegen der früheren Kündigung im Schadenfall gab es keinen Kontrahierungszwang. Der VR hätte bis 27.11. schriftlich ablehnen können. Das ist nicht passiert, also gilt der Antrag als angenommen (Annahmefiktion). Der VR muss den Schaden des Unfallgegners zahlen, kann danach aber wegen des Schadenfalls kündigen.

Fall Stiehl: Antrag am 17.08., keine Bearbeitung, Unfall am 6.9. Greift die Annahmefiktion?
Ja. Die 2 Wochen endeten am 31.08. Die frühere Kündigung der Hausratversicherung ist kein Ablehnungsgrund nach § 5 Abs. 4 PflVG, der Vermerk „keine Vertragsbeziehung erwünscht“ auch nicht.
Proximus muss den Haftpflichtschaden von Herrn Faber zahlen. Für den Vollkaskoschaden gibt es keinen Anspruch, weil die Annahmefiktion nur für die Haftpflicht gilt.
Handlungsmöglichkeiten: Vertrag nach dem Schadenfall kündigen; Kaskoantrag ablehnen. (selbst gelöst, im Unterricht abgleichen)

Fall Stiehl: Was ändert sich bei einem Motorrad oder einem Taxi?
Motorrad: gleiche Lösung, die Annahmefiktion gilt auch für Krafträder.
Taxi: Die Annahmefiktion gilt nach § 5 Abs. 3 PflVG nicht für alle Fahrzeugarten, Taxen sind ausgenommen. Im Gesetz nachlesen. (selbst gelöst, im Unterricht abgleichen)

Fall Dust: Der Vorversicherer hat wegen nicht bezahlter Folgeprämie gekündigt. Muss Proximus annehmen?
Nein. Eine Kündigung durch den Vorversicherer wegen Prämienverzugs ist ein Ablehnungsgrund (§ 5 Abs. 4 PflVG). Proximus kann innerhalb von 2 Wochen schriftlich ablehnen. Die vorläufige Deckung endet dann.

Annahmefiktion: Antrag gilt nach 2 Wochen ohne Reaktion als angenommen
Kontrahierungszwang: Annahmezwang des VR in der Kfz-Haftpflicht`,
    },
    {
      name: 'eVB, vorläufige Deckung, Grüne Karte, Ruheversicherung',
      kind: 'text',
      highlights: [],
      summary: [
        'eVB = 7-stellige Nummer. Damit ruft die Zulassungsstelle den Versicherungsnachweis ab.',
        'Vorläufige Deckung = eigener kleiner Vertrag vor dem Hauptvertrag. Gleicher VR: kostenlos.',
        'In der EU reicht das Kennzeichen, sonst die Grüne Karte (48 Länder).',
        'Ruheversicherung: abgemeldet 2 Wochen bis 18 Monate, Haftpflicht und Teilkasko laufen gratis weiter.',
      ],
      text: `Was ist die eVB?
Die elektronische Versicherungsbestätigung. Der VN bekommt eine 7-stellige Nummer, darüber ruft die Zulassungsbehörde den Nachweis ab (§ 23 FZV).

Wie läuft die Zulassung eines Kfz ab?
Antrag beim VR (mindestens Kfz-Haftpflicht)
VN bekommt die eVB-Nummer
VR übermittelt sie an die Zentrale Stelle, die Zulassungsbehörde greift darauf zu
Fahrzeug wird angemeldet, Kennzeichen gestempelt

Darf der VR die eVB von der Zahlung der Erstprämie abhängig machen?
Ja (§ 5b Abs. 1 PflVG), z. B. wenn Zahlungsschwierigkeiten zu erwarten sind.

Warum gibt der VR trotz Kontrahierungszwang zuerst nur vorläufige Deckung?
Er will prüfen, ob eine höhere Gefahr oder ein Ablehnungsgrund vorliegt.

Was sind die Merkmale der vorläufigen Deckungszusage?
Eigener Vertrag vor dem Hauptvertrag, Schutz besteht sofort.
Geht in den Hauptvertrag über und ist kostenfrei, wenn dieser beim selben VR abgeschlossen wird.
Gesetzlich nur Haftpflicht. Bei Proximus vorläufig auch 100 Mio. €, Kasko und Schutzbrief möglich.
Sie entfällt rückwirkend, wenn der VN die Erstprämie nicht innerhalb von 14 Tagen nach dem Versicherungsschein zahlt und das selbst zu vertreten hat.

Fall Lärm: Schein am 17.05., Unfall am 02.06., Zahlung erst am 04.06. Muss Proximus zahlen?
Die Zahlungsfrist lief bis 31.05. Weil Herr Lärm wegen Urlaub zu spät gezahlt hat, entfällt die vorläufige Deckung rückwirkend.
Den Fremdschaden zahlt Proximus trotzdem an den Geschädigten (§ 117 VVG), holt sich das Geld aber von Herrn Lärm zurück. Den Eigenschaden zahlt sie nicht. (selbst gelöst, im Unterricht abgleichen)

Wie kommt der Kfz-Haftpflichtvertrag zustande?
Durch Antrag und Annahme. Annahme durch schriftliche Erklärung, Zusendung des Versicherungsscheins oder Annahmefiktion.

Wo gilt die Kfz-Haftpflicht und in welcher Höhe?
In Europa und allen EU-Staaten (§ 1 KfzPflVV). Gezahlt werden die Summen des Auslands, mindestens die deutschen Mindestdeckungssummen.

Welcher Versicherungsnachweis gilt im Ausland?
In der EU das Kennzeichen. Außerhalb die Internationale Versicherungskarte (Grüne Karte), nur für die darauf genannten Länder.

Was ist das Grüne-Karte-System?
48 Länder (Europa, Mittelmeerstaaten und 4 weitere). Die Karte ist dort der Nachweis für die Haftpflicht. Das Deutsche Büro Grüne Karte übernimmt Schäden durch ausländische Kfz in Deutschland.

Was braucht ein ausländischer Fahrer ohne Grüne Karte?
Eine Grenzversicherung, schon an der EU-Außengrenze abzuschließen.

Welche Versicherungen empfiehlt man außer der Kfz-Haftpflicht?
Vollkasko inkl. Teilkasko (Schutz auch bei selbst verschuldetem Unfall), Fahrerschutz, Autoschutzbrief.

Was ist eine Ruheversicherung?
Bei einer Pause von mindestens 2 Wochen bis höchstens 18 Monaten wird das Auto abgemeldet, der Vertrag ruht kostenlos weiter. Haftpflicht mindestens zu den Mindestsummen, bei vorheriger Kasko gibt es Teilkasko.

Welche Bedingungen gelten bei der Ruheversicherung?
Das Auto steht in einer Garage oder auf einem umfriedeten Platz und wird nicht benutzt.

eVB: elektronische Versicherungsbestätigung
IVK: Internationale Versicherungskarte (Grüne Karte)`,
    },
    {
      name: 'Tarifierung, Kasko, Fahrerschutz',
      kind: 'text',
      highlights: [],
      summary: [
        'Objektive Merkmale (Fahrzeug): Typklasse, Art, Verwendung, Fahrzeugalter.',
        'Subjektive Merkmale (Person): Wohnort (Regionalklasse), Beruf (Tarifgruppe), schadenfreie Jahre (SF).',
        'Teilkasko: Glas, Tiere, Sturm, Hagel, Diebstahl, Brand, Kurzschluss. Vollkasko zusätzlich eigener Unfall und Vandalismus.',
        'Der Fahrer selbst bekommt aus der KH nichts, dafür gibt es den Fahrerschutz.',
      ],
      text: `Nenne objektive (fahrzeugbezogene) Risikomerkmale in der Kfz-Haftpflicht?
Art des Kfz und Verwendung (privat/gewerblich)
Typklasse nach Schadenbilanz (Pkw), Nutzlast (Lkw), Platzzahl (Bus), Hubraum (Leichtkraftrad)
Fahrzeugalter: Nachlass bis 3 Jahre (KH), Zuschlag ab 7 Jahre (KH und TK)

Nenne subjektive (personenbezogene) Risikomerkmale?
Tarifgruppe nach Beruf: R (alle ohne Rabatt), A (Landwirte), B (öffentlicher Dienst/Beamte), D (freie Berufe), N (sonstige Kfz)
Schadenfreie Jahre (SF-Klasse)
Wohnort (Regionalklasse nach Zulassungsbezirk, in Ballungsräumen meist teurer)

Welche weiteren Merkmale beeinflussen den Beitrag?
Jährliche Fahrleistung (Wenigfahrer billiger), Garage, Wohneigentum, Einzelfahrer-/Partnernachlass, Familiennachlass, Selbstbeteiligung (in TK und VK)

Wie wird in der Teil- und Vollkasko tarifiert?
Typklasse (Proximus bis 34 in VK, 33 in TK), Tarifgruppe, Regionalklasse (9 in VK, 15 in TK).
SF-Klassen gibt es nur in KH und VK, nicht in der Teilkasko.

Was ist eine Rückdatierung?
Der technische Beginn wird vorverlegt, damit schneller ein volles schadenfreies Jahr zählt.

Welche Versicherung braucht Lukas, damit auch selbst verursachte Schäden am eigenen Auto bezahlt werden?
Eine Vollkasko. Sie umfasst alles aus der Teilkasko plus Unfallschäden und mut- oder böswillige Beschädigung.

Welche Schäden zahlt die Teilkasko?
Glasbruch, Tierbiss, Sturm, Hagel, Blitz, Überschwemmung, Lawinen, Erdrutsch, Zusammenstoß mit Tieren, Diebstahl, Brand und Explosion, Kurzschluss an der Verkabelung.

Hat Lukas in den Niederlanden Schutz, und was passiert bei einer Panne?
KH und Kasko gelten in der ganzen EU. Für Pannen empfiehlt sich ein Autoschutzbrief.

Paul war Fahrer und verletzt, seine Beifahrerin bekam Geld, er nicht. Warum, und was hilft?
Der Fahrer hat aus der eigenen Kfz-Haftpflicht keinen Anspruch, nur die Insassen. Lösung: Fahrerschutzversicherung, sie zahlt dem Fahrer seinen Personenschaden.

Welche Infos braucht man für ein Kfz-Beratungsgespräch?
Welches Fahrzeug (HSN/TSN), wer fährt, Abstellort, seit wann Führerschein, Jahresfahrleistung, gewünschter Umfang.

HSN/TSN: Hersteller- und Typschlüsselnummer aus dem Fahrzeugschein
Typklasse: Einstufung des Fahrzeugmodells nach seiner Schadenbilanz
Regionalklasse: Einstufung nach dem Schadenbedarf im Zulassungsbezirk`,
    },
    {
      name: 'SF-Klassen, Rabattschutz und SF-Übertragung',
      kind: 'text',
      highlights: [],
      summary: [
        'Führerscheinneuling: SF 0. Seit 3 Jahren Führerschein: Sondereinstufung SF ½ möglich.',
        'Rabattschutz: ab SF 4, 25 % Zuschlag, ein Schaden pro Jahr führt nicht zur Rückstufung.',
        'SF übertragen geht an Partner, Kinder, Eltern (nicht Großeltern), wenn man das Auto überwiegend gefahren ist.',
        'Man bekommt nur die Jahre, die man selbst gefahren ist, der Rest verfällt.',
      ],
      text: `Wie wird ein Führerscheinneuling ohne übernommenen Schadenverlauf eingestuft?
In SF 0. Nach dem ersten vollen Kalenderjahr ohne Schaden geht es hoch.

Wann gibt es die Sondereinstufung SF ½?
Wenn man erstmals ein Auto auf sich versichert und seit mindestens 3 Jahren einen Führerschein für Pkw oder Kraftrad hat.

Gelten die Sondereinstufungen SF 1 und SF 3 für Kinder der Eltern?
Nein. SF 1 und SF 3 sind Partner- bzw. Zweitwagenregelungen, nicht für die Eltern-Kind-Konstellation.

Wie wirkt der Rabattschutz?
Pro Versicherungsjahr wird je Sparte (KH, VK) ein Schaden so behandelt, als wäre er nicht gemeldet. Es gibt keine Rückstufung. Gilt nur für Schäden nach Abschluss.

Was sind die Voraussetzungen für den Rabattschutz?
Mindestens SF 4
In den letzten 24 Monaten höchstens je ein Schaden in KH und VK
Nicht allein für die Vollkasko

Was kostet der Rabattschutz bei Proximus?
25 % Beitragszuschlag in KH und VK.

Fall Öder (SF ½ nach Parkrempler): Kann er Rabattschutz abschließen?
Nein, er braucht mindestens SF 4. Er kann ihn erst vereinbaren, wenn er wieder SF 4 erreicht hat.

Wie kann ein VN eine Rückstufung noch vermeiden?
Den Schaden selbst zahlen (Rückkauf, innerhalb von 6 Monaten).

Laufzeit und Kündigung des Rabattschutzes?
Gilt für ein Versicherungsjahr, kündbar wie der Vertrag zum Ablauf (spätestens 1 Monat vorher).
Bei einem Versichererwechsel wird die SF bestätigt, die es ohne Rabattschutz gäbe.

Wer darf eine SF-Klasse übertragen bekommen?
Ehe- und Lebenspartner, Kinder, Eltern. Großeltern nicht.

Welche Voraussetzungen gelten für eine SF-Übertragung?
Der Neue ist das Auto überwiegend gefahren und hatte in der Zeit einen Führerschein (Kopie).
Die letzte Nutzung liegt höchstens 12 Monate zurück.
Schriftliche Erklärung beider. Der bisherige VN gibt seine SF-Klasse ganz auf.
KH und VK werden nur zusammen übertragen.

Fall Krassnitzer: Moritz fährt seit Juli 2015 den Audi des Vaters (SF 27/15). Welche SF bekommt er?
SF 10 in KH und VK (Juli 2015 SF 0, ab 1.1.2017 jedes Jahr eins höher bis 1.1.2026). Der Rest der SF des Vaters verfällt.

Ändert sich etwas, wenn der Vater bei einem anderen Versicherer war?
Nein. Es gelten die AKB des neuen Versicherers, der sich den Schadenverlauf bestätigen lässt.

Der Vater ist vor 3 Monaten gestorben, das Auto wurde abgemeldet. Geht die Übertragung noch?
Ja. Die Nutzung liegt unter 12 Monaten zurück. Die Erklärung von Moritz genügt, in der Praxis mit Sterbeurkunde.

Der Vater ist vor 2 Jahren gestorben, Moritz fährt seitdem nicht mehr. Geht die Übertragung noch?
Nein, die Nutzung liegt über 12 Monate zurück. Ersteinstufung, mit über 3 Jahren Führerschein SF ½.

Was ist, wenn Johann der Großvater von Moritz ist?
Keine Übertragung, Großeltern gehören nicht zum berechtigten Personenkreis.

Frau Hofmann verkauft den Passat (SF 14) und behält den Fiat (SF 3). Kann sie den Rabatt mitnehmen?
Ja (I.6.1.2 AKB), beide sind Pkw. Der Fiat bekommt SF 14 in KH und VK. Der Käufer des Passat bekommt die SF nicht.

Geht das auch, wenn der Passat nur mit Ruheversicherung stillgelegt wird?
Nein. Mit Ruheversicherung bleibt der Schadenverlauf beim Passat, sonst könnte man ihn doppelt nutzen.

Herr Berger kauft einen Škoda und fährt ihn selbst, Sohn Paul fährt den BMW (SF 20/18). Wie spart er?
Rabatt-Tausch (I.6.1.3 AKB): Der Škoda bekommt SF 20 (KH) und SF 18 (VK). Der BMW wird neu eingestuft, z. B. über die Zweitwagenregelung, Paul muss als Fahrer angegeben werden.

Kann Herr Berger den Schadenverlauf des BMW auf ein Taxi übertragen?
Nein. Pkw ist die untere, Taxi die mittlere Fahrzeuggruppe. Übertragen geht nur in derselben Gruppe oder von höher nach niedriger.

Anton (Führerschein seit 5 Jahren) will die SF 10 seines Vaters übernehmen. Welche Klasse bekommt er?
SF 4, wenn er überwiegend gefahren ist, die Nutzung höchstens 12 Monate zurückliegt und der Vater zustimmt.

Rabattschutz: Schutz vor Rückstufung nach einem Schaden pro Jahr
Rabatt-Tausch: Übertragung des Schadenverlaufs auf ein weiteres eigenes Fahrzeug`,
    },
  ],
};

// PFV-Ordner = PVF in der App: private Unfallversicherung (Proximus 5, AUB 2022)
export const PVF_UNFALL = {
  subject: 'PVF – Private Versicherungsfälle',
  testTitle: UNTERLAGEN_TITEL,
  docs: [
    {
      name: 'Unfallbegriff (AUB 2022)',
      kind: 'text',
      highlights: [],
      summary: [
        'Eselsbrücke PAUKE: Plötzlich, von Außen, Unfreiwillig, auf den Körper, Ereignis, Folge Gesundheitsschaden.',
        'Grob fahrlässig ist versichert, vorsätzlich nicht.',
        'Innere Ursachen (Herzinfarkt, Schlaganfall) sind kein Unfall.',
        'Erweitert: Verrenkung oder Zerrung durch Kraftanstrengung an Gelenk, Muskel, Sehne, Band. Bandscheibe und Meniskus nicht.',
      ],
      text: `Was gehört zum Unfallbegriff (Nr. 1.3 AUB)?
Ein plötzlich, von außen auf den Körper wirkendes Ereignis, durch das die versicherte Person unfreiwillig einen Gesundheitsschaden erleidet.
Eselsbrücke PAUKE: Plötzlich, Außen, Unfreiwillig, Körper, Ereignis

Was bedeutet „plötzlich“?
Das Ereignis passiert in kurzer Zeit. Lange schädliche Einflüsse oder Dauerbelastung (z. B. Sport) zählen nicht.
Ausnahme: z. B. Gas aus einem defekten Ofen, wenn man sich nicht entziehen konnte.

Was bedeutet „von außen“?
Mechanische, chemische, thermische oder elektrische Einwirkung. Innere Vorgänge wie Herzinfarkt oder Schlaganfall zählen nicht.

Was bedeutet „unfreiwillig“?
Nicht vorsätzlich. Grobe Fahrlässigkeit ist erlaubt. Unfreiwilligkeit wird vermutet, Vorsatz muss der VR beweisen (§ 180a VVG). Selbstverteidigung und Rettung gelten als unfreiwillig.

Muss eine körperliche Verletzung vorliegen?
Nein. Jeder Gesundheitsschaden zählt, auch ein Schock, aber nur, wenn der Unfall auf den eigenen Körper wirkt. Sachschäden werden nicht ersetzt.

Was ist der erweiterte Unfallbegriff (Nr. 1.4 AUB)?
Auch ein Unfall: Durch erhöhte Kraftanstrengung wird ein Gelenk an Armen/Beinen oder die Wirbelsäule verrenkt, oder Muskeln, Sehnen, Bänder, Kapseln werden gezerrt oder zerrissen.

Warum sind Meniskus und Bandscheibe beim erweiterten Unfallbegriff nicht versichert?
Sie gelten anatomisch als Knorpel, nicht als Muskel, Sehne oder Band.

Was ist bei Proximus zusätzlich als Unfall eingeschlossen?
Oberschenkelhalsbruch (egal welche Ursache), Zeckenstich (FSME, Borreliose), Impfschäden, Gesundheitsschaden bei Rettung von Menschen, Tauchschäden (z. B. Trommelfell), Erfrieren, Ertrinken, Ersticken, Dämpfe, Gase, Säuren.

Ein Dachziegel fällt bei Wind auf einen Radfahrer. Versichert?
Ja, plötzlich und von außen.

Ein Skifahrer fährt gegen einen Baum, bleibt liegen und erfriert. Versichert?
Ja, alles trifft zu.

Ein Heimwerker repariert ein Kabel ohne Strom abzuschalten und bekommt einen Schlag. Versichert?
Ja, elektrische Einwirkung von außen. Fahrlässigkeit schadet nicht.

Ein Marathonläufer erleidet einen Schlaganfall und stirbt. Versichert?
Nein, innere Ursache.

Ein Bergwanderer fällt unverletzt in eine Gletscherspalte und erfriert. Versichert?
Ja, erweiterter Unfallbegriff: Er kann sich nicht befreien (Erfrieren).

Ein Mann macht aus Unkenntnis einen groben Fehler mit der Kettensäge. Versichert?
Ja, unfreiwillig. Grobe Fahrlässigkeit ist versichert.

Bei einem Treppensturz geht nur die Beinprothese kaputt. Versichert?
Nein, eine Prothese ist kein Körperteil, Sachschäden sind nicht versichert.

Ein Mann verirrt sich im Schneesturm und erfriert. Versichert?
Ja, Erfrieren ist eingeschlossen.

Jemand atmet bei der Arbeit über längere Zeit giftige Stoffe ein. Versichert?
Nein, nicht plötzlich (Dauereinwirkung).

Ein VN schläft beim Sonnenbaden ein und bekommt Verbrennungen. Versichert?
Nein, keine plötzliche Einwirkung. (Mitschrift: „vorsätzlich, nicht versichert“)

Eine Frau wird vom Blitz getroffen. Versichert?
Ja, plötzlich und von außen.

Herzanfall beim Schwimmen, der Versicherte ertrinkt. Versichert?
Nein, die Ursache ist der Herzanfall (innerer Vorgang, Bewusstseinsstörung ausgeschlossen).

Der Versicherte bricht beim Eislaufen ein und ertrinkt. Versichert?
Ja. Fahrlässigkeit schadet nicht, Ertrinken ist eingeschlossen.

Bergleute werden unverletzt eingeschlossen und verdursten. Versichert?
Ja, sie können sich nicht befreien (Durst).

Beim Schrankrücken erleidet die Versicherte einen Bandscheibenvorfall. Versichert?
Nein, Bandscheibe ist ausgeschlossen.

Ein VN rutscht auf der Treppe aus und reißt sich die Achillessehne. Versichert?
Ja, Sehne, unfreiwillig.

Beim Stemmen in den Handstand reißt ein Muskel im Unterarm. Versichert?
Ja, erhöhte Kraftanstrengung, Muskel.

Ein VN bekommt einen schweren Schock, weil er den Unfalltod seiner Frau mit ansieht. Versichert?
Nur wenn er selbst am Unfall beteiligt war. Nur zuzusehen reicht nicht, der Unfall muss auf den eigenen Körper wirken.

PAUKE: Plötzlich, Außen, Unfreiwillig, Körper, Ereignis`,
    },
    {
      name: 'Ausschlüsse in der Unfallversicherung',
      kind: 'text',
      highlights: [],
      summary: [
        'Ausgeschlossene Unfälle (5.1): z. B. Bewusstseinsstörung, Straftat, Krieg, Pilot, Motorsport-Rennen, Kernenergie.',
        'Ausgeschlossene Gesundheitsschäden (5.2): z. B. Infektionen, Vergiftung durch Schlucken, Bandscheiben, psychische Reaktionen.',
        'Fluggast und Zuschauer sind versichert, Pilot, Besatzung und Rennteilnehmer nicht.',
        'Zeckenstich und Wundstarrkrampf nach Verletzung sind versichert, Malaria nicht.',
      ],
      text: `Welche zwei Gruppen von Ausschlüssen gibt es?
Ausgeschlossene Unfälle (Nr. 5.1 AUB) und ausgeschlossene Gesundheitsschäden (Nr. 5.2 AUB).

Nenne ausgeschlossene Unfälle (5.1)?
Geistes- und Bewusstseinsstörungen (z. B. Alkohol, Herzinfarkt)
Vorsätzliche Straftat
Krieg
Luftfahrzeuge als Pilot oder Besatzung
Motorsport-Rennen
Kernenergie und Strahlen

Nenne ausgeschlossene Gesundheitsschäden (5.2)?
Eingriffe und Heilmaßnahmen
Infektionen
Vergiftung durch Einnahme über den Schlund
Krankhafte Störungen durch psychische Reaktionen
Bauch- und Unterleibsbrüche
Bandscheibenschäden, Gehirnblutungen

Ab welchem Promillewert besteht kein Schutz mehr?
Laut Mitschrift: versichert bis 1,1 Promille, nicht versichert ab 1,6 Promille (Nr. 5.1.1, im Proximus-Bedingungswerk prüfen).

Wie lange besteht Schutz, wenn man im Ausland vom Krieg überrascht wird?
Für die ersten 7 Tage ab Kriegsbeginn.

Der VN fährt auf einer gesperrten Skipiste und wird von einer Lawine verschüttet. Versichert?
Ja, das ist grob fahrlässig, aber nicht vorsätzlich. (Mitschrift uneinheitlich, beim Lehrer klären)

Unfall bei einer nicht genehmigten Demonstration (Sturz). Versichert?
Ja, das ist keine vorsätzliche Straftat.

Unfall bei einer Ballonfahrt als Pilot. Versichert?
Nein, Luftfahrzeugführer sind ausgeschlossen.

Unfall bei einer Ballonfahrt als Fahrgast oder als Fluggast eines Airbus. Versichert?
Ja, Fluggäste sind versichert.

Hobby-Fallschirmspringer ohne nötige Erlaubnis. Versichert?
Ja, ausgeschlossen sind nur Luftsportler, die eine Erlaubnis brauchen.

Pilot oder Rettungsarzt (Besatzung) im Rettungshubschrauber. Versichert?
Nein, Pilot und Besatzung sind ausgeschlossen.

Beifahrer bei einem Kfz-Rennen oder am Steuer eines Rennmotorboots. Versichert?
Nein, Rennsport ist ausgeschlossen (auch für Beifahrer).

Zuschauer bei einem Formel-1-Rennen. Versichert?
Ja, er nimmt nicht am Rennen teil.

Malaria durch einen Mückenstich. Versichert?
Nein, Infektion ausgeschlossen.

Der VN ritzt sich an einem Dornenstrauch und bekommt Wundstarrkrampf. Versichert?
Ja, die Infektion kommt durch eine Unfallverletzung.

FSME durch einen Zeckenbiss. Versichert?
Ja, Zeckenstiche sind bei Proximus eingeschlossen.

Gasheizung defekt, der VN wird bewusstlos und erfriert in der Nacht. Versichert?
Ja, Gase sind eingeschlossen.

Pilzvergiftung. Versichert?
Nein, Vergiftung durch Schlucken ist ausgeschlossen. Laut Mitschrift sind Kinder unter 10 Jahren versichert.

Schlangenbiss. Versichert?
Ja, Einwirkung von außen.

Schlundverätzung nach Trinken von Salzsäure. Versichert?
Nein, Einnahme über den Schlund ist ausgeschlossen.

Die VP wird Zeuge eines brutalen Überfalls und hat dauerhafte nervöse Störungen. Versichert?
Nein, krankhafte Störungen durch psychische Reaktionen sind ausgeschlossen.`,
    },
    {
      name: 'Invalidität und Gliedertaxe',
      kind: 'text',
      highlights: [],
      summary: [
        'Invalidität = dauerhafte Einschränkung, voraussichtlich über 3 Jahre ohne Besserung.',
        'Gliedertaxe: fester Prozentsatz je Körperteil, der Beruf spielt keine Rolle.',
        'Teilverlust: Prozentsatz × Anteil. Vorschaden wird abgezogen.',
        'Nicht in der Gliedertaxe (z. B. Wirbelsäule): Arzt bewertet die gesamte Leistungsfähigkeit.',
      ],
      text: `Was ist Invalidität (Nr. 2.1 AUB)?
Eine dauerhafte Beeinträchtigung der körperlichen oder geistigen Leistungsfähigkeit, voraussichtlich länger als 3 Jahre ohne Besserung.

In welcher Frist muss die Invalidität eintreten und geltend gemacht werden?
Laut Mitschrift innerhalb von 24 Monaten nach dem Unfall. (Viele AUB: Eintritt in 12 Monaten, ärztlich feststellen und geltend machen in 15 Monaten. Im Proximus-Bedingungswerk prüfen.)

Was ist die Gliedertaxe?
Eine Tabelle mit festen Invaliditätsgraden für bestimmte Körperteile und Sinnesorgane. Der Beruf spielt keine Rolle.

Ein Koch verliert durch einen Unfall den Geschmack und kann nicht mehr arbeiten. VS 100.000 €. Leistung?
Geschmack laut Gliedertaxe 5 % = 5.000 €. Der Beruf zählt nicht.

Der Daumen bleibt zu 1/5 beeinträchtigt, VS 100.000 €. Leistung?
Daumen × 1/5. Beim Musterwert Daumen 20 %: 4 % = 4.000 €. (Wert in der Proximus-Gliedertaxe prüfen)

Wie wird bei Teilverlust gerechnet?
Prozentsatz des Körperteils × Anteil der Beeinträchtigung.

Arm unterhalb des Ellenbogens und Gehör auf einem Ohr verloren. Invaliditätsgrad?
Die Werte werden addiert. Mit den Musterwerten 60 % + 30 % = 90 %. Mehr als 100 % gibt es nie.

Ein zu 1/5 vorgeschädigtes Bein geht über der Mitte des Oberschenkels verloren, VS 150.000 €. Leistung?
Musterwert Bein 70 %, Vorschaden 1/5 = 14 % abziehen → 56 % von 150.000 € = 84.000 €. (Werte in der Proximus-Gliedertaxe prüfen)

Wie wird die Invalidität bei einer Wirbelsäulenverletzung festgestellt?
Die Wirbelsäule steht nicht in der Gliedertaxe. Ein Arzt bewertet, wie stark die normale körperliche und geistige Leistungsfähigkeit insgesamt eingeschränkt ist.

Was passiert, wenn Krankheiten bei der Invalidität mitwirken?
Die Leistung wird um den Anteil der Krankheit gekürzt, wenn dieser mindestens 25 % beträgt.

Welche Leistungen hat die gesetzliche Unfallversicherung?
Unfallverhütung, bei Arbeits- und Wegeunfällen und Berufskrankheiten: Behandlung, Reha, Umschulung, Rente ab 20 % Erwerbsminderung, Pflege, Sterbegeld.

Wie hoch ist die Vollrente der gesetzlichen UV bei voller Erwerbsminderung?
2/3 des Jahresverdienstes. Beispiel: 3.500 € × 12 = 42.000 €, davon 2/3 = 28.000 € im Jahr = 2.333,33 € im Monat.

Gliedertaxe: Tabelle mit festen Invaliditätsgraden pro Körperteil
Progression: Bei hoher Invalidität wird mehr als die Grundsumme gezahlt (z. B. 350 % bei 100 % Invalidität)`,
    },
    {
      name: 'Beitragsberechnung Unfallversicherung',
      kind: 'text',
      highlights: [],
      summary: [
        'Der Beitrag richtet sich nach der Gefahrengruppe (Beruf) und den Summen je Leistungsart.',
        'Leistungsarten: Invalidität (mit Progression), Tod, Unfallrente, Tagegeld, Krankenhaustagegeld, Soforthilfe, kosmetische OP.',
        'Bei 3 Jahren Laufzeit gibt es einen Dauernachlass (Mitschrift: 10 %), dann kommt die Versicherungsteuer dazu.',
        'Such- und Bergungskosten bis 25.000 € sind bei Proximus beitragsfrei.',
      ],
      text: `Wovon hängt der Beitrag in der Unfallversicherung ab?
Gefahrengruppe nach Beruf (z. B. Bürojob günstig, Tierpfleger teurer), Alter (Kinder eigener Tarif), versicherte Summen je Leistungsart, Laufzeit und Zahlweise.

Welche Leistungsarten kann man versichern?
Invaliditätsleistung (mit Progression), Todesfallleistung, Unfallrente, Tagegeld, Krankenhaustagegeld, Soforthilfe, kosmetische Operationen.

Wie rechnet man den Beitrag aus?
Je Leistungsart: Summe × Beitragssatz der Gefahrengruppe aus dem Tarif
Alles addieren
Nachlass für 3 Jahre Laufzeit abziehen (Mitschrift: 10 % Dauernachlass)
Zuschlag für unterjährige Zahlweise
Versicherungsteuer dazurechnen

Welche Kosten sind bei Proximus beitragsfrei mitversichert?
Such-, Bergungs- und Rettungskosten bis 25.000 €.

Was bedeutet Progression, z. B. U350?
Bei voller Invalidität wird ein Vielfaches der Grundsumme gezahlt (350 %). Bei geringer Invalidität bleibt es bei der normalen Leistung.

Gefahrengruppe: Einstufung nach dem Unfallrisiko des Berufs`,
    },
  ],
};

// ---------- Mitschrift Sila (SA) aus Fächer\KGP und Fächer\BGP, 02.12.2026 ----------
// Silas Unterlagen haben die Lösungen aus dem Unterricht. Was nur sie notiert hat, steht hier.

export const KGP_SILA = {
  subject: 'KGP – Kaufmännische Geschäftsprozesse',
  testTitle: UNTERLAGEN_TITEL,
  docs: [
    {
      name: 'Übungen mit Lösungen aus dem Unterricht (Mitschrift Sila)',
      kind: 'text',
      highlights: [],
      summary: [
        'Merkhilfe Bilanz: Aktiva = Soll links, Passiva = Haben rechts. Beim Aktivkonto steht der Anfangsbestand im Soll, beim Passivkonto im Haben.',
        'Erfolgskonten: Aufwand im Soll, Ertrag im Haben. Abschluss über GuV, Gewinn landet im Haben des Eigenkapitals.',
        'Storno, z. B. zurückgezahlte Provision: die ursprüngliche Buchung einfach umdrehen.',
        'Lösungen stammen vom Beamer (Unterricht 28.10.) und aus Silas Heft.',
      ],
      text: `Merksatz Soll und Haben in der Bilanz?
Aktiva links = Soll, Passiva rechts = Haben.
Aktivkonto: Anfangsbestand und Mehrung im Soll, Minderung im Haben.
Passivkonto: Anfangsbestand und Mehrung im Haben, Minderung im Soll.

Übung Doppelte Buchführung (TEUR): Wie sieht die Schlussbilanz nach den 7 Geschäftsfällen aus?
Aktiva: Kfz 115, BGA 100, Forderungen Direktion 45, Kasse 8, Bank 24 = 292
Passiva: EK 25, Darlehen 174, Verbindlichkeiten Untervertreter 78, Sonstige Verbindlichkeiten 15 = 292

Wertveränderungen in der Bilanz: Wie hoch ist die Bilanzsumme nach den Fällen A bis D (vorher 600 TEUR)?
625 TEUR. Grundstücke 250, Kfz 150, BGA 80, Forderungen Direktion 60, Kasse 5, Bank 80.
EK 100, Hypothekendarlehen 50, Darlehen 430, Verbindlichkeiten UV 45.

Direktion überweist ausstehende Provisionen 10 TEUR. Welche Bilanzänderung?
Aktivtausch (Bank +10, Forderungen Direktion –10)

Darlehen der Direktion 150 TEUR, damit wird die Hypothek getilgt. Welche Bilanzänderung?
Passivtausch (Darlehen +150, Hypothekendarlehen –150). Tilgen heißt zurückzahlen.

Darlehen bei der Bank 30 TEUR zum Kauf eines Kfz. Welche Bilanzänderung?
Aktiv-Passiv-Mehrung (Kfz +30, Darlehen +30)

Barzahlung von Provisionen an den Untervertreter 5 TEUR. Welche Bilanzänderung?
Aktiv-Passiv-Minderung (Kasse –5, Verbindlichkeiten UV –5)

Erfolgskonten-Beispiel: Provisionsertrag 2.000 auf die Bank, Miete 1.500 abgebucht. Was steht im GuV-Konto?
Soll: Mietaufwand 1.500 und Gewinn 500. Haben: Provisionsertrag 2.000.
Der Gewinn 500 geht ins Haben des Eigenkapitals.

Buch S. 377 Nr. 1a: Barkauf von Büromaterial 130 €. Ändert sich das Eigenkapital?
Ja, Minderung (Aufwand).

Buch S. 377 Nr. 1b: Direktion überweist Abschlussprovision 750 €. Ändert sich das Eigenkapital?
Ja, Mehrung (Ertrag).

Buch S. 377 Nr. 1c: Untervertreter bekommt seine Provision 380 € bar. Ändert sich das Eigenkapital?
Ja, Minderung (Provisionsaufwand).

Buch S. 377 Nr. 1d: Bank bucht Energiepauschale 460 € ab. Ändert sich das Eigenkapital?
Ja, Minderung (Aufwand).

Buch S. 377 Nr. 1e: Barverkauf eines Schreibtisches zum Buchwert 100 €. Ändert sich das Eigenkapital?
Nein, keine Änderung. Kasse rauf, BGA runter (Aktivtausch).

Buch S. 377 Nr. 1f: Kfz-Steuer 240 € wird vom Bankkonto eingezogen. Ändert sich das Eigenkapital?
Ja, Minderung (Steueraufwand).

Buch S. 377 Nr. 2a: Bonifikation der Direktion 1.500 €. Buchungssatz?
Bank an Provisionsertrag 1.500

Buch S. 377 Nr. 2b: Bank schreibt Zinsen 340 € gut. Buchungssatz?
Bank an Zinsertrag 340

Buch S. 377 Nr. 2c: Überweisung der Büromiete 670 €. Buchungssatz?
Mietaufwand an Bank 670

Buch S. 377 Nr. 2d: Direktion überweist 930 € Abschlussprovision. Buchungssatz?
Bank an Provisionsertrag 930

Buch S. 377 Nr. 2e: Untervertreter bekommt 420 € Provision bar. Buchungssatz?
Provisionsaufwand an Kasse 420

Buch S. 377 Nr. 2f: Telefonkosten 180 € werden abgebucht. Buchungssatz?
Verwaltungsaufwand an Bank 180

Buch S. 377 Nr. 2g: 120 € Abschlussprovision gehen an die Direktion zurück, weil der Kunde widerrufen hat. Buchungssatz?
Provisionsertrag an Bank 120
Achtung Stornobuchung: die ursprüngliche Buchung (Bank an Provisionsertrag) umdrehen.

Was ist eine Stornobuchung?
Eine falsche oder rückgängig gemachte Buchung wird umgedreht: die Konten tauschen Soll und Haben.

Eine Rechnung wird per Bank bezahlt, ein Teil ist geschäftlich, ein Teil privat. Wie sieht der Buchungssatz aus? (Silas Lösung Buch S. 382)
Aufwandskonto (geschäftlicher Teil) und Privat (privater Teil) an Bank (Gesamtbetrag). Beispiel: Kfz-Aufwand 300, Privat 280 an Bank 580.

Ein Gegenstand der Geschäftsausstattung wird privat entnommen. Buchungssatz? (Buch S. 385)
Privat an BGA

Das Finanzamt erstattet Steuern aufs Bankkonto. Buchungssatz? (Buch S. 385)
Bank an Steueraufwand (Rückbuchung auf der Gegenseite)

In der Kasse fehlt Geld. Buchungssatz? (Buch S. 385)
Kassendifferenzaufwand an Kasse

Die Agentur bekommt einen einmaligen, ungewöhnlichen Ertrag aufs Konto. Buchungssatz? (Buch S. 385)
Bank an außerordentlichen Ertrag`,
    },
  ],
};

export const BGP_RECHTSFORMEN = {
  subject: 'BGP – Betriebswirtschaftliche Geschäftsprozesse',
  testTitle: UNTERLAGEN_TITEL,
  docs: [
    {
      name: 'Einzelunternehmen',
      kind: 'text',
      highlights: [],
      summary: [
        'Eine Person gründet und haftet allein, und zwar unbeschränkt, auch mit dem Privatvermögen.',
        'Firma mit Zusatz „eingetragener Kaufmann“ bzw. e.K., e.Kfm., e.Kfr. (§ 19 HGB).',
        'Vorteil: schnelle Entscheidungen, kein Streit, Gewinn gehört einem allein.',
        'Nachteil: Risiko allein, wenig Kapital, Überlastung.',
      ],
      text: `Wie haftet ein Einzelunternehmer?
Unbeschränkt, also mit Geschäfts- und Privatvermögen.

Welchen Zusatz braucht die Firma eines Einzelunternehmers?
„eingetragener Kaufmann“ bzw. „eingetragene Kauffrau“ oder e.K., e.Kfm., e.Kfr. (§ 19 HGB). Beispiel: Timmy Disko e.K.

Welche Firmenarten gibt es?
Personenfirma, Sachfirma, Mischfirma, Fantasiefirma, jeweils mit Rechtsformzusatz.

Nenne drei Vorteile des Einzelunternehmens?
Schnelle Entscheidungen ohne Abstimmung
Kein Streit in der Unternehmensführung
Keine Gewinnteilung

Nenne drei Nachteile des Einzelunternehmens?
Alleiniges Risiko, weil alleinige Haftung
Kapitalbeschaffung begrenzt
Gefahr der Arbeitsüberlastung

Welche Bedeutung hat das Einzelunternehmen?
Häufigste Unternehmensform, geeignet für kleine bis mittelgroße Unternehmen, große Freiheit für den Unternehmer.`,
    },
    {
      name: 'OHG: Gründung, Geschäftsführung, Vertretung',
      kind: 'text',
      highlights: [],
      summary: [
        'OHG = mindestens 2 Gesellschafter, gemeinsames Handelsgewerbe, alle haften unbeschränkt (§ 105 HGB).',
        'Innen gibt es die OHG ab dem Gesellschaftsvertrag, außen ab dem ersten Geschäft oder dem HR-Eintrag, je nachdem, was früher ist.',
        'Geschäftsführung (innen): gewöhnliche Geschäfte allein, außergewöhnliche nur mit Zustimmung aller.',
        'Vertretung (außen): jeder darf allein alle Geschäfte abschließen, zum Schutz Dritter.',
      ],
      text: `Was ist eine OHG?
Eine Gesellschaft mit mindestens 2 Gesellschaftern, die ein Handelsgewerbe unter gemeinsamer Firma betreibt. Kein Gesellschafter haftet beschränkt (§ 105 Abs. 1 HGB).

Braucht der Gesellschaftsvertrag eine bestimmte Form?
Nein, er ist formfrei, meist schriftlich. Bringt jemand ein Grundstück ein, muss ein Notar beurkunden.

Tim Bauer und Fred Hiller gründen eine OHG. Welche Firmennamen sind möglich?
Bauer & Hiller OHG, Bauer OHG, Bauer & Co. OHG, Hiba OHG, Versicherungsagentur Bauer & Hiller OHG. Wichtig ist der Zusatz OHG (§ 19 HGB).

Ab wann gibt es die OHG im Innenverhältnis?
Ab Abschluss des Gesellschaftsvertrags.

Ab wann gibt es die OHG im Außenverhältnis?
Mit dem ersten Geschäft oder dem Eintrag ins Handelsregister, je nachdem, was früher kommt (§ 123 HGB alt). Spätestens mit dem HR-Eintrag.

Fred Hiller kauft vor dem HR-Eintrag einen BMW für die OHG. Geht das?
Ja. Mit dem ersten Geschäft existiert die OHG nach außen schon. Der Eintrag ist nur deklaratorisch.

Was heißt deklaratorisch?
Der Eintrag bestätigt nur, was rechtlich schon gilt. Gegenüber Dritten wirkt er aber erst ab Eintragung bzw. Bekanntmachung (§ 15 HGB).

Vertrag 20. März, erstes Geschäft 23. März, HR-Eintrag 3. April. Ab wann existiert die OHG innen und außen?
Innen ab 20.03. (Gesellschaftsvertrag), außen ab 23.03. (Aufnahme der Geschäfte, vor dem Eintrag).

Was ist der Unterschied zwischen Geschäftsführung und Vertretung?
Geschäftsführung = Innenverhältnis, also was ein Gesellschafter gegenüber den anderen darf.
Vertretung = Außenverhältnis, also Verträge mit Dritten.

Wer ist zur Geschäftsführung berechtigt?
Alle Gesellschafter sind berechtigt und verpflichtet (§ 114 HGB alt).

Was gilt bei gewöhnlichen Geschäften?
Jeder Gesellschafter darf allein handeln = Einzelgeschäftsführungsbefugnis (§ 116 Abs. 1 HGB alt).

Was gilt bei außergewöhnlichen Geschäften?
Alle Gesellschafter müssen zustimmen = Gesamtgeschäftsführungsbefugnis (§ 116 Abs. 2 HGB alt).

Wie weit geht die Vertretungsmacht?
Jeder Gesellschafter darf allein gewöhnliche und außergewöhnliche Geschäfte abschließen (§ 126 Abs. 1 HGB alt). Zweck: Schutz der Dritten.

Wie kann man die Vertretungsmacht begrenzen?
Ausschluss eines Gesellschafters von der Vertretung
Gesamtvertretung (alle nur gemeinsam)
Gemeinschaftliche Vertretung mit einem Prokuristen (unechte Gesamtvertretung)
Das muss ins Handelsregister eingetragen werden.

Gesellschafter A darf laut Vertrag nicht über 10.000 € einkaufen. Gilt das gegenüber dem Lieferanten?
Nein. Eine Beschränkung des Umfangs der Vertretungsmacht ist Dritten gegenüber unwirksam.

Fall Delikatessen: Müller bestellt allein Rotwein und Kekse. Ist das wirksam?
Ja. Gewöhnliches Geschäft dieser Branche, jeder Gesellschafter hat Einzelgeschäftsführungs- und Vertretungsbefugnis.

Müller schließt allein ein Darlehen über 150.000 € zu 16 % ab. Hätte sie fragen müssen?
Ja. Das ist ein außergewöhnliches Geschäft (§ 116 Abs. 2 HGB alt), alle müssen zustimmen.

Ist der Darlehensvertrag trotzdem zustande gekommen?
Ja. Die Vertretungsmacht reicht weiter als die Geschäftsführung, Vertragspartner ist die OHG. Müller ist aber den anderen gegenüber schadenersatzpflichtig.

Darf Mert in einer Bürobedarfs-OHG allein übliche Handelsware bestellen?
Ja. Gewöhnliches Geschäft, der Vertrag regelt nichts anderes und niemand widerspricht. (selbst gelöst, im Unterricht abgleichen)

Achtung Paragraphen: Welche Nummern gelten?
Das Arbeitsblatt nutzt das alte HGB (§§ 114, 116, 125, 126, 128). Die Übung „Rechtsstand 2026“ nutzt die neuen Nummern seit 2024, z. B. § 126 HGB für die Haftung. Im Unterricht klären, welche im Test verlangt werden.`,
    },
    {
      name: 'OHG: Haftung und Gewinnverteilung',
      kind: 'text',
      highlights: [],
      summary: [
        'Haftung: unbeschränkt, unmittelbar (direkt) und gesamtschuldnerisch (solidarisch).',
        'Der Gläubiger kann sich frei aussuchen, ob er von der OHG oder von einem Gesellschafter alles verlangt.',
        'Gewinn heute: zuerst vereinbarte Beteiligung, sonst Verhältnis der Beitragswerte, sonst nach Köpfen.',
        'Die alte 4-%-Regel gilt nicht mehr.',
      ],
      text: `Wie haften OHG-Gesellschafter?
Unbeschränkt: mit Geschäfts- und Privatvermögen
Unmittelbar (direkt): der Gläubiger kann direkt zum Gesellschafter oder zur OHG
Gesamtschuldnerisch (solidarisch): jeder haftet für alle Schulden, danach Ausgleichsanspruch gegen die anderen

Der spanische Großhändler verlangt die 30.000 € von Bremer. Kann Bremer verweigern?
Nein. Jeder Gesellschafter haftet unbeschränkt, unmittelbar und gesamtschuldnerisch, Bremer muss den vollen Betrag zahlen. Er kann danach Ausgleich von der OHG bzw. Müller verlangen. Die interne 20.000-€-Grenze gilt gegenüber Dritten nicht.

Nora sagt: „Ich hafte höchstens mit meiner Einlage.“ Darf der Lieferant 18.000 € von ihr verlangen?
Ja. Als OHG-Gesellschafterin haftet sie persönlich und unbeschränkt, auch privat. Der Gläubiger bekommt das Geld aber insgesamt nur einmal.

Wie wird der Gewinn einer OHG heute verteilt, wenn nichts geregelt ist?
1. Vereinbarte Beteiligungsverhältnisse
2. Sonst Verhältnis der vereinbarten Beitragswerte
3. Fehlt auch das: zu gleichen Teilen (nach Köpfen)
Die frühere 4-%-Regel gilt nicht mehr.

Gewinn 167.000 €, Kapital Bremer 300.000, Müller 350.000, Flieder 450.000. Wie viel bekommt jeder?
Verteilung im Verhältnis der Kapitalanteile (3/11, 7/22, 9/22):
Bremer 45.545,45 €, Müller 53.136,36 €, Flieder 68.318,18 €

Privatentnahmen 23.000 (Bremer), 41.000 (Müller), 11.000 (Flieder). Endkapital?
Bremer 322.545,45 €, Müller 362.136,36 €, Flieder 507.318,18 €, zusammen 1.192.000 €

Wie hoch ist die Selbstfinanzierung der OHG in diesem Jahr?
Gewinn minus Entnahmen: 167.000 – 75.000 = 92.000 € bleiben im Unternehmen. (selbst gelöst, im Unterricht abgleichen)

Gewinn 50.000 €, Beitragswerte Leila 60.000, Mert 30.000, Nora 10.000, sonst nichts vereinbart. Verteilung?
Leila 60 % = 30.000 €, Mert 30 % = 15.000 €, Nora 10 % = 5.000 € (selbst gelöst, im Unterricht abgleichen)

Gleicher Gewinn, aber vereinbart sind 50 / 30 / 20 %. Verteilung?
Leila 25.000 €, Mert 15.000 €, Nora 10.000 € (selbst gelöst, im Unterricht abgleichen)

Drei Gesellschafter, 27.000 € Gewinn, gar nichts vereinbart. Wie viel bekommt jeder?
Nach Köpfen: je 9.000 € (selbst gelöst, im Unterricht abgleichen)

Wann wird eine OHG aufgelöst?
Zeitablauf, Beschluss der Gesellschafter, Insolvenz, gerichtliche Entscheidung.`,
    },
  ],
};
