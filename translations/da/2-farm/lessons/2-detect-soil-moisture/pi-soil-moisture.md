# Mål jordfugtigheden – Raspberry Pi

I denne del af lektionen føjer du en kapacitiv jordfugtighedssensor til din Raspberry Pi og aflæser værdier fra den.

## Hardware

Raspberry Pi'en skal bruge en kapacitiv jordfugtighedssensor.

Sensoren, du skal bruge, er en [kapacitiv jordfugtighedssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), der måler jordfugtigheden ved at registrere jordens kapacitans, en egenskab, der ændrer sig, når jordfugtigheden ændres. Når jordfugtigheden stiger, falder spændingen.

Dette er en analog sensor, så den bruger en analog pin, og 10-bit-ADC'en i Grove Base Hat på Pi'en konverterer spændingen til et digitalt signal fra 1-1,023. Dette sendes derefter over I<sup>2</sup>C via GPIO-pinnene på Pi'en.

### Tilslut jordfugtighedssensoren

Grove-jordfugtighedssensoren kan tilsluttes Raspberry Pi'en.

#### Opgave – tilslut jordfugtighedssensoren

Tilslut jordfugtighedssensoren.

![En Grove-jordfugtighedssensor](../../../../../translated_images/da/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på jordfugtighedssensoren. Det kan kun sættes i på én måde.

1. Mens Raspberry Pi'en er slukket, skal du slutte den anden ende af Grove-kablet til det analoge stik mærket **A0** på Grove Base Hat, der er tilsluttet Pi'en. Dette stik er det næstsidste fra højre i rækken af stik ved siden af GPIO-pinnene.

![Grove-jordfugtighedssensoren tilsluttet A0-stikket](../../../../../translated_images/da/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Sæt jordfugtighedssensoren ned i jorden. Den har en "højeste positionslinje" – en hvid linje på tværs af sensoren. Sæt sensoren i, indtil den når denne linje, men ikke længere.

![Grove-jordfugtighedssensoren i jorden](../../../../../translated_images/da/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmer jordfugtighedssensoren

Raspberry Pi'en kan nu programmeres til at bruge den tilsluttede jordfugtighedssensor.

### Opgave – programmer jordfugtighedssensoren

Programmer enheden.

1. Tænd for Pi'en, og vent på, at den starter

1. Start VS Code enten direkte på Pi'en, eller opret forbindelse via udvidelsen Remote SSH.

    > ⚠️ Du kan se [vejledningen til konfiguration og start af VS Code i nightlight – lektion 1, hvis du har brug for det](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Opret en ny mappe i `pi` brugerens hjemmemappe kaldet `soil-moisture-sensor`. Opret en fil i denne mappe kaldet `app.py`.

1. Åbn denne mappe i VS Code

1. Føj følgende kode til `app.py` filen for at importere nogle nødvendige biblioteker:

    ```python
    import time
    from grove.adc import ADC
    ```

    Den `import time` sætning importerer det `time` modul, der skal bruges senere i denne opgave.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Føj følgende kode til nedenfor for at oprette en instans af `ADC` klassen:

    ```python
    adc = ADC()
    ```

1. Tilføj en uendelig løkke, der læser fra denne ADC på A0-pinnen og skriver resultatet til konsollen. Løkken kan derefter vente 10 sekunder mellem hver aflæsning.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Kør Python-appen. Jordfugtighedsmålingerne vises i konsollen. Tilsæt lidt vand til jorden, eller tag sensoren op af jorden, og se værdien ændre sig.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    I eksempeloutputtet ovenfor kan du se, at spændingen falder, når der tilsættes vand.

> 💁 Du kan finde denne kode i mappen [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) mappe.

😀 Det lykkedes at lave programmet til jordfugtighedssensoren!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->