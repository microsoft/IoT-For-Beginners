# Klassificera en bild med en IoT Edge-baserad bildklassificerare – Virtual IoT Hardware and Raspberry Pi

I den här delen av lektionen använder du bildklassificeraren som körs på IoT Edge-enheten.

## Använd IoT Edge-klassificeraren

IoT-enheten kan omdirigeras så att den använder IoT Edge-bildklassificeraren. URL:en till bildklassificeraren är `http://<IP address or name>/image`och ersätt `<IP address or name>` med IP-adressen eller värdnamnet till datorn som kör IoT Edge.

Python-biblioteket för Custom Vision fungerar bara med molnbaserade modeller, inte med modeller som körs på IoT Edge. Därför måste du använda REST API för att anropa klassificeraren.

### Uppgift – använd IoT Edge-klassificeraren

1. Öppna `fruit-quality-detector` -projektet i VS Code om det inte redan är öppet. Om du använder en virtuell IoT-enhet ska du se till att den virtuella miljön är aktiverad.

1. Öppna `app.py` -filen och ta bort importinstruktionerna från `azure.cognitiveservices.vision.customvision.prediction` och `msrest.authentication`.

1. Lägg till följande import högst upp i filen:

    ```python
    import requests
    ```

1. Ta bort all kod efter att bilden har sparats till en fil, från `image_file.write(image.read())` till slutet av filen.

1. Lägg till följande kod i slutet av filen:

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

    Ersätt `<URL>` med URL:en till din klassificerare.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Kör koden med kameran riktad mot lite frukt eller en lämplig bildsamling, eller med frukt synlig i webbkameran om du använder virtuell IoT-maskinvara. Resultatet visas i konsolen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du hittar den här koden i mappen [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Programmet för att klassificera fruktkvalitet fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->