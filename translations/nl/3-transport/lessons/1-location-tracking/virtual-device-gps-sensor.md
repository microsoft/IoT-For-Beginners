# GPS-gegevens uitlezen - Virtuele IoT-hardware

In dit deel van de les voeg je een GPS-sensor toe aan je virtuele IoT-apparaat en lees je de waarden ervan uit.

## Virtuele hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerde GPS-sensor die via UART toegankelijk is via een seriële poort.

Een fysieke GPS-sensor heeft een antenne om radiogolven van GPS-satellieten op te vangen en de GPS-signalen om te zetten in GPS-gegevens. De virtuele versie simuleert dit door je de mogelijkheid te geven een breedtegraad en lengtegraad in te stellen, ruwe NMEA-zinnen te verzenden of een GPX-bestand met meerdere locaties te uploaden die achtereenvolgens kunnen worden teruggegeven.

> 🎓 NMEA-zinnen komen later in deze les aan bod

### De sensor toevoegen aan CounterFit

Als je een virtuele GPS-sensor wilt gebruiken, moet je er een toevoegen aan de CounterFit-app

#### Taak - de sensor toevoegen aan CounterFit

Voeg de GPS-sensor toe aan de CounterFit-app.

1. Maak op je computer een nieuwe Python-app in een map met de naam `gps-sensor` met één bestand met de naam `app.py` en een virtuele Python-omgeving, en voeg de CounterFit-pip-pakketten toe.

    > ⚠️ Je kunt zo nodig verwijzen naar [de instructies voor het maken en instellen van een CounterFit-Python-project in les 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installeer een extra Pip-pakket om een CounterFit-shim te installeren die via een seriële verbinding kan communiceren met sensoren die UART gebruiken. Zorg ervoor dat je dit installeert vanuit een terminal waarin de virtuele omgeving is geactiveerd.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Zorg ervoor dat de CounterFit-webapp actief is

1. Maak een GPS-sensor aan:

    1. Selecteer in het *Sensor maken* vak in het deelvenster *Sensoren* de vervolgkeuzelijst *Sensortype* en selecteer *UART GPS*.

    1. Laat de *Poort* ingesteld op */dev/ttyAMA0*

    1. Selecteer de knop **Toevoegen** om de GPS-sensor op poort aan te maken `/dev/ttyAMA0`

    ![De instellingen van de GPS-sensor](../../../../../translated_images/nl/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    De GPS-sensor wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte GPS-sensor](../../../../../translated_images/nl/counterfit-gps-sensor.3fbb15af0a536756.webp)

## De GPS-sensor programmeren

Het virtuele IoT-apparaat kan nu worden geprogrammeerd om de virtuele GPS-sensor te gebruiken.

### Taak - de GPS-sensor programmeren

Programmeer de GPS-sensor-app.

1. Zorg ervoor dat de `gps-sensor` app is geopend in VS Code

1. Open het `app.py` bestand

1. Voeg de volgende code bovenaan toe aan `app.py` om de app met CounterFit te verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Voeg hieronder de volgende code toe om enkele benodigde bibliotheken te importeren, waaronder de bibliotheek voor de CounterFit-seriële poort:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Deze code importeert de `serial` module uit het `counterfit_shims_serial` Pip-pakket. Vervolgens maakt de code verbinding met de `/dev/ttyAMA0` seriële poort - dit is het adres van de seriële poort die de virtuele GPS-sensor voor zijn UART-poort gebruikt.

1. Voeg hieronder de volgende code toe om gegevens van de seriële poort uit te lezen en de waarden naar de console af te drukken:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Er wordt een functie met de naam `print_gps_data` gedefinieerd die de eraan doorgegeven regel naar de console afdrukt.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Voer deze code uit. Gebruik daarvoor een andere terminal dan de terminal waarin de CounterFit-app actief is, zodat de CounterFit-app actief blijft.

1. Wijzig in de CounterFit-app de waarde van de GPS-sensor. Dit kan op een van de volgende manieren:

    * Stel de **Bron** in op `Lat/Lon`, en stel een expliciete breedtegraad, lengtegraad en het aantal satellieten in dat is gebruikt voor de GPS-fix. Deze waarde wordt slechts één keer verzonden, dus vink het selectievakje **Herhalen** aan om de gegevens elke seconde opnieuw te verzenden.

      ![De GPS-sensor met breedte- en lengtegraad geselecteerd](../../../../../translated_images/nl/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Stel de **Bron** in op `NMEA` en voeg enkele NMEA-zinnen toe aan het tekstvak. Al deze waarden worden verzonden, met een vertraging van 1 seconde vóór elke nieuwe GGA- (positiebepalings-) zin die kan worden uitgelezen.

      ![De GPS-sensor met ingestelde NMEA-zinnen](../../../../../translated_images/nl/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Je kunt een hulpprogramma zoals [nmeagen.org](https://www.nmeagen.org) gebruiken om deze zinnen te genereren door op een kaart te tekenen. Deze waarden worden slechts één keer verzonden, dus vink het selectievakje **Herhalen** aan om de gegevens één seconde nadat alles is verzonden opnieuw te laten verzenden.

    * Stel de **Bron** in op GPX-bestand en upload een GPX-bestand met tracklocaties. Je kunt GPX-bestanden downloaden van een aantal populaire kaart- en wandelsites, zoals [AllTrails](https://www.alltrails.com/). Deze bestanden bevatten meerdere GPS-locaties langs een route en de GPS-sensor geeft elke seconde de volgende locatie terug.

      ![De GPS-sensor met een ingesteld GPX-bestand](../../../../../translated_images/nl/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Deze waarden worden slechts één keer verzonden, dus vink het selectievakje **Herhalen** aan om de gegevens één seconde nadat alles is verzonden opnieuw te laten verzenden.

    Nadat je de GPS-instellingen hebt geconfigureerd, selecteer je de knop **Instellen** om deze waarden naar de sensor te schrijven.

1. Je ziet de ruwe uitvoer van de GPS-sensor, ongeveer zoals hieronder:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Je vindt deze code in de map [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Het programma voor je GPS-sensor is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->