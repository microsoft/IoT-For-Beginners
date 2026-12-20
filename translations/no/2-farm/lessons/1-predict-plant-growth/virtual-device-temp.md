# Måle temperatur – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en temperatursensor på den virtuelle IoT-enheten din.

## Virtuell maskinvare

Den virtuelle IoT-enheten bruker en simulert Grove Digital Humidity and Temperature-sensor. Dermed blir denne øvingsoppgaven den samme som når du bruker en Raspberry Pi med en fysisk Grove DHT11-sensor.

Sensoren kombinerer en **temperatursensor** med en **fuktighetssensor**, men i denne øvingsoppgaven er du bare interessert i temperaturdelen. I en fysisk IoT-enhet ville temperatursensoren vært en [termistor](https://wikipedia.org/wiki/Thermistor) som måler temperaturen ved å registrere en endring i motstand når temperaturen endres. Temperatursensorer er vanligvis digitale sensorer som internt konverterer den målte motstanden til en temperatur i grader Celsius (eller kelvin eller fahrenheit).

### Legg til sensorene i CounterFit

For å bruke en virtuell fuktighets- og temperatursensor må du legge til de to sensorene i CounterFit-appen

#### Oppgave – legg til sensorene i CounterFit

Legg til fuktighets- og temperatursensorene i CounterFit-appen.

1. Opprett en ny Python-app på datamaskinen din i en mappe som heter `temperature-sensor` med én enkelt fil som heter `app.py` og et virtuelt Python-miljø, og legg til CounterFit-pakkene fra pip.

    > ⚠️ Du kan se på [instruksjonene for å opprette og konfigurere et CounterFit Python-prosjekt i leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installer en ekstra Pip-pakke for å installere en CounterFit-shim for DHT11-sensoren. Pass på at du installerer den fra en terminal der det virtuelle miljøet er aktivert.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Sørg for at CounterFit-nettappen kjører

1. Opprett en fuktighetssensor:

    1. I *Opprett sensor* boksen i *Sensorer* ruten velger du rullegardinmenyen *Sensortype* og velger *Fuktighet*.

    1. La *Enheter* stå på *Prosent*

    1. Kontroller at *Pinne* er satt til *5*

    1. Velg **Legg til** for å opprette fuktighetssensoren på pinne 5

    ![Innstillingene for fuktighetssensoren](../../../../../translated_images/no/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Fuktighetssensoren opprettes og vises i sensorlisten.

    ![Den opprettede fuktighetssensoren](../../../../../translated_images/no/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Opprett en temperatursensor:

    1. I *Opprett sensor* boksen i *Sensorer* ruten velger du rullegardinmenyen *Sensortype* og velger *Temperatur*.

    1. La *Enheter* stå på *Celsius*

    1. Kontroller at *Pinne* er satt til *6*

    1. Velg **Legg til** for å opprette temperatursensoren på pinne 6

    ![Innstillingene for temperatursensoren](../../../../../translated_images/no/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperatursensoren opprettes og vises i sensorlisten.

    ![Den opprettede temperatursensoren](../../../../../translated_images/no/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmer temperatursensorappen

Temperatursensorappen kan nå programmeres ved hjelp av CounterFit-sensorene.

### Oppgave – programmer temperatursensorappen

Programmer temperatursensorappen.

1. Kontroller at `temperature-sensor` appen er åpen i VS Code

1. Åpne `app.py` filen

1. Legg til følgende kode øverst i `app.py` for å koble appen til CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Legg til følgende kode i `app.py` filen for å importere de nødvendige bibliotekene:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Instruksjonen `from seeed_dht import DHT` importerer `DHT` sensorklassen for å samhandle med en virtuell Grove-temperatursensor ved hjelp av en shim fra `counterfit_shims_seeed_python_dht` modulen.

1. Legg til følgende kode etter koden ovenfor for å opprette en instans av klassen som håndterer den virtuelle fuktighets- og temperatursensoren:

    ```python
    sensor = DHT("11", 5)
    ```

    Dette erklærer en instans av `DHT` klassen som håndterer den virtuelle **D**igital **H**umidity and **T**emperature-sensoren. Den første parameteren angir for koden at sensoren som brukes, er en virtuell *DHT11* sensor. Den andre parameteren angir for koden at sensoren er koblet til port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Legg til en uendelig løkke etter koden ovenfor for å lese av verdien fra temperatursensoren og skrive den ut i konsollen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kallet til `sensor.read()` returnerer en tuppel med fuktighet og temperatur. Du trenger bare temperaturverdien, så fuktigheten ignoreres. Temperaturverdien skrives deretter ut i konsollen.

1. Legg til en kort pause på ti sekunder på slutten av `loop` siden temperaturnivåene ikke trenger å kontrolleres kontinuerlig. En pause reduserer enhetens strømforbruk.

    ```python
    time.sleep(10)
    ```

1. Kjør følgende fra VS Code-terminalen med et aktivert virtuelt miljø for å starte Python-appen:

    ```sh
    python app.py
    ```

1. Endre verdien til temperatursensoren i CounterFit-appen, slik at appen leser den nye verdien. Du kan gjøre dette på én av to måter:

    * Skriv inn et tall i *Verdi* boksen for temperatursensoren, og velg deretter **Angi** knappen. Tallet du skriver inn, blir verdien sensoren returnerer.

    * Merk av i avmerkingsboksen *Tilfeldig* og skriv inn en *Min* og en *Maks* verdi. Velg deretter **Angi** knappen. Hver gang sensoren leser av en verdi, leser den et tilfeldig tall mellom *Min* og *Maks*.

    Du skal se verdiene du har angitt, vises i konsollen. Endre *Verdi* eller *Tilfeldig* innstillingene for å se at verdien endres.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Du finner denne koden i mappen [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Programmet for temperatursensoren fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->