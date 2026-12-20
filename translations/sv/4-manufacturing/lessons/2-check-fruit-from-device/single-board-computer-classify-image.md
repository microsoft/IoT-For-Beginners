# Klassificera en bild – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen skickar du bilden som tagits med kameran till Custom Vision-tjänsten för att klassificera den.

## Skicka bilder till Custom Vision

Custom Vision-tjänsten har ett Python-SDK som du kan använda för att klassificera bilder.

### Uppgift – skicka bilder till Custom Vision

1. Öppna mappen `fruit-quality-detector` i VS Code. Om du använder en virtuell IoT-enhet ser du till att den virtuella miljön körs i terminalen.

1. Python-SDK:t för att skicka bilder till Custom Vision finns som ett Pip-paket. Installera det med följande kommando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Lägg till följande importinstruktioner högst upp i `app.py` -filen:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Det här hämtar in några moduler från Custom Vision-biblioteken: en för att autentisera med prediktionsnyckeln och en som tillhandahåller en prediktorklass som kan anropa Custom Vision.

1. Lägg till följande kod i slutet av filen:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Ersätt `<prediction_url>` med URL:en som du kopierade från dialogrutan *Prediction URL* tidigare i den här lektionen. Ersätt `<prediction key>` med prediktionsnyckeln som du kopierade från samma dialogruta.

1. Prediktions-URL:en som angavs i dialogrutan *Prediction URL* är avsedd att användas när REST-slutpunkten anropas direkt. Python-SDK:t använder olika delar av URL:en på olika ställen. Lägg till följande kod för att dela upp URL:en i de delar som behövs:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Det här delar upp URL:en och extraherar slutpunkten för `https://<location>.api.cognitive.microsoft.com`, projekt-ID:t och namnet på den publicerade iterationen.

1. Skapa ett prediktorobjekt som utför prediktionen med följande kod:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Objektet `prediction_credentials` omsluter prediktionsnyckeln. Dessa används sedan för att skapa ett prediktorklientobjekt som pekar på slutpunkten.

1. Skicka bilden till Custom Vision med följande kod:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Det här spolar tillbaka bilden till början och skickar den sedan till prediktorklienten.

1. Visa slutligen resultaten med följande kod:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Det här går igenom alla returnerade prediktioner och visar dem i terminalen. De returnerade sannolikheterna är flyttal mellan 0 och 1, där 0 innebär 0 % sannolikhet för att bilden matchar taggen och 1 innebär 100 % sannolikhet.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Kör koden med kameran riktad mot någon frukt, en lämplig bilduppsättning eller frukt som syns på webbkameran om du använder virtuell IoT-maskinvara. Du ser utdata i konsolen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Du kan se bilden som togs och de här värdena på fliken **Predictions** i Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sv/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Du hittar den här koden i mappen [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Programmet för att klassificera fruktkvalitet fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->