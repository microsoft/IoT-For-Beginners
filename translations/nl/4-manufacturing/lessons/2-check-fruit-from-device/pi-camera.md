# Een afbeelding vastleggen - Raspberry Pi

In dit deel van de les voeg je een camerasensor toe aan je Raspberry Pi en lees je er afbeeldingen van uit.

## Hardware

De Raspberry Pi heeft een camera nodig.

De camera die je gaat gebruiken is een [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Deze camera is ontworpen voor gebruik met de Raspberry Pi en wordt aangesloten via een speciale connector op de Pi.

> 💁 Deze camera gebruikt de [Camera Serial Interface, een protocol van de Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), bekend als MIPI-CSI. Dit is een speciaal protocol voor het verzenden van afbeeldingen

## De camera aansluiten

De camera kan met een lintkabel op de Raspberry Pi worden aangesloten.

### Taak - de camera aansluiten

![Een Raspberry Pi-camera](../../../../../translated_images/nl/pi-camera-module.4278753c31bd6e75.webp)

1. Schakel de Pi uit.

1. Sluit de lintkabel die bij de camera wordt geleverd aan op de camera. Trek hiervoor voorzichtig aan de zwarte plastic klem in de houder, zodat deze een stukje naar buiten komt. Schuif vervolgens de kabel in de aansluiting, met de blauwe kant van de lens af gericht en de metalen contactstrips naar de lens toe. Duw de zwarte plastic klem terug op zijn plaats zodra de kabel helemaal is ingestoken.

    Je vindt een animatie die laat zien hoe je de klem opent en de kabel plaatst in de documentatie [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![De lintkabel is in de cameramodule gestoken](../../../../../translated_images/nl/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Verwijder de Grove Base Hat van de Pi.

1. Haal de lintkabel door de camerasleuf in de Grove Base Hat. Zorg ervoor dat de blauwe kant van de kabel naar de analoge poorten met de labels **A0**, **A1** enz.

    ![De lintkabel loopt door de Grove Base Hat](../../../../../translated_images/nl/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Steek de lintkabel in de camerapoort op de Pi. Trek de zwarte plastic klem opnieuw omhoog, steek de kabel erin en duw de klem vervolgens terug. De blauwe kant van de kabel moet naar de USB- en ethernetpoorten gericht zijn.

    ![De lintkabel is aangesloten op de camerasocket van de Pi](../../../../../translated_images/nl/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Plaats de Grove Base Hat terug

## De camera programmeren

De Raspberry Pi kan nu worden geprogrammeerd om de camera te gebruiken met de [PiCamera](https://pypi.org/project/picamera/) Python-bibliotheek.

### Taak - de verouderde cameramodus inschakelen

Helaas is bij de release van Raspberry Pi OS Bullseye de camerasoftware die bij het besturingssysteem werd geleverd veranderd. Daardoor werkt PiCamera standaard niet meer. Er wordt gewerkt aan een vervanger, PiCamera2 genaamd, maar die is nog niet klaar voor gebruik.

Voor nu kun je de verouderde cameramodus op je Pi inschakelen, zodat PiCamera werkt. De camerasocket is standaard ook uitgeschakeld, maar door de verouderde camerasoftware in te schakelen, wordt de socket automatisch ingeschakeld.

1. Schakel de Pi in en wacht tot deze is opgestart

1. Start VS Code rechtstreeks op de Pi of maak verbinding via de Remote SSH-extensie.

1. Voer de volgende opdrachten uit in je terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Hiermee wordt een instelling omgeschakeld om de verouderde camerasoftware in te schakelen. Vervolgens wordt de Pi opnieuw opgestart om de instelling toe te passen.

1. Wacht tot de Pi opnieuw is opgestart en start VS Code vervolgens opnieuw.

### Taak - de camera programmeren

Programmeer het apparaat.

1. Maak vanuit de terminal een nieuwe map in de `pi` thuismap van de gebruiker met de naam `fruit-quality-detector`. Maak in deze map een bestand met de naam `app.py`.

1. Open deze map in VS Code

1. Je kunt de PiCamera Python-bibliotheek gebruiken om met de camera te werken. Installeer hiervoor het Pip-pakket met de volgende opdracht:

    ```sh
    pip3 install picamera
    ```

1. Voeg de volgende code toe aan je `app.py` bestand:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Deze code importeert enkele benodigde bibliotheken, waaronder de `PiCamera` bibliotheek.

1. Voeg hieronder de volgende code toe om de camera te initialiseren:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Deze code maakt een PiCamera-object en stelt de resolutie in op 640x480. Hoewel hogere resoluties worden ondersteund (tot 3280x2464), werkt de beeldclassificator met veel kleinere afbeeldingen (227x227) dus het is niet nodig om grotere afbeeldingen vast te leggen en te versturen.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/nl/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Het duurt enkele seconden voordat de camera is opgestart, vandaar de `time.sleep(2)`

1. Voeg hieronder de volgende code toe om de afbeelding als binaire gegevens vast te leggen:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Deze code maakt een `BytesIO` object aan om binaire gegevens op te slaan. De afbeelding wordt vanuit de camera gelezen als JPEG-bestand en in dit object opgeslagen. Dit object heeft een positie-indicator die aangeeft waar het zich in de gegevens bevindt, zodat indien nodig meer gegevens aan het einde kunnen worden toegevoegd. De `image.seek(0)` regel verplaatst deze positie terug naar het begin, zodat alle gegevens later kunnen worden gelezen.

1. Voeg hieronder de volgende code toe om de afbeelding in een bestand op te slaan:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Deze code opent een bestand met de naam `image.jpg` om erin te schrijven en leest vervolgens alle gegevens uit het `BytesIO` object en schrijft die naar het bestand.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Richt de camera op iets en voer deze code uit.

1. Er wordt een afbeelding vastgelegd en opgeslagen als `image.jpg` in de huidige map. Je ziet dit bestand in de VS Code-verkenner. Selecteer het bestand om de afbeelding te bekijken. Als de afbeelding moet worden gedraaid, pas dan de `camera.rotation = 0` regel naar wens aan en maak nog een foto.

> 💁 Je vindt deze code in de map [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Je cameratoepassing werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->