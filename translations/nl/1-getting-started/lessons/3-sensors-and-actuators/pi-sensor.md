# Een nachtlampje bouwen - Raspberry Pi

In dit deel van de les voeg je een lichtsensor toe aan je Raspberry Pi.

## Hardware

De sensor voor deze les is een **lichtsensor** die een [fotodiode](https://wikipedia.org/wiki/Photodiode) gebruikt om licht om te zetten in een elektrisch signaal. Dit is een analoge sensor die een geheel getal van 0 tot 1.000 verstuurt dat de relatieve hoeveelheid licht aangeeft. Deze waarde komt niet overeen met een standaardeenheid zoals [lux](https://wikipedia.org/wiki/Lux).

De lichtsensor is een externe Grove-sensor en moet worden aangesloten op de Grove Base Hat op de Raspberry Pi.

### De lichtsensor aansluiten

De Grove-lichtsensor die wordt gebruikt om de lichtniveaus te detecteren, moet worden aangesloten op de Raspberry Pi.

#### Opdracht - de lichtsensor aansluiten

Sluit de lichtsensor aan

![Een Grove-lichtsensor](../../../../../translated_images/nl/grove-light-sensor.b8127b7c434e632d.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de lichtsensormodule. De stekker past er maar op één manier in.

1. Sluit, terwijl de Raspberry Pi is uitgeschakeld, het andere uiteinde van de Grove-kabel aan op de analoge aansluiting met de aanduiding **A0** op de Grove Base Hat die op de Pi is aangesloten. Deze aansluiting is de op één na meest rechtse, in de rij aansluitingen naast de GPIO-pinnen.

![De Grove-lichtsensor aangesloten op aansluiting A0](../../../../../translated_images/nl/pi-light-sensor.66cc1e31fa48cd7d.webp)

## De lichtsensor programmeren

Je kunt het apparaat nu programmeren met de Grove-lichtsensor.

### Opdracht - de lichtsensor programmeren

Programmeer het apparaat.

1. Zet de Pi aan en wacht tot deze is opgestart

1. Open het nachtlampjesproject in VS Code dat je in het vorige deel van deze opdracht hebt gemaakt. Je kunt VS Code rechtstreeks op de Pi uitvoeren of verbinding maken met de extensie Remote SSH.

1. Open het `app.py` bestand en verwijder alle code eruit

1. Voeg de volgende code toe aan het `app.py` bestand om enkele vereiste bibliotheken te importeren:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    De `import time` instructie importeert de `time` module die later in deze opdracht wordt gebruikt.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Voeg de volgende code toe na de bovenstaande code om een instantie te maken van de klasse die de lichtsensor beheert:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    De regel `light_sensor = GroveLightSensor(0)` maakt een instantie van de `GroveLightSensor` klasse die is verbonden met pin **A0** - de analoge Grove-pin waarop de lichtsensor is aangesloten.

1. Voeg na de bovenstaande code een oneindige lus toe om de waarde van de lichtsensor uit te lezen en naar de console af te drukken:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Hiermee wordt het huidige lichtniveau op een schaal van 0-1.023 uitgelezen met behulp van de `light` eigenschap van de `GroveLightSensor` klasse. Deze eigenschap leest de analoge waarde van de pin uit. Die waarde wordt vervolgens naar de console afgedrukt.

1. Voeg aan het einde van de `loop` een korte pauze van één seconde toe, omdat de lichtniveaus niet voortdurend gecontroleerd hoeven te worden. Een pauze vermindert het stroomverbruik van het apparaat.

    ```python
    time.sleep(1)
    ```

1. Voer vanuit de terminal van VS Code het volgende uit om je Python-app te starten:

    ```sh
    python3 app.py
    ```

    De lichtwaarden worden naar de console geschreven. Bedek de lichtsensor en haal hem weer tevoorschijn; de waarden veranderen dan:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Je vindt deze code in de map [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Het is gelukt om een sensor aan je nachtlampjesprogramma toe te voegen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->