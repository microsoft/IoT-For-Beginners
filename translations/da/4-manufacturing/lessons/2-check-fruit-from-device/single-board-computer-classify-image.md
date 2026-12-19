# Klassificér et billede – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen sender du det billede, kameraet har taget, til Custom Vision-tjenesten for at klassificere det.

## Send billeder til Custom Vision

Custom Vision-tjenesten har et Python-SDK, som du kan bruge til at klassificere billeder.

### Opgave – send billeder til Custom Vision

1. Åbn mappen `fruit-quality-detector` i VS Code. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at det virtuelle miljø kører i terminalen.

1. Python-SDK'et til at sende billeder til Custom Vision fås som en Pip-pakke. Installér den med følgende kommando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Tilføj følgende import-sætninger øverst i `app.py` filen:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Dette importerer nogle moduler fra Custom Vision-bibliotekerne: ét til at godkende med forudsigelsesnøglen og ét, der indeholder en forudsigelsesklientklasse, som kan kalde Custom Vision.

1. Tilføj følgende kode i slutningen af filen:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Erstat `<prediction_url>` med den URL, du kopierede fra *dialogboksen Forudsigelses-URL* tidligere i denne lektion. Erstat `<prediction key>` med forudsigelsesnøglen, du kopierede fra den samme dialogboks.

1. Forudsigelses-URL'en, der blev angivet i *dialogboksen Forudsigelses-URL* er beregnet til brug ved direkte kald af REST-slutpunktet. Python-SDK'et bruger dele af URL'en forskellige steder. Tilføj følgende kode for at opdele denne URL i de nødvendige dele:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Dette opdeler URL'en og udtrækker slutpunktet `https://<location>.api.cognitive.microsoft.com`, projekt-id'et og navnet på den publicerede iteration.

1. Opret et prædiktorobjekt til at udføre forudsigelsen med følgende kode:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    De `prediction_credentials` indkapsler forudsigelsesnøglen. Derefter bruges de til at oprette et forudsigelsesklientobjekt, der peger på slutpunktet.

1. Send billedet til Custom Vision med følgende kode:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Dette spoler billedet tilbage til begyndelsen og sender det derefter til forudsigelsesklienten.

1. Til sidst vises resultaterne med følgende kode:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dette gennemløber alle de returnerede forudsigelser og viser dem i terminalen. De returnerede sandsynligheder er decimaltal fra 0 til 1, hvor 0 betyder 0 % sandsynlighed for, at billedet matcher mærkatet, og 1 betyder 100 % sandsynlighed.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Kør koden med kameraet rettet mod noget frugt, et passende billedsæt eller frugt, der er synlig via dit webkamera, hvis du bruger virtuel IoT-hardware. Resultatet vises i konsollen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Du kan se det billede, der blev taget, og disse værdier under fanen **Forudsigelser** i Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/da/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Du kan finde denne kode i mappen [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Programmet til klassificering af frugtkvalitet fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->