# Luokittele kuva IoT Edge -pohjaisella kuvien luokittimella – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa käytät IoT Edge -laitteessa toimivaa kuvien luokitinta.

## IoT Edge -luokittimen käyttäminen

IoT-laitteen voi määrittää käyttämään IoT Edge -kuvien luokitinta. Kuvien luokittimen URL-osoite on `http://<IP address or name>/image`, ja korvaa `<IP address or name>` IoT Edgeä käyttävän tietokoneen IP-osoitteella tai isäntänimellä.

Custom Visionin Python-kirjasto toimii vain pilvipalvelussa isännöityjen mallien kanssa, ei IoT Edgessä isännöityjen mallien kanssa. Siksi luokitinta on kutsuttava REST-rajapinnan kautta.

### Tehtävä – IoT Edge -luokittimen käyttäminen

1. Avaa `fruit-quality-detector` projekti VS Codessa, jos se ei ole jo avoinna. Jos käytät virtuaalista IoT-laitetta, varmista, että virtuaaliympäristö on aktivoitu.

1. Avaa `app.py` tiedosto ja poista import-lauseet tiedostoista `azure.cognitiveservices.vision.customvision.prediction` ja `msrest.authentication`.

1. Lisää tiedoston alkuun seuraava import-lause:

    ```python
    import requests
    ```

1. Poista kaikki koodi kuvan tallentamisen jälkeen alkaen kohdasta `image_file.write(image.read())` tiedoston loppuun asti.

1. Lisää seuraava koodi tiedoston loppuun:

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

    Korvaa `<URL>` luokittimesi URL-osoitteella.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Suorita koodisi kameran osoittaessa hedelmiin tai sopivaan kuvaan. Jos käytät virtuaalista IoT-laitteistoa, voit myös näyttää hedelmän verkkokameralle. Näet tulosteen konsolissa:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Löydät tämän koodin [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) tai [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) kansiosta.

😀 Hedelmän laadun luokitteluohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->