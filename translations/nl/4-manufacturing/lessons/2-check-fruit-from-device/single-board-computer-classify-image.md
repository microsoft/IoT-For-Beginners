# Een afbeelding classificeren - Virtual IoT-hardware en Raspberry Pi

In dit deel van de les stuur je de afbeelding die door de camera is vastgelegd naar de Custom Vision-service om deze te classificeren.

## Afbeeldingen naar Custom Vision sturen

De Custom Vision-service heeft een Python SDK die je kunt gebruiken om afbeeldingen te classificeren.

### Taak - afbeeldingen naar Custom Vision sturen

1. Open de `fruit-quality-detector` map in VS Code. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de virtuele omgeving actief is in de terminal.

1. De Python SDK voor het verzenden van afbeeldingen naar Custom Vision is beschikbaar als een Pip-pakket. Installeer het met de volgende opdracht:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Voeg de volgende importinstructies bovenaan het `app.py` bestand toe:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Hiermee worden enkele modules uit de Custom Vision-bibliotheken geladen: één om te verifiëren met de voorspellingssleutel en één om een voorspellingsclientklasse te leveren die Custom Vision kan aanroepen.

1. Voeg de volgende code toe aan het einde van het bestand:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Vervang `<prediction_url>` door de URL die je hebt gekopieerd uit het *dialoogvenster Voorspellings-URL* eerder in deze les. Vervang `<prediction key>` door de voorspellingssleutel die je uit hetzelfde dialoogvenster hebt gekopieerd.

1. De voorspellings-URL die is opgegeven door het *dialoogvenster Voorspellings-URL* is bedoeld voor rechtstreeks gebruik bij het aanroepen van het REST-eindpunt. De Python SDK gebruikt delen van de URL op verschillende plaatsen. Voeg de volgende code toe om deze URL op te splitsen in de benodigde delen:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Hiermee wordt de URL opgesplitst, waarbij het eindpunt van `https://<location>.api.cognitive.microsoft.com`, de project-ID en de naam van de gepubliceerde iteratie worden opgehaald.

1. Maak met de volgende code een voorspellingsobject om de voorspelling uit te voeren:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    De `prediction_credentials` omvatten de voorspellingssleutel. Deze worden vervolgens gebruikt om een voorspellingsclientobject te maken dat naar het eindpunt verwijst.

1. Verzend de afbeelding met de volgende code naar Custom Vision:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Hiermee wordt de afbeelding teruggespoeld naar het begin en vervolgens naar de voorspellingsclient verzonden.

1. Geef tot slot de resultaten weer met de volgende code:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Hiermee worden alle geretourneerde voorspellingen doorlopen en op de terminal weergegeven. De geretourneerde waarschijnlijkheden zijn drijvende-kommagetallen van 0 tot 1, waarbij 0 staat voor 0% kans dat de afbeelding overeenkomt met de tag en 1 voor 100% kans.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Voer je code uit met je camera gericht op fruit, een geschikte afbeelding of fruit dat zichtbaar is via je webcam als je virtuele IoT-hardware gebruikt. Je ziet de uitvoer in de console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Je kunt de gemaakte afbeelding en deze waarden zien op het **tabblad Voorspellingen** in Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/nl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Je vindt deze code in de map [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) of [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Het programma voor het classificeren van de kwaliteit van fruit werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->