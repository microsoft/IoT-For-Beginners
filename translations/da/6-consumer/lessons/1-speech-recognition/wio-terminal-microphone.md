# Konfigurer mikrofonen og højttalerne – Wio Terminal

I denne del af lektionen tilføjer du mikrofon og højttalere til din Wio Terminal. Wio Terminal har allerede en indbygget mikrofon, som kan bruges til at optage tale.

## Hardware

Wio Terminal har allerede en indbygget mikrofon, som kan bruges til at optage lyd til talegenkendelse.

![Mikrofonen på Wio Terminal](../../../../../translated_images/da/wio-mic.3f8c843dbe8ad917.webp)

Hvis du vil tilføje en højttaler, kan du bruge [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Dette er et eksternt kort med 2 MEMS-mikrofoner samt et højttalerstik og et hovedtelefonstik.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/da/respeaker.f5d19d1c6b14ab16.webp)

Du skal tilføje enten hovedtelefoner, en højttaler med et 3,5 mm jackstik eller en højttaler med en JST-forbindelse, f.eks. en [Indkapslet monohøjttaler – 2 W, 6 ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

For at tilslutte ReSpeaker 2-Mics Pi Hat skal du bruge 40 pin-til-pin (også kaldet han-til-han) jumperkabler.

> 💁 Hvis du er fortrolig med at lodde, kan du bruge [40-bens Raspberry Pi Hat-adapterkort til Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) til at tilslutte ReSpeaker.

Du skal også bruge et SD-kort til at downloade og afspille lyd. Wio Terminal understøtter kun SD-kort på op til 16 GB, og de skal være formateret som FAT32 eller exFAT.

### Opgave – tilslut ReSpeaker Pi Hat

1. Sluk Wio Terminal, og tilslut ReSpeaker 2-Mics Pi Hat til Wio Terminal ved hjælp af jumperkablerne og GPIO-stikkene på bagsiden af Wio Terminal:

    Benene skal tilsluttes på denne måde:

    ![Et diagram over benene](../../../../../translated_images/da/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Placer ReSpeaker og Wio Terminal med GPIO-stikkene vendt opad og i venstre side.

1. Begynd ved stikket øverst til venstre på ReSpeakers GPIO-stik. Tilslut et pin-til-pin-jumperkabel fra stikket øverst til venstre på ReSpeaker til stikket øverst til venstre på Wio Terminal.

1. Gentag dette hele vejen ned langs GPIO-stikkene i venstre side. Sørg for, at benene sidder godt fast.

    ![En ReSpeaker, hvor benene i venstre side er forbundet til benene i venstre side på Wio Terminal](../../../../../translated_images/da/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![En ReSpeaker, hvor benene i venstre side er forbundet til benene i venstre side på Wio Terminal](../../../../../translated_images/da/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Hvis dine jumperkabler er samlet i bånd, skal du holde dem samlet – så er det nemmere at sikre, at du har tilsluttet alle kablerne i den rigtige rækkefølge.

1. Gentag processen med GPIO-stikkene i højre side på ReSpeaker og Wio Terminal. Disse kabler skal føres uden om de kabler, der allerede sidder på plads.

    ![En ReSpeaker, hvor benene i højre side er forbundet til benene i højre side på Wio Terminal](../../../../../translated_images/da/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![En ReSpeaker, hvor benene i højre side er forbundet til benene i højre side på Wio Terminal](../../../../../translated_images/da/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Hvis dine jumperkabler er samlet i bånd, skal du dele dem i to bånd. Før et bånd på hver side af de eksisterende kabler.

    > 💁 Du kan bruge tape til at holde benene samlet i en blok, så de ikke falder ud, mens du tilslutter dem alle.
    >
    > ![Benene fastgjort med tape](../../../../../translated_images/da/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Du skal tilslutte en højttaler.

    * Hvis du bruger en højttaler med et JST-kabel, skal du tilslutte det til JST-porten på ReSpeaker.

      ![En højttaler tilsluttet ReSpeaker med et JST-kabel](../../../../../translated_images/da/respeaker-jst-speaker.a441d177809df945.webp)

    * Hvis du bruger en højttaler med et 3,5 mm jackstik eller hovedtelefoner, skal du sætte dem i 3,5 mm jackstikket.

      ![En højttaler tilsluttet ReSpeaker via 3,5 mm jackstikket](../../../../../translated_images/da/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Opgave – klargør SD-kortet

1. Tilslut SD-kortet til din computer. Brug en ekstern kortlæser, hvis computeren ikke har et SD-kortslot.

1. Formater SD-kortet med det relevante værktøj på din computer, og sørg for at bruge filsystemet FAT32 eller exFAT

1. Sæt SD-kortet i SD-kortstikket i venstre side af Wio Terminal, lige under tænd/sluk-knappen. Sørg for, at kortet er skubbet helt ind og klikker på plads – du skal muligvis bruge et tyndt værktøj eller et andet SD-kort til at skubbe det helt ind.

    ![Indsættelse af SD-kortet i SD-kortstikket under tænd/sluk-knappen](../../../../../translated_images/da/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 For at skubbe SD-kortet ud skal du trykke det lidt ind, hvorefter det skubbes ud. Du skal bruge et tyndt værktøj til dette, f.eks. en flad skruetrækker eller et andet SD-kort.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->