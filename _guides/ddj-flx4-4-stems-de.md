---
layout: guide
lang: de
title: 4 Stems auf die Pads des DDJ-FLX4 legen (Rekordbox)
seo_title: "DDJ-FLX4: 4 Stems in Rekordbox mappen (gratis Mapping)"
description: "Gesang, Instrumente, Bass und Drums mit den Pads des DDJ-FLX4 steuern: kostenloses Rekordbox-MIDI-Mapping zum Download und Anleitung zum Selbermachen."
lead: Der DDJ-FLX4 hat keine Stem-Tasten. Mit diesem kostenlosen Mapping schalten die SAMPLER-Pads Gesang, Instrumente, Bass und Drums an und aus.
tested: Erstellt mit Rekordbox 7.3.0 (Windows)
permalink: /ressourcen-fuer-djs/ddj-flx4-4-stems-rekordbox/
alt_url: /en/dj-resources/ddj-flx4-4-stems-rekordbox/
published_on: 2026-12-20
updated: 2026-12-20
share_image: /assets/img/guides/ddj-flx4-4-stems-share.jpg
card_image: /assets/img/guides/ddj-flx4-4-stems-controller-800.webp
card_tags: ["Mapping zum Download", "Schritt für Schritt", "Rekordbox 7.3"]
image_alt: DDJ-FLX4 mit den vier Stem-Farben von Rekordbox auf den Pads des linken Decks
---

<figure class="shot shot--product">
<img src="{{ '/assets/img/guides/ddj-flx4-4-stems-deck1.webp' | relative_url }}" srcset="{{ '/assets/img/guides/ddj-flx4-4-stems-deck1-800.webp' | relative_url }} 800w, {{ '/assets/img/guides/ddj-flx4-4-stems-deck1.webp' | relative_url }} 1600w" sizes="(min-width: 56rem) 51rem, 92vw" alt="Linkes Deck des DDJ-FLX4 von oben. Auf der SAMPLER-Taste steht STEMS. Die oberen Pads tragen VOCAL FX, INST FX, BASS FX und DRUMS FX, die unteren VOCAL, INST, BASS und DRUMS, in den Farben von Rekordbox" width="1600" height="1508" fetchpriority="high">
<figcaption>Der DDJ-FLX4 mit unserem Mapping: Die Stem-Tasten aus Rekordbox sind auf die Pads des linken Decks gezeichnet, die SAMPLER-Taste heißt jetzt STEMS. Foto: Pioneer DJ</figcaption>
</figure>

## Was die Pads machen {#pads}

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-pads-detail.webp" w=900 h=560 alt="Nahaufnahme der Pads: Die SAMPLER-Taste ist mit STEMS beschriftet, obere Reihe VOCAL FX, INST FX, BASS FX, DRUMS FX, untere Reihe VOCAL, INST, BASS, DRUMS" caption="Obere Reihe: Stem-Effekte. Untere Reihe: Stems an und aus. Die Farben sind dieselben wie in Rekordbox." %}

Drück auf einem Deck **SAMPLER**, dann gilt:

| Stem | An/aus, für jedes Deck getrennt | Effekte nur auf diesem Stem, gemeinsam für beide Decks |
|---|---|---|
| **Vocal** | Pad 5 | Pad 1, linkes Deck |
| **Inst** | Pad 6 | Pad 2, linkes Deck |
| **Bass** | Pad 7 | Pad 3, linkes Deck |
| **Drums** | Pad 8 | Pad 4, linkes Deck |

Alle anderen Pad-Modi bleiben, wie sie sind. Der Haken: Diese Pads spielen keine Samples mehr ab.

## Vorbereitung {#prepare}

Du brauchst einen per USB angeschlossenen DDJ-FLX4 und Rekordbox **ab Version 7.2.8**, der ersten mit 4 Stems. Das Mapping nutzt die Funktion MIDI LEARN. Sie ist in den Bezahl-Abos ab Core enthalten, und auch der DDJ-FLX4 [schaltet sie frei](https://rekordbox.com/de/support/hardware-unlock/), solange er angeschlossen ist.

<div class="steps" markdown="1">

### 4 Stems einschalten

Öffne **Datei > Voreinstellungen > Erweiterungen > STEMS**. Schalte **STEMS-Funktion aktivieren** ein und wähl unter **STEMS mode** die Option **4 Stems (VOCAL, INST, BASS, DRUMS)**.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-settings-de.webp" w=712 h=822 alt="Voreinstellungen > Erweiterungen > STEMS: STEMS-Funktion aktivieren ist an, STEMS mode steht auf 4 Stems" %}

### Aktuelles Mapping sichern

Wechsle in den PERFORMANCE-Modus und klick oben rechts auf **MIDI**. Wähl **DDJ-FLX4**, klick auf **EXPORT** und speicher die Datei. Damit kommst du jederzeit zurück.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-export-de.webp" w=1002 h=632 alt="Das Fenster MIDI-Einstellung mit dem DDJ-FLX4, EXPORT ist markiert" %}

</div>

## Wähl deinen Weg {#paths}

<div class="paths">
<a class="paths__card" href="#simple"><strong>Einfach</strong><span>Lade unser Mapping herunter und importier es.</span></a>
<a class="paths__card" href="#diy"><strong>Selbermachen</strong><span>Beleg die Pads selbst, auch mit eigener Anordnung.</span></a>
</div>

## Einfach: Mapping importieren {#simple}

<div class="steps" markdown="1">

### Datei herunterladen

<a class="btn btn--red" href="{{ '/assets/downloads/DDJ-FLX4_4StemsMapping2026_byCocktailKollektivBerlin.csv' | relative_url }}" download>Mapping laden (.csv)</a>

Öffne und speicher sie nicht in Excel, das kann die Datei beschädigen.

### Importieren

Wähl im Fenster **MIDI-Einstellung** den **DDJ-FLX4** und klick auf **IMPORT**. Rekordbox fragt, ob es die gerade bearbeitete Datei speichern soll. Deine Sicherung hast du schon, also klick auf **Nein** und wähl die heruntergeladene Datei aus. Sie ersetzt dein aktuelles MIDI-Mapping, eigene Änderungen stecken danach nur noch in deiner Sicherung.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-import-de.webp" w=1110 h=632 alt="Nach einem Klick auf IMPORT fragt Rekordbox, ob es die bearbeitete Datei speichern soll; Nein ist markiert" %}

### Controller beschriften {#label}

Kleb kleine Papierstreifen oder farbiges Klebeband neben die Pads: **stems** über SAMPLER, dann **vocal, instr., bass, drums** an die untere Reihe. Nimm für die FX-Pads dieselben vier Farben. Ablösbares Klebeband hinterlässt keine Reste.

### Ausprobieren

Lade einen Track und warte die Stem-Analyse ab. Drück **SAMPLER**, dann Pad 5: Der Gesang verschwindet und VOCAL wird am Bildschirm grau. Nochmal drücken holt ihn zurück.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-deck.webp" w=960 h=260 alt="Deck 1 in Rekordbox: VOCAL ist grau und damit stumm, INST, BASS und DRUMS sind an" %}

</div>

## Selbermachen: Pads von Hand belegen {#diy}

<div class="steps" markdown="1">

### MIDI-Einstellungen öffnen

Klick oben rechts auf **MIDI** und wähl **DDJ-FLX4**.

### Pads freimachen

Ab Werk spielen die SAMPLER-Pads Samples ab, ihre Codes sind also schon vergeben. Öffne den Reiter **SAMPLER** und lösche diese Zeilen (Zeile anklicken, **DELETE**, **OK**):

- **Sampler1 Play** bis **Sampler4 Play** für Deck 1
- **Sampler5 Play** bis **Sampler8 Play** für Deck 1 und Deck 2

Danach spielen diese Pads keine Samples mehr. Am rechten Deck bleiben die Pads 1–4 Sampler-Pads.

### Erste Stem-Funktion hinzufügen

Klick auf **ADD** und wähl **STEMS > ActiveStem Vocal**. Unten in der Liste erscheint eine neue Zeile mit Deck 1 und dem Typ Pad.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-add-de.webp" w=1002 h=632 alt="Das ADD-Menü mit STEMS und ActiveStem Vocal" %}

### Code eintragen

Doppelklick auf das Feld **MIDI IN** der neuen Zeile, tipp `9734` ein und drück Enter.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-code-de.webp" w=1002 h=632 alt="Neue Zeile ActiveStem Vocal, im Feld MIDI IN steht 9734" %}

Alternativ: Zeile auswählen, **LEARN** einschalten, am linken Deck **SAMPLER** und dann **Pad 5** drücken. LEARN nimmt aber das erste Signal, das ankommt. Zeigt Rekordbox stattdessen `B000` (den Tempo-Fader) oder meldet, dass der Code schon vergeben ist, klick auf **OK** und tipp den Code lieber ein.

### Für alle Stems wiederholen

Für das rechte Deck fügst du dieselbe Funktion noch einmal hinzu, stellst **Deck** auf **2** und trägst den zweiten Code ein:

| Funktion | Pad | Deck 1 | Deck 2 |
|---|---|---|---|
| ActiveStem Vocal | 5 | `9734` | `9934` |
| ActiveStem Inst | 6 | `9735` | `9935` |
| ActiveStem Bass | 7 | `9736` | `9936` |
| ActiveStem Drums | 8 | `9737` | `9937` |

### Stem-Effekte hinzufügen

Füg die vier Funktionen **STEMS > ActiveStem FX** genauso hinzu. Bei ihnen steht unter Deck ein Strich: Die Effekt-Auswahl gilt für beide Decks, deshalb reicht ein Code pro Funktion.

| Funktion | Pad am linken Deck | Code |
|---|---|---|
| ActiveStem FX Vocal | 1 | `9730` |
| ActiveStem FX Inst | 2 | `9731` |
| ActiveStem FX Bass | 3 | `9732` |
| ActiveStem FX Drums | 4 | `9733` |

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-mapping-de.webp" w=1002 h=632 alt="Das fertige Mapping: acht ActiveStem-Zeilen und vier ActiveStem-FX-Zeilen" %}

### Mapping speichern

Klick auf **EXPORT** und heb die Datei auf. Danach kannst du [den Controller beschriften](#label).

</div>

## Häufige Probleme {#help}

**Die Pads spielen weiter Samples ab.** Prüf, ob im MIDI-Einstellfenster der DDJ-FLX4 ausgewählt ist, und importier die Datei nochmal.

**Es gibt keine Bass-Taste.** STEMS mode steht noch auf 3 Stems. Ändern kannst du das unter Voreinstellungen > Erweiterungen > STEMS.

**Nach einem Druck läuft nur noch ein einzelner Stem.** ACTIVE STEM Einstellung steht auf SOLO. Stell sie im selben Tab auf MUTE.

**Ein älteres 3-Stems-Mapping macht nicht, was es soll.** Ältere Dateien haben keine Bass-Funktion. Nimm stattdessen ein Mapping für 4 Stems.

**Ich will meine alten Pads zurück.** Importier deine Sicherung oder klick im MIDI-Einstellfenster auf **DEFAULT**, um zur Werkseinstellung zurückzukehren.
