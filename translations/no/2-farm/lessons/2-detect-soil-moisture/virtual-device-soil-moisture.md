# Mål jordfuktighet – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en kapasitiv jordfuktighetssensor på den virtuelle IoT-enheten din og leser av verdier fra den.

## Virtuell maskinvare

Den virtuelle IoT-enheten bruker en simulert kapasitiv Grove-jordfuktighetssensor. Dermed er dette laboratoriearbeidet det samme som om du brukte en Raspberry Pi med en fysisk kapasitiv Grove-jordfuktighetssensor.

I en fysisk IoT-enhet ville jordfuktighetssensoren vært en kapasitiv sensor som måler jordfuktigheten ved å registrere jordens kapasitans, en egenskap som endres når jordfuktigheten endres. Når jordfuktigheten øker, synker spenningen.

Dette er en analog sensor, så den bruker en simulert 10-bits ADC til å rapportere en verdi fra 1 til 1 023.

### Legg til jordfuktighetssensoren i CounterFit

For å bruke en virtuell jordfuktighetssensor må du legge den til i CounterFit-appen

#### Oppgave – legg til jordfuktighetssensoren i CounterFit

Legg til jordfuktighetssensoren i CounterFit-appen.

1. Opprett en ny Python-app på datamaskinen i en mappe kalt `soil-moisture-sensor` med én fil kalt `app.py` og et virtuelt Python-miljø, og legg til pip-pakkene for CounterFit.

    > ⚠️ Du kan se [instruksjonene for å opprette og konfigurere et CounterFit Python-prosjekt i leksjon 1 hvis det er nødvendig](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Sørg for at CounterFit-nettappen kjører

1. Opprett en jordfuktighetssensor:

    1. I *Opprett sensor* boksen i ruten *Sensorer* rull nedover *Sensortype* boksen, og velg *Jordfuktighet*.

    1. La *Enheter* stå på *NoUnits*

    1. Kontroller at *Pinne* er satt til *0*

    1. Velg **Legg til** knappen for å opprette *Jordfuktighet* sensoren på pinne 0

    ![Innstillingene for jordfuktighetssensoren](../../../../../translated_images/no/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Jordfuktighetssensoren opprettes og vises i sensorlisten.

    ![Den opprettede jordfuktighetssensoren](../../../../../translated_images/no/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programmer jordfuktighetssensorappen

Jordfuktighetssensorappen kan nå programmeres ved hjelp av CounterFit-sensorene.

### Oppgave – programmer jordfuktighetssensorappen

Programmer jordfuktighetssensorappen.

1. Sørg for at `soil-moisture-sensor` appen er åpen i VS Code

1. Åpne `app.py` filen

1. Legg til følgende kode øverst i `app.py` for å koble appen til CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Legg til følgende kode i `app.py` filen for å importere noen nødvendige biblioteker:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Setningen `import time` importerer `time` modulen som skal brukes senere i denne oppgaven.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Legg til følgende kode nedenfor for å opprette en forekomst av `ADC` klassen:

    ```python
    adc = ADC()
    ```

1. Legg til en uendelig løkke som leser fra denne ADC-en på pinne 0 og skriver resultatet til konsollen. Løkken kan deretter vente i 10 sekunder mellom avlesningene.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Endre verdien til jordfuktighetssensoren i CounterFit-appen, slik at appen leser av den nye verdien. Du kan gjøre dette på én av to måter:

    * Skriv inn et tall i *Verdi* boksen for jordfuktighetssensoren, og velg deretter **Angi** knappen. Tallet du skriver inn, blir verdien sensoren returnerer.

    * Merk av i *Tilfeldig* avmerkingsboksen, og skriv inn en *Min* og en *Maks* verdi. Velg deretter **Angi** knappen. Hver gang sensoren leser av en verdi, leser den av et tilfeldig tall mellom *Min* og *Maks*.

1. Kjør Python-appen. Du vil se målingene av jordfuktighet skrevet ut i konsollen. Endre *Verdi* eller *Tilfeldig* innstillingene for å se at verdien endres.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Du finner denne koden i mappen [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Programmet for jordfuktighetssensoren fungerer som det skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->