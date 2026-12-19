# Een nachtlampje bouwen - virtuele IoT-hardware

In dit deel van de les voeg je een lichtsensor toe aan je virtuele IoT-apparaat.

## Virtuele hardware

Het nachtlampje heeft één sensor nodig, die je maakt in de CounterFit-app.

De sensor is een **lichtsensor**. In een fysiek IoT-apparaat zou dit een [fotodiode](https://wikipedia.org/wiki/Photodiode) zijn die licht omzet in een elektrisch signaal. Lichtsensoren zijn analoge sensoren die een geheel getal verzenden dat een relatieve hoeveelheid licht aangeeft, die niet overeenkomt met een standaardeenheid zoals [lux](https://wikipedia.org/wiki/Lux).

### De sensoren toevoegen aan CounterFit

Als je een virtuele lichtsensor wilt gebruiken, moet je deze toevoegen aan de CounterFit-app

#### Taak - de sensoren toevoegen aan CounterFit

Voeg de lichtsensor toe aan de CounterFit-app.

1. Zorg dat de CounterFit-webapp uit het vorige deel van deze opdracht actief is. Start de app als dat niet het geval is.

1. Maak een lichtsensor:

    1. Selecteer in het vak *Sensor maken* in het deelvenster *Sensoren* de vervolgkeuzelijst *Sensortype* en selecteer *Licht*.

    1. Laat de *Eenheden* ingesteld op *NoUnits*

    1. Controleer of de *Pin* is ingesteld op *0*

    1. Selecteer de knop **Toevoegen** om de lichtsensor op pin 0 te maken

    ![De instellingen van de lichtsensor](../../../../../translated_images/nl/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    De lichtsensor wordt gemaakt en verschijnt in de sensorlijst.

    ![De gemaakte lichtsensor](../../../../../translated_images/nl/counterfit-light-sensor.5d0f5584df56b90f.webp)

## De lichtsensor programmeren

Het apparaat kan nu worden geprogrammeerd om de ingebouwde lichtsensor te gebruiken.

### Taak - de lichtsensor programmeren

Programmeer het apparaat.

1. Open het nachtlampjesproject in VS Code dat je in het vorige deel van deze opdracht hebt gemaakt. Beëindig de terminal en maak deze opnieuw aan om ervoor te zorgen dat deze zo nodig in de virtuele omgeving wordt uitgevoerd.

1. Open het `app.py` bestand

1. Voeg de volgende code bovenaan het `app.py` bestand toe, samen met de rest van de `import` importinstructies om verbinding te maken en enkele vereiste bibliotheken te importeren:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    De `import time` instructie importeert de Python `time` module die later in deze opdracht wordt gebruikt.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Voeg de volgende code onderaan het bestand toe om instanties te maken van klassen die de lichtsensor beheren:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    De regel `light_sensor = GroveLightSensor(0)` maakt een instantie van de klasse `GroveLightSensor` die verbinding maakt met pin **0** - de CounterFit Grove-pin waarop de lichtsensor is aangesloten.

1. Voeg na de bovenstaande code een oneindige lus toe om de waarde van de lichtsensor uit te lezen en deze naar de console af te drukken:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Hiermee wordt het huidige lichtniveau uitgelezen met de `light` eigenschap van de `GroveLightSensor` klasse. Deze eigenschap leest de analoge waarde van de pin. Deze waarde wordt vervolgens naar de console afgedrukt.

1. Voeg aan het einde van de `while` lus een korte pauze van één seconde toe, omdat de lichtniveaus niet voortdurend hoeven te worden gecontroleerd. Een pauze vermindert het stroomverbruik van het apparaat.

    ```python
    time.sleep(1)
    ```

1. Voer vanuit de VS Code-terminal het volgende uit om je Python-app te starten:

    ```sh
    python3 app.py
    ```

    De lichtwaarden worden naar de console afgedrukt. In eerste instantie is deze waarde 0.

1. Wijzig in de CounterFit-app de waarde van de lichtsensor die door de app wordt uitgelezen. Dit kan op twee manieren:

    * Voer een getal in het vak *Waarde* voor de lichtsensor in en selecteer vervolgens de knop **Instellen** . Het getal dat je invoert, is de waarde die door de sensor wordt geretourneerd.

    * Schakel het selectievakje *Willekeurig* in en voer een *Minimum* en *Maximum* waarde in. Selecteer vervolgens de knop **Instellen** . Elke keer dat de sensor een waarde uitleest, leest deze een willekeurig getal tussen *Minimum* en *Maximum*.

    De waarden die je instelt, worden naar de console afgedrukt. Wijzig de instellingen voor *Waarde* of *Willekeurig* om de waarde te veranderen.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Je vindt deze code in de map [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Het programma voor je nachtlampje is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->