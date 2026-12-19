# Een afbeelding vastleggen - Virtuele IoT-hardware

In dit deel van de les voeg je een camerasensor toe aan je virtuele IoT-apparaat en lees je er afbeeldingen mee uit.

## Hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerde camera die afbeeldingen uit bestanden of van je webcam verstuurt.

### De camera toevoegen aan CounterFit

Als je een virtuele camera wilt gebruiken, moet je er een toevoegen aan de CounterFit-app

#### Taak - de camera toevoegen aan CounterFit

Voeg de camera toe aan de CounterFit-app.

1. Maak op je computer een nieuwe Python-app in een map met de naam `fruit-quality-detector` met één bestand met de naam `app.py` en een Python-virtuele omgeving, en voeg de CounterFit-pip-pakketten toe.

    > ⚠️ Raadpleeg indien nodig [de instructies voor het maken en instellen van een CounterFit-Python-project in les 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installeer een extra Pip-pakket om een CounterFit-shim te installeren die met camerasensoren kan communiceren door een deel van het [Picamera Pip-pakket](https://pypi.org/project/picamera/). Installeer dit vanuit een terminal waarin de virtuele omgeving is geactiveerd.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Zorg ervoor dat de CounterFit-webapp actief is

1. Maak een camera aan:

    1. In het vak *Sensor maken* in het deelvenster *Sensoren* open je de keuzelijst *Sensortype* en selecteer je *Camera*.

    1. Stel de *Naam* in op `Picamera`

    1. Selecteer de knop **Toevoegen** om de camera aan te maken

    ![De camera-instellingen](../../../../../translated_images/nl/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    De camera wordt aangemaakt en verschijnt in de lijst met sensoren.

    ![De aangemaakte camera](../../../../../translated_images/nl/counterfit-camera.001ec52194c8ee5d.webp)

## De camera programmeren

Het virtuele IoT-apparaat kan nu worden geprogrammeerd om de virtuele camera te gebruiken.

### Taak - de camera programmeren

Programmeer het apparaat.

1. Zorg ervoor dat de app `fruit-quality-detector` is geopend in VS Code

1. Open het bestand `app.py` bestand

1. Voeg de volgende code toe bovenaan `app.py` om de app met CounterFit te verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Voeg de volgende code toe aan je bestand `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Deze code importeert enkele benodigde bibliotheken, waaronder de `PiCamera` klasse uit de counterfit_shims_picamera bibliotheek.

1. Voeg de volgende code hieronder toe om de camera te initialiseren:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Deze code maakt een PiCamera-object aan en stelt de resolutie in op 640x480. Hoewel hogere resoluties worden ondersteund, werkt de afbeeldingsclassifier met veel kleinere afbeeldingen (227x227) dus het is niet nodig om grotere afbeeldingen vast te leggen en te versturen.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Voeg de volgende code hieronder toe om de afbeelding als binaire gegevens vast te leggen:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Deze code maakt een `BytesIO` object aan om binaire gegevens in op te slaan. De afbeelding wordt als JPEG-bestand van de camera gelezen en in dit object opgeslagen. Dit object heeft een positie-indicator die aangeeft waar het zich in de gegevens bevindt, zodat indien nodig meer gegevens aan het einde kunnen worden toegevoegd. De regel `image.seek(0)` verplaatst deze positie daarom terug naar het begin, zodat alle gegevens later kunnen worden gelezen.

1. Voeg hieronder de volgende code toe om de afbeelding in een bestand op te slaan:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Deze code opent een bestand met de naam `image.jpg` om erin te schrijven, leest vervolgens alle gegevens uit het `BytesIO` object en schrijft die naar het bestand.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configureer de afbeelding die de camera in CounterFit vastlegt. Je kunt de *Bron* instellen op *Bestand*, en vervolgens een afbeeldingsbestand uploaden, of de *Bron* instellen op *Webcam*, zodat afbeeldingen met je webcam worden vastgelegd. Zorg ervoor dat je de knop **Instellen** selecteert nadat je een afbeelding of je webcam hebt geselecteerd.

    ![CounterFit met een bestand ingesteld als afbeeldingsbron en een webcam waarop in het voorbeeld iemand te zien is die een banaan vasthoudt](../../../../../translated_images/nl/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Er wordt een afbeelding vastgelegd en opgeslagen als `image.jpg` in de huidige map. Je ziet dit bestand in de Verkenner van VS Code. Selecteer het bestand om de afbeelding te bekijken. Als de afbeelding moet worden gedraaid, pas je de regel `camera.rotation = 0` zo nodig aan en maak je nog een foto.

> 💁 Je vindt deze code in de map [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Het programma voor je camera werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->