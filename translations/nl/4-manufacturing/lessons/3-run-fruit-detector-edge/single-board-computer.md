# Een afbeelding classificeren met een op IoT Edge gebaseerde afbeeldingsclassifier - Virtuele IoT-hardware en Raspberry Pi

In dit deel van de les gebruikt u de afbeeldingsclassifier die op het IoT Edge-apparaat draait.

## De IoT Edge-classifier gebruiken

Het IoT-apparaat kan worden omgeleid zodat het de IoT Edge-afbeeldingsclassifier gebruikt. De URL voor de afbeeldingsclassifier is `http://<IP address or name>/image`, waarbij `<IP address or name>` wordt vervangen door het IP-adres of de hostnaam van de computer waarop IoT Edge draait.

De Python-bibliotheek voor Custom Vision werkt alleen met modellen die in de cloud worden gehost, niet met modellen die op IoT Edge worden gehost. Dit betekent dat u de REST API moet gebruiken om de classifier aan te roepen.

### Taak - de IoT Edge-classifier gebruiken

1. Open het `fruit-quality-detector` -project in VS Code als het nog niet geopend is. Als u een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de virtuele omgeving is geactiveerd.

1. Open het `app.py` -bestand en verwijder de importinstructies uit `azure.cognitiveservices.vision.customvision.prediction` en `msrest.authentication`.

1. Voeg de volgende importinstructie bovenaan het bestand toe:

    ```python
    import requests
    ```

1. Verwijder alle code na het opslaan van de afbeelding in een bestand, vanaf `image_file.write(image.read())` tot het einde van het bestand.

1. Voeg de volgende code toe aan het einde van het bestand:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Vervang `<URL>` door de URL van uw classifier.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Voer uw code uit terwijl uw camera op fruit is gericht, of op een geschikte verzameling afbeeldingen, of op fruit dat zichtbaar is via uw webcam als u virtuele IoT-hardware gebruikt. U ziet de uitvoer in de console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 U vindt deze code in de map [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) of [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) folder.

😀 Uw programma voor het classificeren van fruitkwaliteit is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->