---
layout: guide
lang: en
title: How to map 4 Stems to the pads of a DDJ-FLX4 in Rekordbox
seo_title: "DDJ-FLX4: Map 4 Stems in Rekordbox (Free Mapping)"
description: "Control vocals, instruments, bass and drums with the DDJ-FLX4's pads. Free Rekordbox MIDI mapping to download, plus step-by-step DIY instructions."
lead: The DDJ-FLX4 has no stem buttons. With this free mapping, its SAMPLER pads switch vocals, instruments, bass and drums on and off.
tested: Made with Rekordbox 7.3.0 (Windows)
permalink: /en/dj-resources/ddj-flx4-4-stems-rekordbox/
alt_url: /ressourcen-fuer-djs/ddj-flx4-4-stems-rekordbox/
published_on: 2026-12-20
updated: 2026-12-20
share_image: /assets/img/guides/ddj-flx4-4-stems-share.jpg
card_image: /assets/img/guides/ddj-flx4-4-stems-controller-800.webp
card_tags: ["Mapping download", "Step by step", "Rekordbox 7.3"]
image_alt: DDJ-FLX4 with Rekordbox's four stem colours on the left deck's pads
---

<figure class="shot shot--product">
<img src="{{ '/assets/img/guides/ddj-flx4-4-stems-deck1.webp' | relative_url }}" srcset="{{ '/assets/img/guides/ddj-flx4-4-stems-deck1-800.webp' | relative_url }} 800w, {{ '/assets/img/guides/ddj-flx4-4-stems-deck1.webp' | relative_url }} 1600w" sizes="(min-width: 56rem) 51rem, 92vw" alt="Left deck of the DDJ-FLX4 from above. The SAMPLER button reads STEMS. The top pads read VOCAL FX, INST FX, BASS FX and DRUMS FX, the bottom pads VOCAL, INST, BASS and DRUMS, in Rekordbox colours" width="1600" height="1508" fetchpriority="high">
<figcaption>The DDJ-FLX4 with our mapping: the stem buttons from Rekordbox are drawn onto the left deck's pads, and the SAMPLER button becomes STEMS. Photo: Pioneer DJ</figcaption>
</figure>

## What the pads do {#pads}

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-pads-detail.webp" w=900 h=560 alt="Close-up of the pads: the SAMPLER button is labelled STEMS, top row VOCAL FX, INST FX, BASS FX, DRUMS FX, bottom row VOCAL, INST, BASS, DRUMS" caption="Top row: stem effects. Bottom row: stems on and off. The colours match Rekordbox." %}

Press **SAMPLER** on a deck, then:

| Stem | On/off, separately for each deck | Effects only on this stem, shared by both decks |
|---|---|---|
| **Vocal** | Pad 5 | Pad 1, left deck |
| **Inst** | Pad 6 | Pad 2, left deck |
| **Bass** | Pad 7 | Pad 3, left deck |
| **Drums** | Pad 8 | Pad 4, left deck |

All other pad modes stay as they are. The trade-off: these pads no longer play samples.

## Before you start {#prepare}

You need a DDJ-FLX4 connected by USB and Rekordbox **7.2.8 or newer**, the first version with 4 Stems. Mapping uses Rekordbox's MIDI LEARN feature. It is included in paid plans from Core upwards, and the DDJ-FLX4 also [unlocks it](https://rekordbox.com/en/support/hardware-unlock/) while it is connected.

<div class="steps" markdown="1">

### Switch on 4 Stems

Open **File > Preferences > Extensions > STEMS**. Switch on **Enable the STEMS Function** and choose **4 Stems (VOCAL, INST, BASS, DRUMS)** under **STEMS mode**.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-settings.webp" w=712 h=822 alt="Preferences > Extensions > STEMS: Enable the STEMS Function is on, STEMS mode is set to 4 Stems" %}

### Save your current mapping

Switch Rekordbox to PERFORMANCE mode and click **MIDI** at the top right. Choose **DDJ-FLX4**, click **EXPORT** and save the file. This is your way back.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-export.webp" w=1002 h=632 alt="The MIDI setting window for the DDJ-FLX4, with EXPORT highlighted" %}

</div>

## Choose your path {#paths}

<div class="paths">
<a class="paths__card" href="#simple"><strong>Simple</strong><span>Download our mapping and import it.</span></a>
<a class="paths__card" href="#diy"><strong>DIY</strong><span>Assign the pads yourself, and choose your own layout.</span></a>
</div>

## Simple: import the mapping {#simple}

<div class="steps" markdown="1">

### Download the file

<a class="btn btn--red" href="{{ '/assets/downloads/DDJ-FLX4_4StemsMapping2026_byCocktailKollektivBerlin.csv' | relative_url }}" download>Download mapping (.csv)</a>

Don't open and save it in Excel, because that can damage the file.

### Import it

In the **MIDI setting** window, choose **DDJ-FLX4** and click **IMPORT**. Rekordbox asks whether to save the file you are currently editing. You already have your backup, so click **No**, then select the downloaded file. It replaces your current MIDI mapping, so any changes of your own are only in the backup.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-import.webp" w=1110 h=632 alt="After clicking IMPORT, Rekordbox asks whether to save; No is highlighted" %}

### Label your controller {#label}

Stick small strips of paper or coloured tape next to the pads: **stems** above SAMPLER, then **vocal, instr., bass, drums** along the bottom row. Use the same four colours for the FX pads. Removable tape leaves no residue.

### Test it

Load a track and wait for the stem analysis. Press **SAMPLER**, then pad 5: the vocals disappear and VOCAL turns grey on screen. Press it again to bring them back.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-deck.webp" w=960 h=260 alt="Deck 1 in Rekordbox: VOCAL is grey and muted, INST, BASS and DRUMS are on" %}

</div>

## DIY: map the pads yourself {#diy}

<div class="steps" markdown="1">

### Open the MIDI settings

Click **MIDI** at the top right and choose **DDJ-FLX4**.

### Free up the pads

Out of the box, the SAMPLER pads play samples, so their codes are already taken. Open the **SAMPLER** tab and delete these rows (click the row, **DELETE**, **OK**):

- **Sampler1 Play** to **Sampler4 Play** for Deck 1
- **Sampler5 Play** to **Sampler8 Play** for Deck 1 and Deck 2

These pads won't play samples any more. Pads 1–4 on the right deck stay sampler pads.

### Add the first stem function

Click **ADD** and choose **STEMS > ActiveStem Vocal**. A new row appears at the bottom of the list, with Deck 1 and type Pad.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-add.webp" w=1002 h=632 alt="The ADD menu with STEMS and ActiveStem Vocal" %}

### Enter the code

Double-click the **MIDI IN** field of the new row, type `9734` and press Enter.

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-code.webp" w=1002 h=632 alt="New row ActiveStem Vocal with 9734 in the MIDI IN field" %}

Alternatively, select the row, switch on **LEARN**, then press **SAMPLER** and **pad 5** on the left deck. But LEARN takes the first signal that arrives. If Rekordbox shows `B000` (the tempo fader) or "This MIDI code is already assigned" instead, click **OK** and type the code.

### Repeat for all stems

For the right deck, add the same function again, set **Deck** to **2** and enter the second code:

| Function | Pad | Deck 1 | Deck 2 |
|---|---|---|---|
| ActiveStem Vocal | 5 | `9734` | `9934` |
| ActiveStem Inst | 6 | `9735` | `9935` |
| ActiveStem Bass | 7 | `9736` | `9936` |
| ActiveStem Drums | 8 | `9737` | `9937` |

### Add the stem effects

Add the four **STEMS > ActiveStem FX** functions in the same way. Their Deck shows a dash: the effect selection applies to both decks, so one code per function is enough.

| Function | Pad on the left deck | Code |
|---|---|---|
| ActiveStem FX Vocal | 1 | `9730` |
| ActiveStem FX Inst | 2 | `9731` |
| ActiveStem FX Bass | 3 | `9732` |
| ActiveStem FX Drums | 4 | `9733` |

{% include shot.html src="/assets/img/guides/ddj-flx4-4-stems-mapping.webp" w=1002 h=632 alt="The finished mapping: eight ActiveStem rows and four ActiveStem FX rows" %}

### Save your mapping

Click **EXPORT** and keep the file. Then [label your controller](#label).

</div>

## Common problems {#help}

**The pads still play samples.** Check that DDJ-FLX4 is selected in the MIDI setting window, and import the file again.

**There is no Bass button.** STEMS mode is still set to 3 Stems. Change it under Preferences > Extensions > STEMS.

**One press leaves only a single stem playing.** ACTIVE STEM Setting is on SOLO. Set it to MUTE in the same tab.

**An older 3-stem mapping doesn't do what it should.** Older files have no bass function. Use a 4-stem mapping instead.

**I want my old pads back.** Import your backup, or click **DEFAULT** in the MIDI setting window to return to the factory mapping.
