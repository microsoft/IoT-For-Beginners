# Klassificér et billede ved hjælp af en IoT Edge-baseret billedklassifikator – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen bruger du billedklassifikatoren, der kører på IoT Edge-enheden.

## Brug IoT Edge-klassifikatoren

IoT-enheden kan omdirigeres til at bruge IoT Edge-billedklassifikatoren. URL'en til billedklassifikatoren er `http://<IP address or name>/image`, hvor du erstatter `<IP address or name>` med IP-adressen eller værtsnavnet på den computer, der kører IoT Edge.

Python-biblioteket til Custom Vision fungerer kun med modeller, der hostes i skyen, ikke modeller, der hostes på IoT Edge. Det betyder, at du skal bruge REST-API'en til at kalde klassifikatoren.

### Opgave – brug IoT Edge-klassifikatoren

1. Åbn `fruit-quality-detector` projektet i VS Code, hvis det ikke allerede er åbent. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at det virtuelle miljø er aktiveret.

1. Åbn `app.py` filen, og fjern import-sætningerne fra `azure.cognitiveservices.vision.customvision.prediction` og `msrest.authentication`.

1. Tilføj følgende import øverst i filen:

    ```python
    import requests
    ```

1. Slet al kode efter den del, hvor billedet gemmes i en fil, fra `image_file.write(image.read())` til slutningen af filen.

1. Tilføj følgende kode til slutningen af filen:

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

    Erstat `<URL>` med URL'en til din klassifikator.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Kør koden, mens kameraet peger mod noget frugt eller et passende billedsæt, eller mens frugt er synlig på dit webcam, hvis du bruger virtuel IoT-hardware. Du kan se outputtet i konsollen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du kan finde denne kode i mappen [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Dit program til klassificering af frugtkvalitet fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->