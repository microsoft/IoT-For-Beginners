# Klassifiser et bilde med en IoT Edge-basert bildeklassifikator – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen skal du bruke bildek klassifikatoren som kjører på IoT Edge-enheten.

## Bruk IoT Edge-klassifikatoren

IoT-enheten kan omdirigeres til å bruke IoT Edge-bildeklassifikatoren. URL-en til bildeklassifikatoren er `http://<IP address or name>/image`, og erstatt `<IP address or name>` med IP-adressen eller vertsnavnet til datamaskinen som kjører IoT Edge.

Python-biblioteket for Custom Vision fungerer bare med skybaserte modeller, ikke modeller som ligger på IoT Edge. Det betyr at du må bruke REST API-et for å kalle klassifikatoren.

### Oppgave – bruk IoT Edge-klassifikatoren

1. Åpne `fruit-quality-detector` prosjektet i VS Code hvis det ikke allerede er åpent. Hvis du bruker en virtuell IoT-enhet, må du passe på at det virtuelle miljøet er aktivert.

1. Åpne `app.py` filen, og fjern import-setningene fra `azure.cognitiveservices.vision.customvision.prediction` og `msrest.authentication`.

1. Legg til følgende import øverst i filen:

    ```python
    import requests
    ```

1. Slett all kode etter at bildet er lagret i en fil, fra `image_file.write(image.read())` til slutten av filen.

1. Legg til følgende kode nederst i filen:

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

    Erstatt `<URL>` med URL-en til klassifikatoren din.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Kjør koden med kameraet rettet mot litt frukt, et passende bildesett eller frukt som vises på webkameraet hvis du bruker virtuell IoT-maskinvare. Du ser utdataene i konsollen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du finner denne koden i [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) mappen.

😀 Programmet for klassifisering av fruktkvalitet fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->