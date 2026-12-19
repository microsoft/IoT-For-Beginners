# Bild klassifizieren – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion sendest du das von der Kamera aufgenommene Bild an den Custom-Vision-Dienst, um es zu klassifizieren.

## Bilder an Custom Vision senden

Der Custom-Vision-Dienst verfügt über ein Python-SDK, mit dem du Bilder klassifizieren kannst.

### Aufgabe – Bilder an Custom Vision senden

1. Öffne den `fruit-quality-detector` Ordner in VS Code. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass die virtuelle Umgebung im Terminal läuft.

1. Das Python-SDK zum Senden von Bildern an Custom Vision ist als Pip-Paket verfügbar. Installiere es mit dem folgenden Befehl:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Füge die folgenden Import-Anweisungen am Anfang der `app.py` Datei hinzu:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Damit werden einige Module aus den Custom-Vision-Bibliotheken eingebunden: eines zur Authentifizierung mit dem Vorhersageschlüssel und eines, das eine Prediction-Client-Klasse bereitstellt, mit der Custom Vision aufgerufen werden kann.

1. Füge den folgenden Code am Ende der Datei hinzu:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Ersetze `<prediction_url>` durch die URL, die du aus dem *Dialog „Vorhersage-URL“* weiter oben in dieser Lektion kopiert hast. Ersetze `<prediction key>` durch den Vorhersageschlüssel, den du aus demselben Dialog kopiert hast.

1. Die Vorhersage-URL, die im *Dialog „Vorhersage-URL“* angegeben wurde, ist für den direkten Aufruf des REST-Endpunkts vorgesehen. Das Python-SDK verwendet Teile der URL an verschiedenen Stellen. Füge den folgenden Code hinzu, um diese URL in die benötigten Teile aufzuteilen:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Dadurch wird die URL aufgeteilt und der Endpunkt von `https://<location>.api.cognitive.microsoft.com`, die Projekt-ID und der Name der veröffentlichten Iteration extrahiert.

1. Erstelle mit folgendem Code ein Predictor-Objekt, um die Vorhersage durchzuführen:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Die `prediction_credentials` umschließen den Vorhersageschlüssel. Diese werden anschließend verwendet, um ein Prediction-Client-Objekt zu erstellen, das auf den Endpunkt verweist.

1. Sende das Bild mit folgendem Code an Custom Vision:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Dadurch wird das Bild an den Anfang zurückgespult und anschließend an den Prediction-Client gesendet.

1. Zeige schließlich mit folgendem Code die Ergebnisse an:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dadurch werden alle zurückgegebenen Vorhersagen durchlaufen und im Terminal angezeigt. Die zurückgegebenen Wahrscheinlichkeiten sind Fließkommazahlen zwischen 0 und 1. Dabei steht 0 für eine Übereinstimmungswahrscheinlichkeit von 0 % und 1 für eine Wahrscheinlichkeit von 100 %, dass das Tag zutrifft.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Führe deinen Code aus und richte deine Kamera auf Obst oder eine geeignete Bildersammlung. Wenn du virtuelle IoT-Hardware verwendest, kannst du auch Obst vor deiner Webcam zeigen. Die Ausgabe wird in der Konsole angezeigt:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Du kannst das aufgenommene Bild und diese Werte auf der **Vorhersagen** -Registerkarte in Custom Vision sehen.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/de/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Diesen Code findest du im [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) oder [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) Ordner.

😀 Dein Programm zur Klassifizierung der Obstqualität war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->