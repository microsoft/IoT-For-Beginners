# Temperatuur meten - virtuele IoT-hardware

In dit deel van de les voeg je een temperatuursensor toe aan je virtuele IoT-apparaat.

## Virtuele hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerde Grove digitale vochtigheids- en temperatuursensor. Zo is dit practicum hetzelfde als wanneer je een Raspberry Pi met een fysieke Grove DHT11-sensor gebruikt.

De sensor combineert een **temperatuursensor** met een **vochtigheidssensor**, maar in dit practicum ben je alleen geïnteresseerd in het onderdeel dat de temperatuur meet. In een fysiek IoT-apparaat zou de temperatuursensor een [thermistor](https://wikipedia.org/wiki/Thermistor) zijn, die de temperatuur meet door een verandering in de weerstand te detecteren wanneer de temperatuur verandert. Temperatuursensoren zijn meestal digitale sensoren die de gemeten weerstand intern omzetten in een temperatuur in graden Celsius (of kelvin, of graden Fahrenheit).

### Voeg de sensoren toe aan CounterFit

Als je een virtuele vochtigheids- en temperatuursensor wilt gebruiken, moet je de twee sensoren toevoegen aan de CounterFit-app

#### Taak - sensoren toevoegen aan CounterFit

Voeg de vochtigheids- en temperatuursensoren toe aan de CounterFit-app.

1. Maak op je computer een nieuwe Python-app in een map met de naam `temperature-sensor` met één bestand met de naam `app.py` en een Python-virtuele omgeving, en voeg de CounterFit-pip-pakketten toe.

    > ⚠️ Je kunt indien nodig de [instructies voor het maken en instellen van een CounterFit-Python-project in les 1 raadplegen](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installeer een extra Pip-pakket om een CounterFit-shim voor de DHT11-sensor te installeren. Zorg ervoor dat je dit vanuit een terminal installeert waarin de virtuele omgeving is geactiveerd.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Zorg ervoor dat de CounterFit-webapp actief is

1. Maak een vochtigheidssensor aan:

    1. Selecteer in het vak *Sensor maken* in het deelvenster *Sensoren* de vervolgkeuzelijst *Sensortype* en selecteer *Vochtigheid*.

    1. Laat *Eenheden* ingesteld op *Percentage*

    1. Controleer of *Pin* is ingesteld op *5*

    1. Selecteer de knop **Toevoegen** om de vochtigheidssensor op pin 5 aan te maken

    ![Instellingen voor de vochtigheidssensor](../../../../../translated_images/nl/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    De vochtigheidssensor wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte vochtigheidssensor](../../../../../translated_images/nl/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Maak een temperatuursensor aan:

    1. Selecteer in het vak *Sensor maken* in het deelvenster *Sensoren* de vervolgkeuzelijst *Sensortype* en selecteer *Temperatuur*.

    1. Laat *Eenheden* ingesteld op *Celsius*

    1. Controleer of *Pin* is ingesteld op *6*

    1. Selecteer de knop **Toevoegen** om de temperatuursensor op pin 6 aan te maken

    ![Instellingen voor de temperatuursensor](../../../../../translated_images/nl/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    De temperatuursensor wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte temperatuursensor](../../../../../translated_images/nl/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmeer de temperatuursensor-app

De temperatuursensor-app kan nu worden geprogrammeerd met de CounterFit-sensoren.

### Taak - de temperatuursensor-app programmeren

Programmeer de temperatuursensor-app.

1. Zorg ervoor dat de `temperature-sensor` app is geopend in VS Code

1. Open het bestand `app.py` bestand

1. Voeg de volgende code bovenaan `app.py` toe om de app met CounterFit te verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Voeg de volgende code toe aan het `app.py` bestand om de benodigde bibliotheken te importeren:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    De `from seeed_dht import DHT` instructie importeert de `DHT` sensorclass om met behulp van een shim uit de module te communiceren met een virtuele Grove-temperatuursensor. `counterfit_shims_seeed_python_dht` module.

1. Voeg na de bovenstaande code de volgende code toe om een instantie te maken van de klasse die de virtuele vochtigheids- en temperatuursensor beheert:

    ```python
    sensor = DHT("11", 5)
    ```

    Hiermee wordt een instantie van de `DHT` klasse gedeclareerd die de virtuele **D**igitale **L**uchtvochtigheids- en **T**emperatuursensor beheert. De eerste parameter vertelt de code dat de gebruikte sensor een virtuele *DHT11* sensor is. De tweede parameter vertelt de code dat de sensor is aangesloten op poort `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Voeg na de bovenstaande code een oneindige lus toe om de waarde van de temperatuursensor uit te lezen en deze naar de console af te drukken:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    De aanroep van `sensor.read()` geeft een tuple met de vochtigheid en temperatuur terug. Je hebt alleen de temperatuurwaarde nodig, dus de vochtigheid wordt genegeerd. De temperatuurwaarde wordt vervolgens naar de console afgedrukt.

1. Voeg aan het einde van het `loop` een korte pauze van tien seconden toe, omdat de temperatuur niet voortdurend hoeft te worden gecontroleerd. Een pauze verlaagt het energieverbruik van het apparaat.

    ```python
    time.sleep(10)
    ```

1. Voer vanuit de VS Code-terminal met een geactiveerde virtuele omgeving het volgende uit om je Python-app te starten:

    ```sh
    python app.py
    ```

1. Wijzig in de CounterFit-app de waarde van de temperatuursensor die door de app wordt uitgelezen. Je kunt dit op twee manieren doen:

    * Voer een getal in het vak *Waarde* voor de temperatuursensor in en selecteer vervolgens de knop **Instellen** Het getal dat je invoert, is de waarde die door de sensor wordt teruggegeven.

    * Schakel het selectievakje *Willekeurig* in en voer een *Min.* en *Max.* waarde in. Selecteer vervolgens de knop **Instellen** Elke keer dat de sensor een waarde uitleest, leest deze een willekeurig getal tussen *Min.* en *Max.*.

    De ingestelde waarden moeten in de console verschijnen. Wijzig de instellingen voor *Waarde* of *Willekeurig* om te zien hoe de waarde verandert.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Je vindt deze code in de map [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Het programma voor je temperatuursensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->