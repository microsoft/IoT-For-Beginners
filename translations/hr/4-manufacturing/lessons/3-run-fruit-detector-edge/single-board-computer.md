# Klasificiranje slike pomoću klasifikatora slika temeljenog na IoT Edgeu – virtualni IoT uređaj i Raspberry Pi

U ovom ćete dijelu lekcije koristiti klasifikator slika koji se izvodi na uređaju IoT Edge.

## Korištenje klasifikatora IoT Edge

IoT uređaj može se preusmjeriti tako da koristi klasifikator slika IoT Edge. URL klasifikatora slika je `http://<IP address or name>/image`, pri čemu zamijenite `<IP address or name>` IP adresom ili nazivom glavnog računala na kojem se izvodi IoT Edge.

Pythonova biblioteka za Custom Vision radi samo s modelima hostiranima u oblaku, a ne s modelima hostiranima na IoT Edgeu. To znači da ćete za pozivanje klasifikatora morati koristiti REST API.

### Zadatak – korištenje klasifikatora IoT Edge

1. Otvorite `fruit-quality-detector` projekt u VS Codeu ako već nije otvoren. Ako koristite virtualni IoT uređaj, provjerite je li virtualno okruženje aktivirano.

1. Otvorite `app.py` datoteku i uklonite naredbe za uvoz iz `azure.cognitiveservices.vision.customvision.prediction` i `msrest.authentication`.

1. Dodajte sljedeći uvoz na početak datoteke:

    ```python
    import requests
    ```

1. Izbrišite sav kod nakon što se slika spremi u datoteku, počevši od `image_file.write(image.read())` do kraja datoteke.

1. Dodajte sljedeći kod na kraj datoteke:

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

    Zamijenite `<URL>` URL-om svojeg klasifikatora.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Pokrenite kod dok kamerom snimate voće, prikladan skup slika ili voće vidljivo na web-kameri ako koristite virtualni IoT uređaj. Izlaz će se prikazati u konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ili u mapi [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Vaš program za klasifikaciju kvalitete voća uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->