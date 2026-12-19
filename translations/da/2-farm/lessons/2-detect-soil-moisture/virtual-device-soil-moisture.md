# Måling af jordfugtighed – virtuel IoT-hardware

I denne del af lektionen føjer du en kapacitiv jordfugtighedssensor til din virtuelle IoT-enhed og aflæser værdier fra den.

## Virtuel hardware

Den virtuelle IoT-enhed bruger en simuleret Grove-kapacitiv jordfugtighedssensor. Det gør dette laboratoriearbejde identisk med at bruge en Raspberry Pi med en fysisk Grove-kapacitiv jordfugtighedssensor.

I en fysisk IoT-enhed ville jordfugtighedssensoren være en kapacitiv sensor, der måler jordfugtigheden ved at registrere jordens kapacitans – en egenskab, der ændrer sig, når jordfugtigheden ændrer sig. Når jordfugtigheden stiger, falder spændingen.

Dette er en analog sensor, så den bruger en simuleret 10-bit ADC til at rapportere en værdi fra 1 til 1.023.

### Føj jordfugtighedssensoren til CounterFit

Hvis du vil bruge en virtuel jordfugtighedssensor, skal du føje den til CounterFit-appen

#### Opgave – Føj jordfugtighedssensoren til CounterFit

Føj jordfugtighedssensoren til CounterFit-appen.

1. Opret en ny Python-app på din computer i en mappe kaldet `soil-moisture-sensor` med en enkelt fil kaldet `app.py` og et virtuelt Python-miljø, og føj CounterFit-pip-pakkerne til.

    > ⚠️ Du kan se [instruktionerne til at oprette og konfigurere et CounterFit Python-projekt i lektion 1, hvis det er nødvendigt](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Sørg for, at CounterFit-webappen kører

1. Opret en jordfugtighedssensor:

    1. I feltet *Opret sensor* i ruden *Sensorer* , rul ned i feltet *Sensortype* og vælg *Jordfugtighed*.

    1. Lad *Enheder* stå på *NoUnits*

    1. Sørg for, at *Pin* er indstillet til *0*

    1. Vælg **Tilføj** knappen for at oprette *jordfugtigheds-* sensoren på Pin 0

    ![Jordfugtighedssensorens indstillinger](../../../../../translated_images/da/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Jordfugtighedssensoren oprettes og vises på sensorlisten.

    ![Den oprettede jordfugtighedssensor](../../../../../translated_images/da/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programmer appen til jordfugtighedssensoren

Appen til jordfugtighedssensoren kan nu programmeres ved hjælp af CounterFit-sensorerne.

### Opgave – Programmer appen til jordfugtighedssensoren

Programmer appen til jordfugtighedssensoren.

1. Sørg for, at `soil-moisture-sensor` appen er åben i VS Code

1. Åbn `app.py` filen

1. Føj følgende kode til toppen af `app.py` for at forbinde appen med CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Føj følgende kode til `app.py` filen for at importere nogle nødvendige biblioteker:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Sætningen `import time` importerer modulet `time` , som skal bruges senere i denne opgave.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Føj følgende kode til nedenunder for at oprette en instans af `ADC` klassen:

    ```python
    adc = ADC()
    ```

1. Tilføj en uendelig løkke, der læser fra denne ADC på pin 0 og skriver resultatet til konsollen. Løkken kan derefter vente i 10 sekunder mellem hver aflæsning.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. I CounterFit-appen skal du ændre værdien for jordfugtighedssensoren, som appen skal aflæse. Du kan gøre dette på en af to måder:

    * Indtast et tal i *feltet Værdi* for jordfugtighedssensoren, og vælg derefter **Indstil** knappen. Det tal, du indtaster, bliver den værdi, som sensoren returnerer.

    * Markér afkrydsningsfeltet *Tilfældig* , og indtast en *Min* og *Max* værdi, og vælg derefter **Indstil** knappen. Hver gang sensoren aflæser en værdi, aflæser den et tilfældigt tal mellem *Min* og *Max*.

1. Kør Python-appen. Du vil se jordfugtighedsmålingerne skrevet til konsollen. Rediger *Værdi* eller *Tilfældig* indstillingerne for at se værdien ændre sig.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Du kan finde denne kode i mappen [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) -mappen.

😀 Dit program til jordfugtighedssensoren fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->