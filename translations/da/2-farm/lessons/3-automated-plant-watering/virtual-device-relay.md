# Styr et relæ – virtuel IoT-hardware

I denne del af lektionen føjer du et relæ til din virtuelle IoT-enhed ud over jordfugtighedssensoren og styrer det ud fra jordens fugtighedsniveau.

## Virtuel hardware

Den virtuelle IoT-enhed bruger et simuleret Grove-relæ. Det gør, at dette laboratorieforløb svarer til at bruge en Raspberry Pi med et fysisk Grove-relæ.

I en fysisk IoT-enhed ville relæet være et normalt åbent relæ (det vil sige, at udgangskredsløbet er åbent eller afbrudt, når der ikke sendes noget signal til relæet). Et relæ som dette kan håndtere udgangskredsløb på op til 250 V og 10 A.

### Føj relæet til CounterFit

Hvis du vil bruge et virtuelt relæ, skal du føje det til CounterFit-appen

#### Opgave

Føj relæet til CounterFit-appen.

1. Åbn `soil-moisture-sensor` projektet fra den forrige lektion i VS Code, hvis det ikke allerede er åbent. Du skal føje noget til dette projekt.

1. Sørg for, at CounterFit-webappen kører

1. Opret et relæ:

    1. I feltet *Opret aktuator* i ruden *Aktuatorer* skal du åbne rullemenuen *Aktuatortype* og vælge *Relæ*.

    1. Indstil *Pin* til *5*

    1. Vælg knappen **Tilføj** for at oprette relæet på pin 5

    ![Relæindstillingerne](../../../../../translated_images/da/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relæet oprettes og vises på listen over aktuatorer.

    ![Det oprettede relæ](../../../../../translated_images/da/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programmer relæet

Appen til jordfugtighedssensoren kan nu programmeres til at bruge det virtuelle relæ.

### Opgave

Programmer den virtuelle enhed.

1. Åbn `soil-moisture-sensor` projektet fra den forrige lektion i VS Code, hvis det ikke allerede er åbent. Du skal føje noget til dette projekt.

1. Føj følgende kode til `app.py` filen under de eksisterende importer:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Denne sætning importerer `GroveRelay` fra Grove Python-shim-bibliotekerne, så du kan kommunikere med det virtuelle Grove-relæ.

1. Føj følgende kode til under erklæringen af `ADC` klassen for at oprette en `GroveRelay` instans:

    ```python
    relay = GroveRelay(5)
    ```

    Dette opretter et relæ ved hjælp af pin **5**, den pin, du tilsluttede relæet til.

1. Hvis du vil teste, om relæet fungerer, skal du føje følgende til `while True:` løkken:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden tænder relæet, venter 0,5 sekunder og slukker derefter relæet.

1. Kør Python-appen. Relæet tænder og slukker hvert 10. sekund med en pause på et halvt sekund mellem tænding og slukning. Du kan se det virtuelle relæ i CounterFit-appen lukke og åbne, når relæet tændes og slukkes.

    ![Det virtuelle relæ tænder og slukker](../../../../../images/virtual-relay-turn-on-off.gif)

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

    Denne kode kontrollerer jordfugtighedsniveauet fra jordfugtighedssensoren. Hvis det er over 450, tænder den relæet. Hvis det kommer under 450, slukker den relæet.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kør Python-appen. Du vil se relæet tænde eller slukke afhængigt af jordfugtighedsniveauet. Skift *Værdi* eller *Tilfældig* indstillingerne for jordfugtighedssensoren for at se værdien ændre sig.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du kan finde denne kode i mappen [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Det lykkedes at lave et program, hvor din virtuelle jordfugtighedssensor styrer et relæ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->