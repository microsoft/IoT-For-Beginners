# Mål temperatur – virtuel IoT-hardware

I denne del af lektionen føjer du en temperatursensor til din virtuelle IoT-enhed.

## Virtuel hardware

Den virtuelle IoT-enhed bruger en simuleret Grove Digital Humidity and Temperature-sensor. Dermed svarer dette øvelsesforløb til brug af en Raspberry Pi med en fysisk Grove DHT11-sensor.

Sensoren kombinerer en **temperatursensor** med en **luftfugtighedssensor**, men i dette øvelsesforløb er du kun interesseret i temperatursensordelen. I en fysisk IoT-enhed ville temperatursensoren være en [termistor](https://wikipedia.org/wiki/Thermistor) der måler temperaturen ved at registrere en ændring i modstanden, når temperaturen ændrer sig. Temperatursensorer er som regel digitale sensorer, der internt omdanner den målte modstand til en temperatur i grader Celsius (eller kelvin eller fahrenheit).

### Føj sensorerne til CounterFit

Hvis du vil bruge en virtuel luftfugtigheds- og temperatursensor, skal du føje de to sensorer til CounterFit-appen

#### Opgave – føj sensorerne til CounterFit

Føj luftfugtigheds- og temperatursensorerne til CounterFit-appen.

1. Opret en ny Python-app på din computer i en mappe med navnet `temperature-sensor` med en enkelt fil med navnet `app.py` og et virtuelt Python-miljø, og tilføj CounterFit-pip-pakkerne.

    > ⚠️ Du kan se [vejledningen til oprettelse og konfiguration af et CounterFit Python-projekt i lektion 1, hvis det er nødvendigt](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installér en ekstra Pip-pakke for at installere en CounterFit-shim til DHT11-sensoren. Sørg for at installere den fra en terminal, hvor det virtuelle miljø er aktiveret.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Sørg for, at CounterFit-webappen kører

1. Opret en luftfugtighedssensor:

    1. I feltet *Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen i feltet *Sensortype* og vælge *Luftfugtighed*.

    1. Lad *Enheder* være indstillet til *Procent*

    1. Sørg for, at *Pin* er indstillet til *5*

    1. Vælg knappen **Tilføj** for at oprette luftfugtighedssensoren på pin 5

    ![Indstillinger for luftfugtighedssensoren](../../../../../translated_images/da/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Luftfugtighedssensoren oprettes og vises på sensorlisten.

    ![Den oprettede luftfugtighedssensor](../../../../../translated_images/da/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Opret en temperatursensor:

    1. I feltet *Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen i feltet *Sensortype* og vælge *Temperatur*.

    1. Lad *Enheder* være indstillet til *Celsius*

    1. Sørg for, at *Pin* er indstillet til *6*

    1. Vælg knappen **Tilføj** for at oprette temperatursensoren på pin 6

    ![Indstillinger for temperatursensoren](../../../../../translated_images/da/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperatursensoren oprettes og vises på sensorlisten.

    ![Den oprettede temperatursensor](../../../../../translated_images/da/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmér temperatursensorappen

Temperatursensorappen kan nu programmeres ved hjælp af CounterFit-sensorerne.

### Opgave – programmér temperatursensorappen

Programmér temperatursensorappen.

1. Sørg for, at `temperature-sensor` appen er åben i VS Code

1. Åbn filen `app.py` fil

1. Føj følgende kode til øverst i `app.py` for at forbinde appen til CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Føj følgende kode til `app.py` filen for at importere de nødvendige biblioteker:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Sætningen `from seeed_dht import DHT` importerer `DHT` sensorklassen, så den kan kommunikere med en virtuel Grove-temperatursensor via en shim fra `counterfit_shims_seeed_python_dht` modulet.

1. Føj følgende kode til efter koden ovenfor for at oprette en instans af klassen, der håndterer den virtuelle luftfugtigheds- og temperatursensor:

    ```python
    sensor = DHT("11", 5)
    ```

    Dette erklærer en instans af `DHT` klassen, der håndterer den virtuelle **D**igital **L**uftfugtigheds- og **T**emperatursensor. Den første parameter fortæller koden, at den anvendte sensor er en virtuel *DHT11* sensor. Den anden parameter fortæller koden, at sensoren er tilsluttet port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Tilføj en uendelig løkke efter koden ovenfor for at aflæse temperatursensorens værdi og udskrive den i konsollen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kaldet til `sensor.read()` returnerer en tuple med luftfugtighed og temperatur. Du skal kun bruge temperaturværdien, så luftfugtigheden ignoreres. Temperaturværdien udskrives derefter i konsollen.

1. Tilføj en kort pause på ti sekunder til sidst i `loop` da det ikke er nødvendigt at kontrollere temperaturniveauerne konstant. En pause reducerer enhedens strømforbrug.

    ```python
    time.sleep(10)
    ```

1. Kør følgende fra VS Code-terminalen med et aktiveret virtuelt miljø for at starte din Python-app:

    ```sh
    python app.py
    ```

1. Skift værdien for temperatursensoren i CounterFit-appen, som appen skal aflæse. Du kan gøre det på en af to måder:

    * Angiv et tal i feltet *Værdi* for temperatursensoren, og vælg derefter knappen **Indstil** . Det tal, du angiver, bliver den værdi, som sensoren returnerer.

    * Markér afkrydsningsfeltet *Tilfældig* og angiv en *Min.-* og *maks.-værdi* , og vælg derefter knappen **Indstil** . Hver gang sensoren aflæser en værdi, aflæser den et tilfældigt tal mellem *Min.* og *Maks.*.

    Du bør kunne se de værdier, du har angivet, blive vist i konsollen. Skift *Værdi* eller indstillingerne for *Tilfældig* for at se værdien ændre sig.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Du kan finde denne kode i mappen [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Dit temperatursensorprogram fungerede!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->