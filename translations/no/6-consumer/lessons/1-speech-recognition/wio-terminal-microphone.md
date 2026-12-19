# Konfigurer mikrofonen og høyttalerne dine – Wio Terminal

I denne delen av leksjonen skal du koble høyttalere til Wio Terminal. Wio Terminal har allerede en innebygd mikrofon, som kan brukes til å ta opp tale.

## Maskinvare

Wio Terminal har allerede en innebygd mikrofon, som kan brukes til å ta opp lyd for talegjenkjenning.

![Mikrofonen på Wio Terminal](../../../../../translated_images/no/wio-mic.3f8c843dbe8ad917.webp)

For å koble til en høyttaler kan du bruke [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Dette er et eksternt kort med to MEMS-mikrofoner, samt en høyttalertilkobling og en hodetelefonkontakt.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/no/respeaker.f5d19d1c6b14ab16.webp)

Du trenger enten hodetelefoner, en høyttaler med 3,5 mm-plugg eller en høyttaler med JST-tilkobling, for eksempel [Mono Enclosed Speaker – 2 W, 6 ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

For å koble til ReSpeaker 2-Mics Pi Hat trenger du 40 hann-til-hann- (også kalt hann-til-hann-) jumperkabler.

> 💁 Hvis du er komfortabel med å lodde, kan du bruke [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) til å koble til ReSpeaker.

Du trenger også et SD-kort for å laste ned og spille av lyd. Wio Terminal støtter bare SD-kort på opptil 16 GB, og disse må være formatert med filsystemet FAT32 eller exFAT.

### Oppgave – koble til ReSpeaker Pi Hat

1. Slå av Wio Terminal, og koble ReSpeaker 2-Mics Pi Hat til Wio Terminal ved hjelp av jumperkablene og GPIO-kontaktene på baksiden av Wio Terminal:

    Pinnene må kobles til på denne måten:

    ![Et diagram over pinnene](../../../../../translated_images/no/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Plasser ReSpeaker og Wio Terminal med GPIO-kontaktene vendt opp og på venstre side.

1. Begynn med kontakten øverst til venstre på GPIO-kontakten på ReSpeaker. Koble en hann-til-hann-jumperkabel fra kontakten øverst til venstre på ReSpeaker til kontakten øverst til venstre på Wio Terminal.

1. Gjenta dette helt ned langs GPIO-kontaktene på venstre side. Kontroller at pinnene sitter godt fast.

    ![En ReSpeaker med pinnene på venstre side koblet til pinnene på venstre side av Wio Terminal](../../../../../translated_images/no/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![En ReSpeaker med pinnene på venstre side koblet til pinnene på venstre side av Wio Terminal](../../../../../translated_images/no/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Hvis jumperkablene dine er samlet i bånd, må du holde dem samlet – da blir det enklere å kontrollere at du har koblet til alle kablene i riktig rekkefølge.

1. Gjenta prosessen med GPIO-kontaktene på høyre side av ReSpeaker og Wio Terminal. Disse kablene må føres rundt kablene som allerede er på plass.

    ![En ReSpeaker med pinnene på høyre side koblet til pinnene på høyre side av Wio Terminal](../../../../../translated_images/no/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![En ReSpeaker med pinnene på høyre side koblet til pinnene på høyre side av Wio Terminal](../../../../../translated_images/no/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Hvis jumperkablene dine er samlet i bånd, deler du dem i to bånd. Før ett bånd på hver side av de eksisterende kablene.

    > 💁 Du kan bruke teip til å holde pinnene samlet i en blokk, slik at ingen faller ut mens du kobler dem til.
    >
    > ![Pinnene festet med teip](../../../../../translated_images/no/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Du må koble til en høyttaler.

    * Hvis du bruker en høyttaler med en JST-kabel, kobler du den til JST-porten på ReSpeaker.

      ![En høyttaler koblet til ReSpeaker med en JST-kabel](../../../../../translated_images/no/respeaker-jst-speaker.a441d177809df945.webp)

    * Hvis du bruker en høyttaler med 3,5 mm-plugg eller hodetelefoner, setter du dem inn i 3,5 mm-kontakten.

      ![En høyttaler koblet til ReSpeaker via 3,5 mm-kontakten](../../../../../translated_images/no/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Oppgave – klargjør SD-kortet

1. Koble SD-kortet til datamaskinen. Bruk en ekstern kortleser hvis datamaskinen ikke har et SD-kortspor.

1. Formater SD-kortet med det aktuelle verktøyet på datamaskinen, og pass på at du bruker filsystemet FAT32 eller exFAT.

1. Sett SD-kortet inn i SD-kortsporet på venstre side av Wio Terminal, rett under av/på-knappen. Pass på at kortet skyves helt inn til det klikker på plass. Du må kanskje bruke et tynt verktøy eller et annet SD-kort for å skyve det helt inn.

    ![Sette SD-kortet inn i SD-kortsporet under av/på-bryteren](../../../../../translated_images/no/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 For å løse ut SD-kortet må du trykke det litt inn, så spretter det ut. Du trenger et tynt verktøy til dette, for eksempel en flat skrutrekker eller et annet SD-kort.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->