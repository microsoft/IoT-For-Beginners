# Bodemvocht meten - Virtuele IoT-hardware

In dit deel van de les voeg je een capacitieve bodemvochtsensor toe aan je virtuele IoT-apparaat en lees je de waarden ervan uit.

## Virtuele hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerde Grove-capacitieve bodemvochtsensor. Zo blijft dit practicum hetzelfde als wanneer je een Raspberry Pi met een fysieke Grove-capacitieve bodemvochtsensor gebruikt.

In een fysiek IoT-apparaat zou de bodemvochtsensor een capacitieve sensor zijn die het bodemvocht meet door de capaciteit van de bodem te detecteren. Dit is een eigenschap die verandert naarmate het bodemvocht verandert. Naarmate het bodemvocht toeneemt, daalt de spanning.

Dit is een analoge sensor en gebruikt daarom een gesimuleerde 10-bits ADC om een waarde van 1 tot en met 1.023 te rapporteren.

### De bodemvochtsensor toevoegen aan CounterFit

Als je een virtuele bodemvochtsensor wilt gebruiken, moet je deze toevoegen aan de CounterFit-app

#### Taak - De bodemvochtsensor toevoegen aan CounterFit

Voeg de bodemvochtsensor toe aan de CounterFit-app.

1. Maak op je computer een nieuwe Python-app in een map met de naam `soil-moisture-sensor` met één bestand met de naam `app.py` en een virtuele Python-omgeving, en voeg de CounterFit-pip-pakketten toe.

    > ⚠️ Je kunt indien nodig verwijzen naar [de instructies voor het maken en instellen van een CounterFit-Python-project in les 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Zorg ervoor dat de CounterFit-webapp actief is

1. Maak een bodemvochtsensor aan:

    1. Selecteer in het *Sensor maken* -vak in het deelvenster *Sensoren* de vervolgkeuzelijst *Sensortype* en selecteer *Bodemvocht*.

    1. Laat de *Eenheden* ingesteld op *NoUnits*

    1. Zorg ervoor dat de *Pin* is ingesteld op *0*

    1. Selecteer de knop **Toevoegen** om de sensor *Bodemvocht* op pin 0 aan te maken

    ![De instellingen van de bodemvochtsensor](../../../../../translated_images/nl/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    De bodemvochtsensor wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte bodemvochtsensor](../../../../../translated_images/nl/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## De app voor de bodemvochtsensor programmeren

De app voor de bodemvochtsensor kan nu worden geprogrammeerd met behulp van de CounterFit-sensoren.

### Taak - De app voor de bodemvochtsensor programmeren

Programmeer de app voor de bodemvochtsensor.

1. Controleer of de `soil-moisture-sensor` app geopend is in VS Code

1. Open het bestand `app.py` bestand

1. Voeg de volgende code bovenaan `app.py` toe om de app met CounterFit te verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Voeg de volgende code toe aan het `app.py` bestand om enkele vereiste bibliotheken te importeren:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    De `import time` instructie importeert de `time` module die later in deze opdracht wordt gebruikt.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Voeg de volgende code hieronder toe om een instantie van de klasse `ADC` te maken:

    ```python
    adc = ADC()
    ```

1. Voeg een oneindige lus toe die uitleest van deze ADC op pin 0 en het resultaat naar de console schrijft. Deze lus kan vervolgens 10 seconden wachten tussen de metingen.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Wijzig in de CounterFit-app de waarde van de bodemvochtsensor die door de app wordt uitgelezen. Dit kan op twee manieren:

    * Voer een getal in het vak *Waarde* voor de bodemvochtsensor in en selecteer vervolgens de knop **Instellen** . Het getal dat je invoert, is de waarde die door de sensor wordt geretourneerd.

    * Schakel het selectievakje *Willekeurig* in en voer een *Minimum-* en *Maximumwaarde* in. Selecteer vervolgens de knop **Instellen** . Elke keer dat de sensor een waarde uitleest, leest deze een willekeurig getal tussen *Minimum* en *Maximum*.

1. Voer de Python-app uit. Je ziet de bodemvochtmetingen naar de console worden geschreven. Wijzig de instellingen voor *Waarde* of *Willekeurig* om te zien hoe de waarde verandert.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Je vindt deze code in de map [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Het programma voor je bodemvochtsensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->