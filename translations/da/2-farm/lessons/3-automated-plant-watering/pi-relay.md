# Styr et relæ – Raspberry Pi

I denne del af lektionen føjer du et relæ til din Raspberry Pi ud over jordfugtighedssensoren og styrer det ud fra jordens fugtighedsniveau.

## Hardware

Raspberry Pi'en skal bruge et relæ.

Det relæ, du skal bruge, er et [Grove-relæ](https://www.seeedstudio.com/Grove-Relay.html), et normalt åbent relæ (hvilket betyder, at udgangskredsløbet er åbent eller afbrudt, når der ikke sendes et signal til relæet) der kan håndtere udgangskredsløb på op til 250 V og 10 A.

Dette er en digital aktuator, så den tilsluttes en digital ben på Grove Base Hat.

### Tilslut relæet

Grove-relæet kan tilsluttes Raspberry Pi'en.

#### Opgave

Tilslut relæet.

![Et Grove-relæ](../../../../../translated_images/da/grove-relay.d426958ca210fbd0.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på relæet. Det kan kun sættes i på én måde.

1. Sluk Raspberry Pi'en, og tilslut den anden ende af Grove-kablet til det digitale stik mærket **D5** på Grove Base Hat, der er tilsluttet Pi'en. Dette stik er det næstlængst til venstre på rækken af stik ved siden af GPIO-benene. Lad jordfugtighedssensoren være tilsluttet **A0** stikket.

![Grove-relæet tilsluttet D5-stikket og jordfugtighedssensoren tilsluttet A0-stikket](../../../../../translated_images/da/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Sæt jordfugtighedssensoren i jorden, hvis du ikke allerede gjorde det i den foregående lektion.

## Programmer relæet

Nu kan Raspberry Pi'en programmeres til at bruge det tilsluttede relæ.

### Opgave

Programmer enheden.

1. Tænd for Pi'en, og vent på, at den starter

1. Åbn `soil-moisture-sensor` projektet fra den foregående lektion i VS Code, hvis det ikke allerede er åbent. Du skal føje mere til dette projekt.

1. Føj følgende kode til `app.py` filen under de eksisterende importer:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Denne sætning importerer `GroveRelay` fra Grove Python-bibliotekerne for at styre Grove-relæet.

1. Føj følgende kode til under erklæringen af `ADC` klassen for at oprette en `GroveRelay` instans:

    ```python
    relay = GroveRelay(5)
    ```

    Dette opretter et relæ ved hjælp af ben **D5**, det digitale ben, du tilsluttede relæet til.

1. For at teste, om relæet fungerer, skal du føje følgende til `while True:` løkken:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden tænder relæet, venter 0,5 sekunder og slukker derefter relæet.

1. Kør Python-appen. Relæet tænder og slukker hvert 10. sekund med en forsinkelse på et halvt sekund mellem tænding og slukning. Du kan høre relæet klikke, når det tænder, og derefter klikke, når det slukker. En LED på Grove-kortet lyser, når relæet er tændt, og slukker, når relæet er slukket.

    ![Relæet tænder og slukker](../../../../../images/relay-turn-on-off.gif)

## Styr relæet ud fra jordfugtigheden

Nu hvor relæet fungerer, kan det styres som reaktion på målinger af jordfugtigheden.

### Opgave

Styr relæet.

1. Slet de 3 kodelinjer, du tilføjede for at teste relæet. Erstat dem med følgende kode:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Denne kode kontrollerer jordfugtighedsniveauet fra jordfugtighedssensoren. Hvis det er over 450, tænder den relæet, og den slukker det, når niveauet kommer under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kør Python-appen. Du vil se relæet tænde eller slukke afhængigt af jordens fugtighedsniveau. Prøv i tør jord, og tilføj derefter vand.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du kan finde denne kode i [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) mappen.

😀 Dit program, hvor jordfugtighedssensoren styrer et relæ, fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->