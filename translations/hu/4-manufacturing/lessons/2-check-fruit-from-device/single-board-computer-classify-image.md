# Kép osztályozása – virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében elküldöd a kamera által rögzített képet a Custom Vision szolgáltatásnak, hogy osztályozza.

## Képek küldése a Custom Vision szolgáltatásnak

A Custom Vision szolgáltatás Python SDK-jával osztályozhatod a képeket.

### Feladat – képek küldése a Custom Vision szolgáltatásnak

1. Nyisd meg a `fruit-quality-detector` mappát a VS Code-ban. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a virtuális környezet fut a terminálban.

1. A képek Custom Vision szolgáltatásnak való elküldéséhez szükséges Python SDK Pip-csomagként érhető el. Telepítsd a következő paranccsal:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Add hozzá a következő importutasításokat a `app.py` fájl elejére:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Ezzel betöltöd a Custom Vision könyvtárak néhány modulját: az egyik a prediction key-vel történő hitelesítéshez kell, a másik pedig egy olyan előrejelző kliensosztályt biztosít, amellyel meghívható a Custom Vision.

1. Add hozzá a következő kódot a fájl végéhez:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Cseréld le `<prediction_url>` értékét arra az URL-re, amelyet a *Előrejelzési URL* párbeszédpanelen másoltál ki korábban ebben a leckében. Cseréld le `<prediction key>` értékét az ugyanebből a párbeszédpanelből kimásolt előrejelzési kulcsra.

1. Az *Előrejelzési URL* párbeszédpanel által megadott előrejelzési URL-t arra tervezték, hogy közvetlenül a REST-végpont meghívásakor használják. A Python SDK az URL egyes részeit különböző helyeken használja. Add hozzá a következő kódot az URL szükséges részeire bontásához:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Ez felbontja az URL-t, és kinyeri a végpontot, amelynek címe `https://<location>.api.cognitive.microsoft.com`, a projektazonosítót és a közzétett iteráció nevét.

1. Hozz létre egy előrejelző objektumot az előrejelzés végrehajtásához a következő kóddal:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Az `prediction_credentials` objektum becsomagolja az előrejelzési kulcsot. Ezeket ezután egy, a végpontra mutató előrejelző kliensobjektum létrehozásához használjuk.

1. Küldd el a képet a Custom Vision szolgáltatásnak a következő kóddal:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Ez visszatekeri a képet az elejére, majd elküldi az előrejelző kliensnek.

1. Végül jelenítsd meg az eredményeket a következő kóddal:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ez végigmegy az összes visszakapott előrejelzésen, és megjeleníti őket a terminálban. A visszakapott valószínűségek 0 és 1 közötti lebegőpontos számok: a 0 azt jelenti, hogy 0% az esélye annak, hogy a kép megfelel a címkének, az 1 pedig azt, hogy 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Futtasd a kódot úgy, hogy a kamerád valamilyen gyümölcsre, egy megfelelő képkészletre vagy – virtuális IoT-hardver használata esetén – a webkamerán látható gyümölcsre irányuljon. A kimenet megjelenik a konzolon:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Láthatod az elkészült képet, valamint ezeket az értékeket a **Előrejelzések** lapon a Custom Visionben.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/hu/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Ezt a kódot a [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) vagy [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) mappában találod.

😀 Sikeresen elkészítetted a gyümölcsminőséget osztályozó programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->