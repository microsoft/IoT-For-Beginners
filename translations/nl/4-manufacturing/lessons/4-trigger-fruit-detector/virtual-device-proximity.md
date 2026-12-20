# Nabijheid detecteren - Virtuele IoT-hardware

In dit deel van de les voeg je een nabijheidssensor toe aan je virtuele IoT-apparaat en lees je de afstand ervan af.

## Hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerde afstandssensor.

Op een fysiek IoT-apparaat zou je een sensor met een laserafstandsmodule gebruiken om de afstand te detecteren.

### De afstandssensor toevoegen aan CounterFit

Als je een virtuele afstandssensor wilt gebruiken, moet je er een toevoegen aan de CounterFit-app

#### Taak - de afstandssensor toevoegen aan CounterFit

Voeg de afstandssensor toe aan de CounterFit-app.

1. Open de `fruit-quality-detector` code in VS Code en zorg ervoor dat de virtuele omgeving is geactiveerd.

1. Installeer een extra Pip-pakket om een CounterFit-shim te installeren die met afstandssensoren kan communiceren door de [rpi-vl53l0x Pip-package](https://pypi.org/project/rpi-vl53l0x/), een Python-pakket dat communiceert met [een VL53L0X time-of-flight-afstandssensor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Zorg ervoor dat je dit installeert vanuit een terminal waarin de virtuele omgeving is geactiveerd.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Zorg ervoor dat de CounterFit-webapp actief is

1. Maak een afstandssensor aan:

    1. Klik in het vak *Sensor maken* in het deelvenster *Sensoren* op het vervolgkeuzemenu *Sensortype* en selecteer *Afstand*.

    1. Laat de *Eenheden* staan op `Millimeter`

    1. Deze sensor is een I<sup>2</sup>C-sensor, dus stel het adres in op `0x29`. Als je een fysieke VL53L0X-sensor gebruikte, zou dit adres vast ingesteld zijn.

    1. Klik op de knop **Toevoegen** om de afstandssensor aan te maken

    ![De instellingen van de afstandssensor](../../../../../translated_images/nl/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    De afstandssensor wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte afstandssensor](../../../../../translated_images/nl/counterfit-distance-sensor.079eefeeea0b68af.webp)

## De afstandssensor programmeren

Het virtuele IoT-apparaat kan nu worden geprogrammeerd om de gesimuleerde afstandssensor te gebruiken.

### Taak - de time-of-flight-sensor programmeren

1. Maak een nieuw bestand in het `fruit-quality-detector` project met de naam `distance-sensor.py`.

    > 💁 Een eenvoudige manier om meerdere IoT-apparaten te simuleren, is om voor elk apparaat een ander Python-bestand te gebruiken en ze vervolgens tegelijkertijd uit te voeren.

1. Maak met de volgende code verbinding met CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Voeg de volgende code hieronder toe:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Hiermee wordt de sensorbibliotheekshim voor de VL53L0X-time-of-flight-sensor geïmporteerd.

1. Voeg hieronder de volgende code toe om toegang te krijgen tot de sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Deze code declareert een afstandssensor en start de sensor vervolgens op.

1. Voeg tot slot een oneindige lus toe om afstanden uit te lezen:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Deze code wacht tot er een waarde klaarstaat om van de sensor te worden uitgelezen en geeft deze vervolgens weer in de console.

1. Voer deze code uit.

    > 💁 Vergeet niet dat dit bestand `distance-sensor.py`! heet. Zorg ervoor dat je dit uitvoert met Python, niet met `app.py`.

1. Je ziet afstandsmetingen in de console verschijnen. Wijzig de waarde in CounterFit om deze waarde te zien veranderen, of gebruik willekeurige waarden.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Je vindt deze code in de map [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Het programma voor je nabijheidssensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->