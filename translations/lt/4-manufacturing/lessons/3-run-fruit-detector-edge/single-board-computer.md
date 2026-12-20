# Klasifikuokite vaizdą naudodami IoT Edge pagrindu veikiantį vaizdų klasifikatorių – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje naudosite vaizdų klasifikatorių, veikiantį IoT Edge įrenginyje.

## Naudokite IoT Edge klasifikatorių

IoT įrenginį galima perkonfigūruoti taip, kad jis naudotų IoT Edge vaizdų klasifikatorių. Vaizdų klasifikatoriaus URL yra `http://<IP address or name>/image`, pakeisdami `<IP address or name>` kompiuterio, kuriame veikia IoT Edge, IP adresu arba pagrindinio kompiuterio pavadinimu.

„Custom Vision“ Python biblioteka veikia tik su debesyje priglobtais modeliais, o ne su IoT Edge priglobtais modeliais. Tai reiškia, kad klasifikatoriui iškviesti reikės naudoti REST API.

### Užduotis – naudoti IoT Edge klasifikatorių

1. Atidarykite `fruit-quality-detector` projektą VS Code, jei jis dar neatidarytas. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad virtualioji aplinka suaktyvinta.

1. Atidarykite `app.py` failą ir pašalinkite importavimo sakinius iš `azure.cognitiveservices.vision.customvision.prediction` ir `msrest.authentication`.

1. Failo viršuje pridėkite šį importavimo sakinį:

    ```python
    import requests
    ```

1. Ištrinkite visą kodą po vaizdo įrašymo į failą – nuo `image_file.write(image.read())` iki failo pabaigos.

1. Failo pabaigoje pridėkite šį kodą:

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

    Pakeiskite `<URL>` savo klasifikatoriaus URL.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Paleiskite kodą, nukreipę kamerą į vaisių ar tinkamą vaizdų rinkinį, arba į vaisių, matomą internetinės kameros vaizde, jei naudojate virtualiąją IoT aparatinę įrangą. Išvestį matysite konsolėje:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Šį kodą rasite aplanke [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) arba [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Jūsų vaisių kokybės klasifikatoriaus programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->