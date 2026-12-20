# Ein Bild mit einem IoT-Edge-basierten Bildklassifizierer klassifizieren – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion verwenden Sie den auf dem IoT-Edge-Gerät ausgeführten Bildklassifizierer.

## Den IoT-Edge-Klassifizierer verwenden

Das IoT-Gerät kann so umgeleitet werden, dass es den IoT-Edge-Bildklassifizierer verwendet. Die URL des Bildklassifizierers lautet `http://<IP address or name>/image`, wobei `<IP address or name>` durch die IP-Adresse oder den Hostnamen des Computers ersetzt wird, auf dem IoT Edge ausgeführt wird.

Die Python-Bibliothek für Custom Vision funktioniert nur mit in der Cloud gehosteten Modellen, nicht mit auf IoT Edge gehosteten Modellen. Daher müssen Sie die REST-API verwenden, um den Klassifizierer aufzurufen.

### Aufgabe – den IoT-Edge-Klassifizierer verwenden

1. Öffnen Sie das `fruit-quality-detector` Projekt in VS Code, falls es nicht bereits geöffnet ist. Wenn Sie ein virtuelles IoT-Gerät verwenden, stellen Sie sicher, dass die virtuelle Umgebung aktiviert ist.

1. Öffnen Sie die `app.py` Datei und entfernen Sie die Importanweisungen aus `azure.cognitiveservices.vision.customvision.prediction` und `msrest.authentication`.

1. Fügen Sie am Anfang der Datei den folgenden Import hinzu:

    ```python
    import requests
    ```

1. Löschen Sie den gesamten Code, nachdem das Bild in einer Datei gespeichert wurde, ab `image_file.write(image.read())` bis zum Ende der Datei.

1. Fügen Sie am Ende der Datei den folgenden Code hinzu:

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

    Ersetzen Sie `<URL>` durch die URL Ihres Klassifizierers.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Führen Sie Ihren Code aus, während Ihre Kamera auf Obst oder eine geeignete Bildersammlung gerichtet ist, oder – bei Verwendung virtueller IoT-Hardware – auf Obst, das auf Ihrer Webcam sichtbar ist. Die Ausgabe wird in der Konsole angezeigt:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Sie finden diesen Code im [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) oder im [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) Ordner.

😀 Ihr Programm zur Klassifizierung der Obstqualität war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->