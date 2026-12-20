# Nabijheid detecteren - Raspberry Pi

In dit deel van de les voeg je een nabijheidssensor toe aan je Raspberry Pi en lees je de afstand ermee uit.

## Hardware

De Raspberry Pi heeft een nabijheidssensor nodig.

De sensor die je gaat gebruiken is een [Grove-afstandssensor op basis van time-of-flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Deze sensor gebruikt een lasermodule om afstanden te meten. Het bereik van de sensor is 10 mm tot 2000 mm (1 cm - 2 m), en binnen dat bereik geeft hij vrij nauwkeurige waarden. Afstanden boven 1000 mm worden weergegeven als 8109 mm.

De laserafstandsmeter bevindt zich aan de achterkant van de sensor, tegenover de Grove-aansluiting.

Dit is een I<sup>2</sup>C-sensor.

### De time-of-flight-sensor aansluiten

De Grove-time-of-flight-sensor kan op de Raspberry Pi worden aangesloten.

#### Opdracht - de time-of-flight-sensor aansluiten

Sluit de time-of-flight-sensor aan.

![Een Grove-time-of-flight-sensor](../../../../../translated_images/nl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de time-of-flight-sensor. De stekker past maar op één manier.

1. Zorg dat de Raspberry Pi is uitgeschakeld en sluit het andere uiteinde van de Grove-kabel aan op een van de I<sup>2</sup>C-aansluitingen met het label **I<sup>2</sup>C** op de Grove Base Hat die op de Pi is bevestigd. Deze aansluitingen bevinden zich op de onderste rij, aan de andere kant dan de GPIO-pinnen en naast de sleuf voor de camerakabel.

![De Grove-time-of-flight-sensor aangesloten op de I²C-aansluiting](../../../../../translated_images/nl/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## De time-of-flight-sensor programmeren

Je kunt de Raspberry Pi nu programmeren om de aangesloten time-of-flight-sensor te gebruiken.

### Opdracht - de time-of-flight-sensor programmeren

Programmeer het apparaat.

1. Zet de Pi aan en wacht tot deze is opgestart.

1. Open de `fruit-quality-detector` code in VS Code, rechtstreeks op de Pi of via de Remote SSH-extensie.

1. Installeer het Pip-pakket rpi-vl53l0x, een Python-pakket dat communiceert met een VL53L0X-afstandssensor op basis van time-of-flight. Installeer het met deze pip-opdracht

    ```sh
    pip install rpi-vl53l0x
    ```

1. Maak in dit project een nieuw bestand met de naam `distance-sensor.py`.

    > 💁 Een eenvoudige manier om meerdere IoT-apparaten te simuleren is om voor elk apparaat een ander Python-bestand te gebruiken en ze vervolgens tegelijkertijd uit te voeren.

1. Voeg de volgende code toe aan dit bestand:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Hiermee wordt de Grove I<sup>2</sup>C-busbibliotheek geïmporteerd, evenals een sensorbibliotheek voor de kernhardware van de Grove-time-of-flight-sensor.

1. Voeg hieronder de volgende code toe om toegang te krijgen tot de sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Deze code definieert een afstandssensor die gebruikmaakt van de Grove I<sup>2</sup>C-bus en start vervolgens de sensor.

1. Voeg tot slot een oneindige lus toe om afstanden uit te lezen:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Deze code wacht totdat er een waarde van de sensor kan worden uitgelezen en drukt die vervolgens af in de console.

1. Voer deze code uit.

    > 💁 Vergeet niet dat dit bestand de naam `distance-sensor.py`! Zorg ervoor dat je dit uitvoert met Python, niet met `app.py`.

1. Je ziet afstandsmetingen in de console verschijnen. Plaats voorwerpen dicht bij de sensor en je ziet de afstandsmeting:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    De laserafstandsmeter bevindt zich aan de achterkant van de sensor. Zorg er dus voor dat je de juiste kant gebruikt om de afstand te meten.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/nl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Je vindt deze code in de map [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Je programma voor de nabijheidssensor werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->