# Temperatuur meten - Raspberry Pi

In dit deel van de les voeg je een temperatuursensor toe aan je Raspberry Pi.

## Hardware

De sensor die je gaat gebruiken is een [DHT11-vochtigheids- en temperatuursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), die 2 sensoren in één behuizing combineert. Dit type is vrij populair; er zijn verschillende commercieel verkrijgbare sensoren die temperatuur, vochtigheid en soms ook atmosferische druk meten. Het onderdeel voor de temperatuursensor is een negatieve temperatuurcoëfficiënt- (NTC) thermistor: een thermistor waarvan de weerstand afneemt naarmate de temperatuur stijgt.

Dit is een digitale sensor, met een ingebouwde ADC die een digitaal signaal met temperatuur- en vochtigheidsgegevens genereert dat de microcontroller kan uitlezen.

### De temperatuursensor aansluiten

De Grove-temperatuursensor kan op de Raspberry Pi worden aangesloten.

#### Taak

Sluit de temperatuursensor aan

![Een Grove-temperatuursensor](../../../../../translated_images/nl/grove-dht11.07f8eafceee17004.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de vochtigheids- en temperatuursensor. De stekker past er maar op één manier in.

1. Sluit, terwijl de Raspberry Pi is uitgeschakeld, het andere uiteinde van de Grove-kabel aan op de digitale aansluiting met de markering **D5** op de Grove Base Hat die op de Pi is aangesloten. Deze aansluiting is de tweede van links, op de rij aansluitingen naast de GPIO-pinnen.

![De Grove-temperatuursensor aangesloten op aansluiting A0](../../../../../translated_images/nl/pi-temperature-sensor.3ff82fff672c8e56.webp)

## De temperatuursensor programmeren

Je kunt het apparaat nu programmeren om de aangesloten temperatuursensor te gebruiken.

### Taak

Programmeer het apparaat.

1. Zet de Pi aan en wacht tot deze is opgestart

1. Start VS Code rechtstreeks op de Pi of maak verbinding via de Remote SSH-extensie.

    > ⚠️ Je kunt zo nodig de [instructies voor het instellen en starten van VS Code in les 1 raadplegen](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Maak vanuit de terminal een nieuwe map aan in de `pi` thuismap van de gebruiker met de naam `temperature-sensor`. Maak in deze map een bestand aan met de naam `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Open deze map in VS Code

1. Om de vochtigheids- en temperatuursensor te gebruiken, moet een extra Pip-pakket worden geïnstalleerd. Voer in de terminal van VS Code de volgende opdracht uit om dit Pip-pakket op de Pi te installeren:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Voeg de volgende code toe aan het `app.py` bestand om de benodigde bibliotheken te importeren:

    ```python
    import time
    from seeed_dht import DHT
    ```

    De `from seeed_dht import DHT` instructie importeert de `DHT` sensorclass om met een Grove-temperatuursensor te communiceren vanuit de `seeed_dht` module.

1. Voeg de volgende code toe na de bovenstaande code om een instantie te maken van de klasse die de temperatuursensor beheert:

    ```python
    sensor = DHT("11", 5)
    ```

    Hiermee wordt een instantie gedeclareerd van de `DHT` klasse die de **D**igitale **H**umiditeits- en **T**emperatuursensor. De eerste parameter geeft aan de code door dat de gebruikte sensor een *DHT11* sensor is - de bibliotheek die je gebruikt, ondersteunt ook andere varianten van deze sensor. De tweede parameter geeft aan de code door dat de sensor is aangesloten op digitale poort `D5` op de Grove Base Hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Voeg na de bovenstaande code een oneindige lus toe om de temperatuurwaarde van de sensor uit te lezen en af te drukken in de console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    De aanroep van `sensor.read()` levert een tuple met de vochtigheid en temperatuur op. Je hebt alleen de temperatuurwaarde nodig, dus de vochtigheid wordt genegeerd. Vervolgens wordt de temperatuurwaarde afgedrukt in de console.

1. Voeg aan het einde van de `loop` een korte pauze van tien seconden toe, omdat de temperatuur niet voortdurend hoeft te worden gecontroleerd. Een pauze verlaagt het stroomverbruik van het apparaat.

    ```python
    time.sleep(10)
    ```

1. Voer vanuit de terminal van VS Code de volgende opdracht uit om je Python-app te starten:

    ```sh
    python3 app.py
    ```

    Je zou temperatuurwaarden in de console moeten zien verschijnen. Verwarm de sensor bijvoorbeeld door je duim erop te drukken of gebruik een ventilator om de waarden te zien veranderen:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Je vindt deze code in de map [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Je programma voor de temperatuursensor werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->