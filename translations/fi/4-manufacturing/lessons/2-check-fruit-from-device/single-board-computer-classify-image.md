# Luokittele kuva – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa lähetät kameralla otetun kuvan Custom Vision -palveluun luokiteltavaksi.

## Kuvien lähettäminen Custom Visioniin

Custom Vision -palvelussa on Python-SDK, jonka avulla voit luokitella kuvia.

### Tehtävä – kuvien lähettäminen Custom Visioniin

1. Avaa `fruit-quality-detector` kansio VS Codessa. Jos käytät virtuaalista IoT-laitetta, varmista, että virtuaaliympäristö on käynnissä päätteessä.

1. Python-SDK kuvien lähettämiseen Custom Visioniin on saatavilla Pip-pakettina. Asenna se seuraavalla komennolla:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Lisää seuraavat import-lauseet tiedoston `app.py` yläosaan:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Tämä tuo käyttöön joitakin Custom Vision -kirjastojen moduuleja: yhden ennusteavaimella tunnistautumiseen ja toisen ennusteasiakasluokan tarjoamiseen, jolla voidaan kutsua Custom Visionia.

1. Lisää seuraava koodi tiedoston loppuun:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Korvaa `<prediction_url>` URL-osoitteella, jonka kopioit aiemmin tämän oppitunnin *Ennusteen URL-osoite* -valintaikkunasta. Korvaa `<prediction key>` samasta valintaikkunasta kopioimallasi ennusteavaimella.

1. Ennusteen URL-osoite, joka annettiin *Ennusteen URL-osoite* -valintaikkunassa, on tarkoitettu käytettäväksi suoraan REST-päätepistettä kutsuttaessa. Python-SDK käyttää URL-osoitteen osia eri kohdissa. Lisää seuraava koodi URL-osoitteen jakamiseksi tarvittaviin osiin:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Tämä jakaa URL-osoitteen osiin ja poimii päätepisteen `https://<location>.api.cognitive.microsoft.com`, projektitunnuksen ja julkaistun iteraation nimen.

1. Luo ennusteen suorittava ennustajaolio seuraavalla koodilla:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Luokka `prediction_credentials` kapseloi ennusteavaimen. Näitä käytetään sitten päätepisteeseen osoittavan ennusteasiakasolion luomiseen.

1. Lähetä kuva Custom Visioniin seuraavalla koodilla:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Tämä siirtää kuvan takaisin alkuun ja lähettää sen sitten ennusteasiakkaalle.

1. Näytä lopuksi tulokset seuraavalla koodilla:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tämä käy läpi kaikki palautetut ennusteet ja näyttää ne päätteessä. Palautetut todennäköisyydet ovat liukulukuja väliltä 0–1: arvo 0 tarkoittaa 0 prosentin ja arvo 1 100 prosentin todennäköisyyttä sille, että kuva vastaa tunnistetta.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Suorita koodi niin, että kamerasi osoittaa hedelmiä tai sopivaa kuvajoukkoa. Jos käytät virtuaalista IoT-laitteistoa, voit myös näyttää hedelmiä verkkokameralle. Tulokset näkyvät konsolissa:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Näet otetun kuvan ja nämä arvot Custom Visionin **Ennusteet** -välilehdellä.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/fi/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Löydät tämän koodin [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) tai [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) -kansiosta.

😀 Hedelmän laatua luokitteleva ohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->